import { create } from 'zustand'

const sinhalaTexts = {
  subjects: {
    sinhala: 'සිංහල',
    english: 'ඉංග්‍රීසි',
    maths: 'ගණිතය',
    science: 'විද්‍යාව',
    buddhism: 'බුද්ධ ධර්ම',
    history: 'ඉතිහාසය',
  },
  common: {
    home: 'ගෙවල්',
    dashboard: 'පුටුව විශ්ලේෂණ',
    practice: 'පුහුණුව',
    results: 'ප්‍රතිඵල',
    logout: 'ඉවත්වෙන්න',
    loading: 'පූරණය වෙමින් පවතී...',
    error: 'දෝෂයක් සිදුවිය',
    success: 'සාර්థක',
  }
}

export const useStore = create((set) => ({
  user: null,
  subjects: [],
  papers: [],
  results: [],
  currentPaper: null,
  userResponses: {},
  
  setUser: (user) => set({ user }),
  setSubjects: (subjects) => set({ subjects }),
  setPapers: (papers) => set({ papers }),
  setResults: (results) => set({ results }),
  setCurrentPaper: (paper) => set({ currentPaper: paper }),
  setUserResponses: (responses) => set({ userResponses: responses }),
  addResponse: (questionId, answer) => set((state) => ({
    userResponses: {
      ...state.userResponses,
      [questionId]: answer
    }
  })),
  clearResponses: () => set({ userResponses: {} }),
}))

export const useLanguage = create((set) => ({
  language: 'si',
  texts: sinhalaTexts,
  setLanguage: (lang) => set({ language: lang }),
  getText: (key) => {
    const keys = key.split('.')
    let value = sinhalaTexts
    for (let k of keys) {
      value = value[k]
    }
    return value || key
  }
}))
