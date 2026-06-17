/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
// @ts-ignore
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Flashcard } from './types';

interface QuizState {
  flashcards: Flashcard[];
  currentIndex: number;
  selectedCategory: string;
  searchQuery: string;
  isFlipped: boolean;
  
  // Actions
  initStore: () => Promise<void>;
  addFlashcard: (question: string, answer: string, category: string) => void;
  addMultipleFlashcards: (cards: { question: string; answer: string; category: string }[]) => void;
  updateFlashcard: (id: string, question: string, answer: string, category: string) => void;
  deleteFlashcard: (id: string) => void;
  nextCard: () => void;
  prevCard: () => void;
  toggleFlip: () => void;
  setFlipped: (flipped: boolean) => void;
  setSelectedCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  shuffleCards: () => void;
  clearAllCards: () => void;
  restoreDefaultCards: () => void;
}

const DEFAULT_FLASHCARDS: Flashcard[] = [
  {
    id: '1',
    question: 'What is a React Hook?',
    answer: 'Functions that let you "hook into" React state and lifecycle features from function components (e.g., useState, useEffect) without writing a class component.',
    category: 'React',
    createdAt: 1718438400000,
  },
  {
    id: '2',
    question: 'Explain the difference between "==" and "===" in JavaScript.',
    answer: '"==" performs type coercion before comparing two values, meaning it converts them to a common type first. "===" is strict equality and compares both value and type without coercion.',
    category: 'JavaScript',
    createdAt: 1718438410000,
  },
  {
    id: '3',
    question: 'What is the purpose of Zustand?',
    answer: 'A lightweight, fast, and scalable state management solution using simplified hooks. It avoids verbose Redux boilerplate while maintaining excellent DevTools support and render performance.',
    category: 'State Management',
    createdAt: 1718438420000,
  },
  {
    id: '4',
    question: 'How does Tailwind CSS work?',
    answer: 'It is a utility-first CSS framework that provides low-level utility classes (like flex, pt-4, text-center) that you can compose directly in your markup to build custom designs without writing CSS files.',
    category: 'CSS',
    createdAt: 1718438430000,
  },
  {
    id: '5',
    question: 'What is "Prop Drilling" and how can it be avoided?',
    answer: 'Prop drilling is the process of passing data down through several nested child components to reach a deeply nested target. It can be avoided using React Context, State Management libraries (like Zustand), or component composition.',
    category: 'React',
    createdAt: 1718438440000,
  },
];

const loadInitialFlashcards = (): Flashcard[] => {
  if (typeof localStorage !== 'undefined') {
    try {
      const stored = localStorage.getItem('studysync_flashcards');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load flashcards:', e);
    }
  }
  return DEFAULT_FLASHCARDS;
};

const saveFlashcardsToStorage = async (cards: Flashcard[]) => {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('studysync_flashcards', JSON.stringify(cards));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }
  try {
    await AsyncStorage.setItem('studysync_flashcards', JSON.stringify(cards));
  } catch (e) {
    console.warn('Failed to save to AsyncStorage:', e);
  }
};

export const useQuizStore = create<QuizState>((set) => ({
  flashcards: loadInitialFlashcards(),
  currentIndex: 0,
  selectedCategory: 'All',
  searchQuery: '',
  isFlipped: false,

  initStore: async () => {
    try {
      let stored: string | null = null;
      if (typeof localStorage !== 'undefined') {
        stored = localStorage.getItem('studysync_flashcards');
      }
      if (!stored) {
        stored = await AsyncStorage.getItem('studysync_flashcards');
      }
      if (stored) {
        set({ flashcards: JSON.parse(stored) });
      }
    } catch (e) {
      console.warn('Failed to hydrate state:', e);
    }
  },

  addFlashcard: (question, answer, category) => {
    set((state) => {
      const newCard: Flashcard = {
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
        question: question.trim(),
        answer: answer.trim(),
        category: category.trim() || 'General',
        createdAt: Date.now(),
      };
      const updatedCards = [...state.flashcards, newCard];
      saveFlashcardsToStorage(updatedCards);
      return { flashcards: updatedCards };
    });
  },

  addMultipleFlashcards: (cards) => {
    set((state) => {
      const newCards: Flashcard[] = cards.map((card) => ({
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
        question: card.question.trim(),
        answer: card.answer.trim(),
        category: card.category.trim() || 'General',
        createdAt: Date.now(),
      }));
      const updatedCards = [...state.flashcards, ...newCards];
      saveFlashcardsToStorage(updatedCards);
      return { 
        flashcards: updatedCards,
        selectedCategory: 'All',
        currentIndex: state.flashcards.length, // Go to the first of the newly added cards
        isFlipped: false 
      };
    });
  },

  updateFlashcard: (id, question, answer, category) => {
    set((state) => {
      const updatedCards = state.flashcards.map((card) =>
        card.id === id
          ? { ...card, question: question.trim(), answer: answer.trim(), category: category.trim() || 'General' }
          : card
      );
      saveFlashcardsToStorage(updatedCards);
      return { flashcards: updatedCards };
    });
  },

  deleteFlashcard: (id) => {
    set((state) => {
      // Get currently active filtered list before deletion
      const filtered = state.flashcards.filter((c) => {
        const matchesCat = state.selectedCategory === 'All' || c.category === state.selectedCategory;
        const matchesQuery =
          c.question.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          c.answer.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesCat && matchesQuery;
      });

      // Find the index of the deleted card in the overall list
      const updatedCards = state.flashcards.filter((card) => card.id !== id);
      saveFlashcardsToStorage(updatedCards);

      // Recalculate suitable index
      let nextIndex = state.currentIndex;
      const cardToDelete = state.flashcards.find((c) => c.id === id);
      const isCardInFilteredList = cardToDelete && filtered.some((c) => c.id === id);

      if (isCardInFilteredList) {
        if (state.currentIndex >= filtered.length - 1 && state.currentIndex > 0) {
          nextIndex = state.currentIndex - 1;
        }
      }

      return {
        flashcards: updatedCards,
        currentIndex: Math.max(0, nextIndex),
        isFlipped: false,
      };
    });
  },

  nextCard: () => {
    set((state) => {
      // Get filtered cards count
      const filtered = state.flashcards.filter((c) => {
        const matchesCat = state.selectedCategory === 'All' || c.category === state.selectedCategory;
        const matchesQuery =
          c.question.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          c.answer.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesCat && matchesQuery;
      });

      if (filtered.length === 0) return {};
      return {
        currentIndex: (state.currentIndex + 1) % filtered.length,
        isFlipped: false,
      };
    });
  },

  prevCard: () => {
    set((state) => {
      const filtered = state.flashcards.filter((c) => {
        const matchesCat = state.selectedCategory === 'All' || c.category === state.selectedCategory;
        const matchesQuery =
          c.question.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          c.answer.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesCat && matchesQuery;
      });

      if (filtered.length === 0) return {};
      return {
        currentIndex: (state.currentIndex - 1 + filtered.length) % filtered.length,
        isFlipped: false,
      };
    });
  },

  toggleFlip: () => {
    set((state) => ({ isFlipped: !state.isFlipped }));
  },

  setFlipped: (flipped) => {
    set({ isFlipped: flipped });
  },

  setSelectedCategory: (category) => {
    set({ selectedCategory: category, currentIndex: 0, isFlipped: false });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query, currentIndex: 0, isFlipped: false });
  },

  shuffleCards: () => {
    set((state) => {
      // Fisher-Yates shuffle algorithm
      const cards = [...state.flashcards];
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      return {
        flashcards: cards,
        currentIndex: 0,
        isFlipped: false,
      };
    });
  },

  clearAllCards: () => {
    set({
      flashcards: [],
      currentIndex: 0,
      selectedCategory: 'All',
      isFlipped: false,
    });
    saveFlashcardsToStorage([]);
  },

  restoreDefaultCards: () => {
    set({
      flashcards: DEFAULT_FLASHCARDS,
      currentIndex: 0,
      selectedCategory: 'All',
      isFlipped: false,
    });
    saveFlashcardsToStorage(DEFAULT_FLASHCARDS);
  },
}));
