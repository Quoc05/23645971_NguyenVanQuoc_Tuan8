import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const TOKEN_KEY = 'buoi6_auth_token'
const USER_KEY = 'buoi6_auth_user'

const initialToken = localStorage.getItem(TOKEN_KEY)
const initialUser = localStorage.getItem(USER_KEY)

export const loginWithApi = createAsyncThunk('authApi/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: credentials.username,
        password: credentials.password,
      }),
    })

    if (!response.ok) {
      throw new Error('Sai thong tin dang nhap')
    }

    const data = await response.json()
    return {
      token: data.accessToken,
      user: {
        id: data.id,
        username: data.username,
        email: data.email,
      },
    }
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchAuthProfile = createAsyncThunk('authApi/profile', async (_, { getState, rejectWithValue }) => {
  try {
    const token = getState().authApi.token
    const response = await fetch('https://dummyjson.com/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      throw new Error('Khong lay duoc profile')
    }

    const data = await response.json()
    return {
      id: data.id,
      username: data.username,
      email: data.email,
    }
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const authApiSlice = createSlice({
  name: 'authApi',
  initialState: {
    token: initialToken || null,
    user: initialUser ? JSON.parse(initialUser) : null,
    loading: false,
    error: null,
  },
  reducers: {
    logoutApi: (state) => {
      state.token = null
      state.user = null
      state.error = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginWithApi.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginWithApi.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        localStorage.setItem(TOKEN_KEY, action.payload.token)
        localStorage.setItem(USER_KEY, JSON.stringify(action.payload.user))
      })
      .addCase(loginWithApi.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Da co loi xay ra'
      })
      .addCase(fetchAuthProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAuthProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        localStorage.setItem(USER_KEY, JSON.stringify(action.payload))
      })
      .addCase(fetchAuthProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Da co loi xay ra'
      })
  },
})

export const { logoutApi } = authApiSlice.actions
export default authApiSlice.reducer
