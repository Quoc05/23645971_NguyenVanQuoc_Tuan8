import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './slices/counterSlice'
import themeReducer from './slices/themeSlice'
import fakeAuthReducer from './slices/fakeAuthSlice'
import todosReducer from './slices/todosSlice'
import cartReducer from './slices/cartSlice'
import notificationReducer from './slices/notificationSlice'
import usersReducer from './slices/usersSlice'
import searchReducer from './slices/searchSlice'
import authApiReducer from './slices/authApiSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    theme: themeReducer,
    fakeAuth: fakeAuthReducer,
    todos: todosReducer,
    cart: cartReducer,
    notifications: notificationReducer,
    users: usersReducer,
    search: searchReducer,
    authApi: authApiReducer,
  },
})
