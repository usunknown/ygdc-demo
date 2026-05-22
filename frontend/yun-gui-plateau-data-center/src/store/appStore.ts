import { create } from 'zustand'
import { getStorage, setStorage, STORAGE_KEYS } from '@/utils'

type Language = 'zh-CN' | 'en-US'

interface AppState {
  language: Language
  searchKeyword: string
  setLanguage: (lang: Language) => void
  setSearchKeyword: (keyword: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  language: getStorage<Language>(STORAGE_KEYS.LANGUAGE) || 'zh-CN',
  searchKeyword: '',
  setLanguage: (language) => {
    setStorage(STORAGE_KEYS.LANGUAGE, language)
    set({ language })
  },
  setSearchKeyword: (searchKeyword) => set({ searchKeyword }),
}))
