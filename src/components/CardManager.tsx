/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Alert 
} from 'react-native';
import tw from 'twrnc';
import { useQuizStore } from '../store';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  X, 
  Check, 
  BookOpen, 
  AlertCircle 
} from 'lucide-react-native';

export const CardManager: React.FC = () => {
  const {
    flashcards,
    addFlashcard,
    updateFlashcard,
    deleteFlashcard,
    searchQuery,
    setSearchQuery,
  } = useQuizStore();

  // Form states for NEW card
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Editing state for EXISTING cards
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editQuestion, setEditQuestion] = useState('');
  const [editAnswer, setEditAnswer] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editErrorMsg, setEditErrorMsg] = useState('');

  // Handle adding card
  const handleAddCard = () => {
    if (!newQuestion.trim()) {
      setErrorMsg('Please enter a question');
      return;
    }
    if (!newAnswer.trim()) {
      setErrorMsg('Please enter an answer');
      return;
    }

    const cat = newCategory.trim() || 'General';
    addFlashcard(newQuestion, newAnswer, cat);
    
    // Reset form
    setNewQuestion('');
    setNewAnswer('');
    setNewCategory('');
    setErrorMsg('');
    setIsAdding(false);
  };

  // Turn on edit mode for a card
  const startEditing = (cardId: string, q: string, a: string, c: string) => {
    setEditingCardId(cardId);
    setEditQuestion(q);
    setEditAnswer(a);
    setEditCategory(c);
    setEditErrorMsg('');
  };

  // Handle save edit
  const handleSaveEdit = (id: string) => {
    if (!editQuestion.trim()) {
      setEditErrorMsg('Question cannot be empty');
      return;
    }
    if (!editAnswer.trim()) {
      setEditErrorMsg('Answer cannot be empty');
      return;
    }

    updateFlashcard(id, editQuestion, editAnswer, editCategory.trim() || 'General');
    setEditingCardId(null);
    setEditErrorMsg('');
  };

  const filteredCards = flashcards.filter((card) => {
    const query = searchQuery.toLowerCase();
    return (
      card.question.toLowerCase().includes(query) ||
      card.answer.toLowerCase().includes(query) ||
      card.category.toLowerCase().includes(query)
    );
  });

  const handleDeletePress = (id: string) => {
    Alert.alert(
      "Delete Flashcard",
      "Are you sure you want to delete this flashcard?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteFlashcard(id) }
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={tw`w-full flex flex-col gap-5`} id="card-manager-root">
      {/* Dynamic Search & Create Header */}
      <View style={tw`flex flex-col md:flex-row items-stretch gap-3`} id="filters-panel">
        <View style={tw`relative flex-1 flex-row items-center bg-white border border-slate-200 rounded-xl px-3`} id="search-input-container">
          <Search size={16} color="#94a3b8" style={tw`mr-2`} />
          <TextInput
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)}
            placeholder="Search questions or answers..."
            placeholderTextColor="#94a3b8"
            style={tw`flex-1 py-2.5 text-sm`}
            id="search-flashcards-input"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color="#94a3b8" />
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity
          onPress={() => setIsAdding(!isAdding)}
          style={tw`flex-row items-center justify-center gap-2 py-2.5 px-4 rounded-xl ${
            isAdding 
              ? 'bg-slate-150 border border-slate-200' 
              : 'bg-indigo-600 shadow-sm shadow-indigo-100'
          }`}
          id="toggle-add-form-button"
        >
          {isAdding ? (
            <>
              <X size={14} color="#475569" />
              <Text style={tw`font-semibold text-slate-700 text-sm`}>Cancel</Text>
            </>
          ) : (
            <>
              <Plus size={14} color="#ffffff" />
              <Text style={tw`font-semibold text-white text-sm`}>Add Card</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Add New Card Form */}
      {isAdding && (
        <View style={tw`bg-white border border-indigo-150 rounded-xl p-5 shadow-sm flex flex-col gap-4`} id="add-card-form">
          <View style={tw`flex-row items-center gap-2 pb-1.5 border-b border-indigo-50`}>
            <Text style={tw`text-sm font-bold text-slate-800`}>Add New Flashcard</Text>
          </View>

          {errorMsg ? (
            <View style={tw`flex-row items-center gap-2 bg-rose-50 border border-rose-100 text-rose-700 py-2.5 px-3 rounded-lg`}>
              <AlertCircle size={14} color="#be123c" />
              <Text style={tw`text-xs text-rose-700 font-medium`}>{errorMsg}</Text>
            </View>
          ) : null}

          <View style={tw`flex flex-col gap-1.5`}>
            <Text style={tw`text-xs font-semibold text-slate-600`}>Question front</Text>
            <TextInput
              value={newQuestion}
              onChangeText={(text) => setNewQuestion(text)}
              placeholder="e.g., What does DOM stand for?"
              placeholderTextColor="#94a3b8"
              style={tw`w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm`}
            />
          </View>

          <View style={tw`flex flex-col gap-1.5`}>
            <Text style={tw`text-xs font-semibold text-slate-600`}>Answer back</Text>
            <TextInput
              value={newAnswer}
              onChangeText={(text) => setNewAnswer(text)}
              placeholder="e.g., Document Object Model."
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={3}
              style={tw`w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm min-h-[60px]`}
            />
          </View>

          <View style={tw`flex flex-col gap-3`}>
            <View style={tw`flex flex-col gap-1.5`}>
              <Text style={tw`text-xs font-semibold text-slate-600`}>Topic / Category</Text>
              <TextInput
                value={newCategory}
                onChangeText={(text) => setNewCategory(text)}
                placeholder="e.g., Web Dev, History, General"
                placeholderTextColor="#94a3b8"
                style={tw`w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm`}
              />
            </View>

            <TouchableOpacity
              onPress={handleAddCard}
              style={tw`w-full bg-indigo-600 py-3 rounded-lg items-center`}
              id="submit-new-card-button"
            >
              <Text style={tw`text-white font-bold text-sm`}>Create Flashcard</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Cards Scrollable Table */}
      <View style={tw`flex flex-col gap-3`} id="cards-manager-list-section">
        <View style={tw`flex-row items-center justify-between`}>
          <View style={tw`flex-row items-center gap-1.5`}>
            <BookOpen size={14} color="#94a3b8" />
            <Text style={tw`text-xs font-bold tracking-wider text-slate-400 uppercase`}>
              Deck Customize ({flashcards.length})
            </Text>
          </View>
        </View>

        <View style={tw`flex flex-col gap-3`} id="customize-grid">
          {filteredCards.map((card) => {
            const isEditing = editingCardId === card.id;

            if (isEditing) {
              return (
                <View 
                  key={card.id} 
                  style={tw`bg-white border-2 border-indigo-500 rounded-xl p-5 shadow-sm flex flex-col gap-3`}
                  id={`edit-item-${card.id}`}
                >
                  <Text style={tw`text-[10px] uppercase font-bold bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded self-start`}>
                    Editing Card
                  </Text>

                  {editErrorMsg ? (
                    <View style={tw`flex-row items-center gap-1.5`}>
                      <AlertCircle size={14} color="#e11d48" />
                      <Text style={tw`text-rose-600 text-xs`}>{editErrorMsg}</Text>
                    </View>
                  ) : null}

                  <View style={tw`flex flex-col gap-1.5`}>
                    <TextInput
                      value={editQuestion}
                      onChangeText={(text) => setEditQuestion(text)}
                      placeholder="Question front"
                      style={tw`w-full px-3 py-2 bg-slate-50 border border-slate-205 rounded-lg text-sm`}
                    />
                  </View>

                  <View style={tw`flex flex-col gap-1.5`}>
                    <TextInput
                      value={editAnswer}
                      onChangeText={(text) => setEditAnswer(text)}
                      placeholder="Answer back"
                      multiline
                      style={tw`w-full px-3 py-2 bg-slate-50 border border-slate-205 rounded-lg text-sm min-h-[50px]`}
                    />
                  </View>

                  <View style={tw`flex flex-col gap-3 mt-1`}>
                    <TextInput
                      value={editCategory}
                      onChangeText={(text) => setEditCategory(text)}
                      placeholder="Category"
                      style={tw`px-3 py-2 bg-slate-50 border border-slate-205 rounded-lg text-xs`}
                    />

                    <View style={tw`flex-row gap-2.5 justify-end`}>
                      <TouchableOpacity
                        onPress={() => setEditingCardId(null)}
                        style={tw`py-2 px-4 rounded-lg border border-slate-200 bg-white`}
                      >
                        <Text style={tw`text-slate-500 font-semibold text-xs`}>Cancel</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleSaveEdit(card.id)}
                        style={tw`py-2 px-4 rounded-lg bg-indigo-600 flex-row items-center gap-1.5`}
                      >
                        <Check size={12} color="#ffffff" />
                        <Text style={tw`text-white font-bold text-xs`}>Save</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            }

            return (
              <View 
                key={card.id} 
                style={tw`bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3`}
                id={`card-item-${card.id}`}
              >
                <View style={tw`flex-row items-start justify-between gap-2`}>
                  <View style={tw`flex-1 gap-1.5`}>
                    <View style={tw`bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded self-start`}>
                      <Text style={tw`text-[10px] font-bold text-indigo-600 uppercase`}>
                        {card.category}
                      </Text>
                    </View>
                    <Text style={tw`text-sm font-bold text-slate-800 leading-snug`}>
                      Q: {card.question}
                    </Text>
                  </View>
                  
                  {/* Action controls */}
                  <View style={tw`flex-row items-center gap-1.5`}>
                    <TouchableOpacity
                      onPress={() => startEditing(card.id, card.question, card.answer, card.category)}
                      style={tw`p-1.5 rounded-lg border border-slate-250`}
                    >
                      <Edit3 size={12} color="#6366f1" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDeletePress(card.id)}
                      style={tw`p-1.5 rounded-lg border border-slate-250`}
                    >
                      <Trash2 size={12} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={tw`bg-slate-50 border border-slate-100 rounded-lg p-3`}>
                  <Text style={tw`text-[10px] text-slate-400 uppercase tracking-widest font-bold font-mono mb-1`}>Answer Back</Text>
                  <Text style={tw`text-xs text-slate-600 leading-normal`}>
                    {card.answer}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};
