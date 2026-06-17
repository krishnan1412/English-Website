// src/context/ProgressContext.js
// Centralized state for "words learned" and "exercises completed".
// Uses Context + useReducer so any component can read/update progress
// without passing props down through every level.

import React, { createContext, useContext, useReducer, useEffect } from "react";

const STORAGE_KEY = "ael_progress_v1";

const initialState = {
  learnedWordIds: [],     // ids of words the user marked "learned"
  completedExerciseIds: [] // ids of words whose exercise was answered correctly
};

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialState;
  } catch {
    return initialState;
  }
}

function progressReducer(state, action) {
  switch (action.type) {
    case "MARK_LEARNED": {
      if (state.learnedWordIds.includes(action.wordId)) return state;
      return { ...state, learnedWordIds: [...state.learnedWordIds, action.wordId] };
    }
    case "UNMARK_LEARNED": {
      return {
        ...state,
        learnedWordIds: state.learnedWordIds.filter((id) => id !== action.wordId)
      };
    }
    case "COMPLETE_EXERCISE": {
      if (state.completedExerciseIds.includes(action.wordId)) return state;
      return {
        ...state,
        completedExerciseIds: [...state.completedExerciseIds, action.wordId]
      };
    }
    case "RESET": {
      return initialState;
    }
    default:
      return state;
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, dispatch] = useReducer(progressReducer, undefined, loadInitialState);

  // Persist progress whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = {
    ...state,
    markLearned: (wordId) => dispatch({ type: "MARK_LEARNED", wordId }),
    unmarkLearned: (wordId) => dispatch({ type: "UNMARK_LEARNED", wordId }),
    completeExercise: (wordId) => dispatch({ type: "COMPLETE_EXERCISE", wordId }),
    resetProgress: () => dispatch({ type: "RESET" })
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

// Custom hook for easy access in any component: const { learnedWordIds } = useProgress();
export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside a ProgressProvider");
  return ctx;
}
