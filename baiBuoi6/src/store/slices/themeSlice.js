import { createSlice } from '@reduxjs/toolkit'

const THEME_KEY = 'buoi6_theme'
const storedTheme = localStorage.getItem(THEME_KEY)
const initialTheme = storedTheme === 'dark' ? 'dark' : 'light'

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: initialTheme,
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      localStorage.setItem(THEME_KEY, state.mode)
    },
  },
})

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer
