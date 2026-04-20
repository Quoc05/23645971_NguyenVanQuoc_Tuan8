import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addProduct: (state, action) => {
      const found = state.items.find((item) => item.id === action.payload.id)
      if (found) {
        found.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    increaseQuantity: (state, action) => {
      const found = state.items.find((item) => item.id === action.payload)
      if (found) {
        found.quantity += 1
      }
    },
    decreaseQuantity: (state, action) => {
      const found = state.items.find((item) => item.id === action.payload)
      if (found) {
        found.quantity -= 1
        if (found.quantity <= 0) {
          state.items = state.items.filter((item) => item.id !== action.payload)
        }
      }
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addProduct, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
