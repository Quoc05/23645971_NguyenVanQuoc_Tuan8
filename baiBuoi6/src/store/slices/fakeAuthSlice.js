import { createSlice } from '@reduxjs/toolkit'

const fakeAuthSlice = createSlice({
  name: 'fakeAuth',
  initialState: {
    user: null,
  },
  reducers: {
    loginFake: (state, action) => {
      state.user = {
        username: action.payload.username,
      }
    },
    logoutFake: (state) => {
      state.user = null
    },
  },
})

export const { loginFake, logoutFake } = fakeAuthSlice.actions
export default fakeAuthSlice.reducer
