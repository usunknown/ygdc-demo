import { create } from 'zustand'
import { getStorage, setStorage, removeStorage, STORAGE_KEYS } from '@/utils'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  loginModalOpen: boolean
  registerModalOpen: boolean
  openLoginModal: () => void
  closeLoginModal: () => void
  openRegisterModal: () => void
  closeRegisterModal: () => void
  switchToRegister: () => void
  switchToLogin: () => void
  login: (token: string, user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => {
  const token = getStorage<string>(STORAGE_KEYS.TOKEN)
  const user = getStorage<User>(STORAGE_KEYS.USER)

  return {
    user: user || null,
    token: token || null,
    isAuthenticated: !!(token && user),
    isAdmin: user?.role === 'ADMIN',
    loginModalOpen: false,
    registerModalOpen: false,

    openLoginModal: () => set({ loginModalOpen: true, registerModalOpen: false }),
    closeLoginModal: () => set({ loginModalOpen: false }),
    openRegisterModal: () => set({ registerModalOpen: true, loginModalOpen: false }),
    closeRegisterModal: () => set({ registerModalOpen: false }),
    switchToRegister: () => set({ loginModalOpen: false, registerModalOpen: true }),
    switchToLogin: () => set({ registerModalOpen: false, loginModalOpen: true }),

    login: (token, user) => {
      setStorage(STORAGE_KEYS.TOKEN, token)
      setStorage(STORAGE_KEYS.USER, user)
      set({ token, user, isAuthenticated: true, isAdmin: user.role === 'ADMIN', loginModalOpen: false })
    },
    logout: () => {
      removeStorage(STORAGE_KEYS.TOKEN)
      removeStorage(STORAGE_KEYS.USER)
      set({ token: null, user: null, isAuthenticated: false, isAdmin: false })
    },
  }
})
