import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const searchUsers = createAsyncThunk('search/searchUsers', async (keyword, { rejectWithValue }) => {
  try {
    const response = await fetch(`https://dummyjson.com/users/search?q=${encodeURIComponent(keyword)}`)
    if (!response.ok) {
      throw new Error('Khong the tim kiem user')
    }
    const data = await response.json()
    return data.users || []
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload
    },
    clearResults: (state) => {
      state.results = []
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.results = action.payload
      })
      .addCase(searchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Da co loi xay ra'
      })
  },
})

export const { setQuery, clearResults } = searchSlice.actions
export default searchSlice.reducer
