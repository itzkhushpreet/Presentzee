import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Async thunks
export const fetchGifts = createAsyncThunk(
  'gifts/fetchGifts',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/gifts', { params: filters });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch gifts');
    }
  }
);

export const fetchGiftById = createAsyncThunk(
  'gifts/fetchGiftById',
  async (giftId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/gifts/${giftId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch gift');
    }
  }
);

const initialState = {
  items: [],
  currentGift: null,
  loading: false,
  error: null,
  totalPages: 1,
  currentPage: 1,
};

const giftsSlice = createSlice({
  name: 'gifts',
  initialState,
  reducers: {
    clearCurrentGift: (state) => {
      state.currentGift = null;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Gifts
      .addCase(fetchGifts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGifts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.gifts || action.payload;
        state.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchGifts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Gift by ID
      .addCase(fetchGiftById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGiftById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentGift = action.payload;
      })
      .addCase(fetchGiftById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentGift, setCurrentPage } = giftsSlice.actions;
export default giftsSlice.reducer;
