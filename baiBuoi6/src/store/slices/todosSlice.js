import { createSlice } from '@reduxjs/toolkit'

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [
      { id: 1, text: 'Hoc Redux Toolkit', completed: false },
      { id: 2, text: 'Lam bai tap Buoi 6', completed: false },
    ],
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.unshift({
        id: Date.now(),
        text: action.payload,
        completed: false,
      })
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload)
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload
      const target = state.items.find((todo) => todo.id === id)
      if (target) {
        target.text = text
      }
    },
    toggleTodo: (state, action) => {
      const target = state.items.find((todo) => todo.id === action.payload)
      if (target) {
        target.completed = !target.completed
      }
    },
  },
})

export const { addTodo, removeTodo, updateTodo, toggleTodo } = todosSlice.actions
export default todosSlice.reducer
