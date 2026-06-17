/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Platform,
  SafeAreaView
} from 'react-native';
import tw from 'twrnc';
import { CardQuiz } from './components/CardQuiz';
import { CardManager } from './components/CardManager';
import { useQuizStore } from './store';
import { 
  GraduationCap, 
  Layers, 
  BookOpen, 
  Info 
} from 'lucide-react-native';

export default function App() {
  const { flashcards, initStore, clearAllCards, restoreDefaultCards } = useQuizStore();

  // Load saved cards automatically from AsyncStorage/localStorage on launch
  useEffect(() => {
    initStore();
  }, []);

  const totalCategories = Array.from(new Set(flashcards.map((c) => c.category))).length;

  const handleClearDeck = () => {
    // Check environment since standard Alert.alert confirm works natively, but on web standard confirm is safer
    if (Platform.OS === 'web') {
      if (window.confirm("Are you sure you want to clear all cards from the deck?")) {
        clearAllCards();
      }
    } else {
      Alert.alert(
        "Clear Study Deck",
        "Are you sure you want to completely empty the card list? This lets you build completely custom decks.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Clear Deck", style: "destructive", onPress: () => clearAllCards() }
        ]
      );
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-slate-50`} id="app-viewport">
      {/* Top brand accent indicator */}
      <View style={[tw`h-1 w-full`, { backgroundColor: '#4f46e5' }]} id="brand-border" />

      <ScrollView 
        style={tw`flex-1`}
        contentContainerStyle={tw`w-full max-w-6xl mx-auto px-4 py-6 md:py-8 flex flex-col gap-6`}
        id="main-content-layout"
      >
        {/* Header Section */}
        <View style={tw`flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-slate-200`} id="app-header">
          <View style={tw`gap-1`}>
            <View style={tw`flex-row items-center gap-2`}>
              <View style={tw`p-1.5 bg-indigo-50 border border-indigo-100 rounded-lg`}>
                <GraduationCap size={18} color="#4f46e5" />
              </View>
              <Text style={tw`text-lg md:text-xl font-black text-slate-900 tracking-tight`} id="app-title">
                Smart Flashcards & Quiz
              </Text>
            </View>
            <Text style={tw`text-xs text-slate-500`}>
              An interactive learning quiz deck. Flip cards, track progress, and customize topics.
            </Text>
          </View>

          {/* Stat indicators & Deck Controls */}
          <View style={tw`flex-row flex-wrap items-center gap-2.5`} id="stats-ribbon">
            <View style={tw`flex-row items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-sm`}>
              <Layers size={13} color="#4f46e5" />
              <Text style={tw`text-xs text-slate-600 font-mono`}>
                Cards: <Text style={tw`text-slate-800 font-bold`}>{flashcards.length}</Text>
              </Text>
            </View>
            
            <View style={tw`flex-row items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-sm`}>
              <BookOpen size={13} color="#06b6d4" />
              <Text style={tw`text-xs text-slate-600 font-mono`}>
                Topics: <Text style={tw`text-slate-800 font-bold`}>{totalCategories}</Text>
              </Text>
            </View>

            <View style={tw`flex-row items-center ml-1`}>
              {flashcards.length > 0 ? (
                <TouchableOpacity
                  onPress={handleClearDeck}
                  style={tw`bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-xl shadow-sm`}
                  id="header-clear-all-deck"
                >
                  <Text style={tw`text-xs font-bold text-rose-600`}>Clear Deck</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={restoreDefaultCards}
                  style={tw`bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-xl shadow-sm`}
                  id="header-restore-default-deck"
                >
                  <Text style={tw`text-xs font-bold text-indigo-600`}>Restore Defaults</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* 2-Column Responsive Layout */}
        <View style={tw`flex-col lg:flex-row gap-6 items-start`} id="app-grid-columns">
          {/* Column 1: Active Study Quiz (Left on Desktop, Top on Mobile) */}
          <View 
            style={tw`w-full lg:w-[45%] bg-white border border-slate-150 rounded-2xl p-5 shadow-sm flex flex-col gap-4`}
            id="study-quiz-column"
          >
            <View style={tw`border-b border-slate-100 pb-2.5`}>
              <Text style={tw`text-sm font-bold text-slate-800`}>Active Study Arena</Text>
              <Text style={tw`text-[10px] text-slate-400 mt-0.5`}>Flip cards to test your knowledge</Text>
            </View>

            <CardQuiz />
          </View>

          {/* Column 2: Cards Customization List/Add/Search (Right on Desktop, Bottom on Mobile) */}
          <View style={tw`w-full lg:w-[55%] flex flex-col gap-5`} id="customize-management-column">
            <CardManager />
          </View>
        </View>

        {/* Interactive Informative Footer */}
        <View style={tw`mt-4 border-t border-slate-200 pt-5 flex-col sm:flex-row items-center justify-between gap-3`} id="app-footer">
          <View style={tw`flex-row items-center gap-1.5`}>
            <Info size={13} color="#94a3b8" />
            <Text style={tw`text-xs text-slate-400`}>
              Zustand cross-platform local persistence. Add, edit, or delete cards to customize your study notes.
            </Text>
          </View>
          <Text style={tw`text-[11px] text-slate-400 font-mono`}>
            &copy; {new Date().getFullYear()} Flashcards Hub
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
