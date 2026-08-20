import { create } from 'zustand';

export const useQuizStore = create((set) => ({
  questions: [],
  playerName: '',
  currentQuestionIndex: 0,
  score: 0,
  isFinished: false,
  
  setPlayerName: (name) => set({ playerName: name, currentQuestionIndex: 0, score: 0, isFinished: false }),
  setQuestions: (questions) => set({ questions }),
  setFinished: (score) => set({ isFinished: true, score }),
  
  nextQuestion: () => set((state) => ({ 
    currentQuestionIndex: state.currentQuestionIndex + 1 
  })),
  
  resetQuiz: () => set({ currentQuestionIndex: 0, score: 0, isFinished: false, playerName: '', questions: [] }),
}));
