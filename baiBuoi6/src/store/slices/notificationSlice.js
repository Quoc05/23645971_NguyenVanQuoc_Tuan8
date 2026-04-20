import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: {
    toasts: [],
  },
  reducers: {
    addNotification: (state, action) => {
      state.toasts.push({
        id: `${Date.now()}_${Math.random().toString(16).slice(2)}`,
        type: action.payload.type || 'info',
        message: action.payload.message,
      })
    },
    removeNotification: (state, action) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload)
    },
  },
})

export const { addNotification, removeNotification } = notificationSlice.actions
export default notificationSlice.reducer
