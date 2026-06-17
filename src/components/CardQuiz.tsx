/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Animated, 
  ScrollView, 
  Platform 
} from 'react-native';
import tw from 'twrnc';
import { useQuizStore } from '../store';
import { 
  ArrowLeft, 
  ArrowRight, 
  HelpCircle, 
  BookOpen, 
  Shuffle, 
  Tag, 
  RotateCw
} from 'lucide-react-native';

const AnimatedView = Animated.View as any;

export const CardQuiz: React.FC = () => {
  const {
    flashcards,
    currentIndex,
    selectedCategory,
    searchQuery,
    isFlipped,
    nextCard,
    prevCard,
    toggleFlip,
    setSelectedCategory,
    shuffleCards,
  } = useQuizStore();

  // Filter flashcards based on active category and search query
  const filteredCards = flashcards.filter((card) => {
    const matchesCat = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesQuery =
      card.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  // Bug Fix: Safeguard against index out of bounds when filters change
  const safeIndex = currentIndex >= filteredCards.length ? 0 : currentIndex;
  const activeCard = filteredCards[safeIndex];

  // Rotate Animation References
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Sync state flip change to physical animation rotation
  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: isFlipped ? 180 : 0,
      friction: 8,
      tension: 15,
      useNativeDriver: Platform.OS !== 'web', 
    }).start();
  }, [isFlipped]);

  // Interpolate degrees for rotation
  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  // Bulletproof backface transition: interpolate opacity to hide non-active side completely
  const frontOpacity = animatedValue.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = animatedValue.interpolate({
    inputRange: [0, 90, 91, 180],
    outputRange: [0, 0, 1, 1],
  });

  // Extract unique categories for filter
  const categories = ['All', ...Array.from(new Set(flashcards.map((c) => c.category)))];

  return (
    <View style={tw`w-full flex flex-col gap-5`} id="quiz-section-wrapper">
      {/* Category Tabs & Quick Action */}
      <View style={tw`flex flex-col gap-2.5`} id="categories-container">
        <View style={tw`flex flex-row items-center justify-between`}>
          <View style={tw`flex-row items-center gap-2`}>
            <Tag size={13} color="#4f46e5" />
            <Text style={tw`text-xs font-bold tracking-wider text-slate-500 uppercase`}>
              Categories
            </Text>
          </View>
          <TouchableOpacity
            onPress={shuffleCards}
            disabled={flashcards.length < 2}
            style={tw`flex-row items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg ${flashcards.length < 2 ? 'opacity-50' : ''}`}
            id="shuffle-quiz-button"
          >
            <Shuffle size={12} color="#4f46e5" />
            <Text style={tw`text-xs font-bold text-indigo-700`}>Shuffle Deck</Text>
          </TouchableOpacity>
        </View>
        
        {/* Chips Categories Panel */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={tw`flex-row gap-1.5 py-1`}
          contentContainerStyle={tw`gap-1.5`}
          id="category-chips-list"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={tw`px-4 py-1.5 rounded-full border ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-600 shadow-sm shadow-indigo-100'
                    : 'bg-white border-slate-200'
                }`}
                id={`cat-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <Text style={tw`text-xs font-semibold ${isActive ? 'text-white font-bold' : 'text-slate-600'}`}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Main Flashcard Arena */}
      <View style={tw`items-center justify-center gap-5 py-1`} id="flashcard-deck-viewport">
        {filteredCards.length > 0 && activeCard ? (
          <View style={tw`w-full flex flex-col items-center gap-5`} id="quiz-play-arena">
            {/* Flip Card Interactive Container */}
            <TouchableOpacity 
              activeOpacity={0.95}
              onPress={toggleFlip}
              style={tw`w-full h-80 relative`}
              id="active-flashcard-interactive"
            >
              {/* CARD FRONT (Question) */}
              <AnimatedView 
                style={[
                  tw`absolute inset-0 w-full h-full bg-white rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-100 flex flex-col justify-between p-7`,
                  {
                    transform: [{ rotateY: frontInterpolate }],
                    backfaceVisibility: 'hidden',
                    opacity: frontOpacity,
                    zIndex: isFlipped ? 2 : 10,
                  }
                ]}
              >
                {/* Header Info */}
                <View style={tw`flex-row items-center justify-between w-full`}>
                  <View style={tw`bg-indigo-50 border border-indigo-100/60 px-3 py-1 rounded-full`}>
                    <Text style={tw`text-[10px] font-extrabold text-indigo-700 uppercase tracking-wider`}>
                      {activeCard.category}
                    </Text>
                  </View>
                  <View style={tw`flex-row items-center gap-1.5`}>
                    <Text style={tw`text-xs font-bold text-slate-400 font-mono`}>
                      {safeIndex + 1}/{filteredCards.length}
                    </Text>
                    <HelpCircle size={17} color="#4f46e5" />
                  </View>
                </View>

                {/* Main Content */}
                <View style={tw`flex-1 items-center justify-center py-5`}>
                  <Text style={tw`text-xl font-bold text-slate-800 text-center leading-relaxed px-1`}>
                    {activeCard.question}
                  </Text>
                </View>

                {/* Footer Controls */}
                <View style={tw`flex-row items-center justify-between border-t border-slate-100 pt-4`}>
                  <Text style={tw`font-bold text-[10px] text-slate-400 tracking-wider uppercase font-mono`}>Question CARD</Text>
                  <View style={tw`flex-row items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100`}>
                    <RotateCw size={12} color="#4f46e5" />
                    <Text style={tw`text-xs font-bold text-indigo-600`}>Tap to flip</Text>
                  </View>
                </View>
              </AnimatedView>

              {/* CARD BACK (Answer) */}
              <AnimatedView 
                style={[
                  tw`absolute inset-0 w-full h-full bg-slate-900 rounded-3xl border border-slate-850 shadow-lg flex flex-col justify-between p-7`,
                  {
                    transform: [{ rotateY: backInterpolate }],
                    backfaceVisibility: 'hidden',
                    opacity: backOpacity,
                    zIndex: isFlipped ? 10 : 2,
                  }
                ]}
              >
                {/* Header Info */}
                <View style={tw`flex-row items-center justify-between w-full`}>
                  <View style={tw`bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full`}>
                    <Text style={tw`text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider`}>
                      {activeCard.category}
                    </Text>
                  </View>
                  <View style={tw`flex-row items-center gap-1.5`}>
                    <Text style={tw`text-xs font-bold text-slate-550 font-mono`}>
                      {safeIndex + 1}/{filteredCards.length}
                    </Text>
                    <BookOpen size={17} color="#10b981" />
                  </View>
                </View>

                {/* React Native Native Web scrolling container for text back */}
                <ScrollView 
                  style={tw`flex-1 my-3`}
                  contentContainerStyle={tw`justify-center items-center py-3`}
                  showsVerticalScrollIndicator={false}
                >
                  <Text style={tw`text-base text-slate-100 font-medium text-center leading-relaxed px-1`}>
                    {activeCard.answer}
                  </Text>
                </ScrollView>

                {/* Footer Controls */}
                <View style={tw`flex-row items-center justify-between border-t border-slate-800 pt-4`}>
                  <Text style={tw`font-bold text-[10px] text-emerald-400 tracking-wider uppercase font-mono`}>Answer Back</Text>
                  <View style={tw`bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg`}>
                    <Text style={tw`text-xs font-bold text-emerald-400`}>Correctly Answered!</Text>
                  </View>
                </View>
              </AnimatedView>
            </TouchableOpacity>

            {/* Deck Navigation Controls */}
            <View style={tw`flex flex-col items-center gap-3 w-full`} id="quiz-controls-panel">
              {/* Card Pagination Counter */}
              <View style={tw`flex-row items-center justify-between w-full px-1`}>
                <Text style={tw`text-xs font-bold text-slate-500`}>
                  Card <Text style={tw`text-slate-800 font-extrabold`}>{safeIndex + 1}</Text> of{' '}
                  <Text style={tw`text-slate-800 font-extrabold`}>{filteredCards.length}</Text>
                </Text>
                <Text style={tw`text-slate-400 text-xs font-bold font-mono`}>
                  {Math.round(((safeIndex + 1) / filteredCards.length) * 100)}% Complete
                </Text>
              </View>

              {/* Progress Bar */}
              <View style={tw`w-full bg-slate-200 h-2 rounded-full overflow-hidden`}>
                <View 
                  style={[
                    tw`bg-indigo-600 h-full rounded-full`,
                    { width: `${((safeIndex + 1) / filteredCards.length) * 100}%` }
                  ]}
                />
              </View>

              {/* Control Buttons */}
              <View style={tw`flex-row items-center justify-between w-full gap-3 mt-1.5`} id="quiz-navigation-buttons">
                <TouchableOpacity
                  onPress={prevCard}
                  style={tw`flex-1 h-12 flex-row items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50`}
                  id="quiz-prev-button"
                >
                  <ArrowLeft size={15} color="#475569" />
                  <Text style={tw`font-bold text-slate-700 text-sm`}>Previous</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={toggleFlip}
                  style={tw`flex-1 h-12 bg-indigo-600 hover:bg-indigo-700 rounded-xl items-center justify-center shadow-md shadow-indigo-100`}
                  id="quiz-show-answer-button"
                >
                  <Text style={tw`text-white font-extrabold text-sm`}>
                    {isFlipped ? 'Show Question' : 'Flip Card'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={nextCard}
                  style={tw`flex-1 h-12 flex-row items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50`}
                  id="quiz-next-button"
                >
                  <Text style={tw`font-bold text-slate-700 text-sm`}>Next</Text>
                  <ArrowRight size={15} color="#475569" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ) : (
          <View style={tw`w-full bg-white border border-slate-200 rounded-3xl p-8 items-center justify-center gap-3 shadow-sm`} id="empty-interactive-state">
            <View style={tw`p-4 bg-slate-50 rounded-full`}>
              <HelpCircle size={32} color="#4f46e5" />
            </View>
            <Text style={tw`text-base font-bold text-slate-800 mt-1`}>No Matching Flashcards</Text>
            <Text style={tw`text-xs text-slate-400 text-center max-w-xs leading-normal`}>
              {searchQuery 
                ? `No cards found relating to "${searchQuery}". Try updating your search.`
                : "You don't have any flashcards in this category. Add new cards or restore default topics to begin!"}
            </Text>
            {selectedCategory !== 'All' && (
              <TouchableOpacity onPress={() => setSelectedCategory('All')}>
                <Text style={tw`text-xs text-indigo-600 font-bold mt-1`}>
                  Clear Category Filter
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};
