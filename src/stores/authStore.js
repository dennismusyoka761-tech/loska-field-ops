import { create } from 'zustand'

const useStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null })
    try {
      // Replace with actual API call
      // const response = await fetch('/api/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password })
      // })
      // const data = await response.json()

      // Mock user for demonstration
      const mockUser = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: 'agent'
      }

      set({
        user: mockUser,
        isAuthenticated: true,
        loading: false
      })
    } catch (error) {
      set({
        error: error.message,
        loading: false
      })
      throw error
    }
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      error: null
    })
  },

  updateUser: (userData) => {
    set((state) => ({
      user: { ...state.user, ...userData }
    }))
  },

  setError: (error) => {
    set({ error })
  },

  clearError: () => {
    set({ error: null })
  }
}))

export { useStore }
