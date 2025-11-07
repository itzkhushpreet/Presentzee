import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { db } from '../../config/firebase';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';

// Async thunks
export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (userId, { rejectWithValue }) => {
    try {
      const wishlistRef = doc(db, 'wishlists', userId);
      const wishlistDoc = await getDoc(wishlistRef);
      
      if (wishlistDoc.exists()) {
        return wishlistDoc.data().giftIds || [];
      }
      return [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addToWishlist = createAsyncThunk(
  'wishlist/addToWishlist',
  async ({ userId, giftId }, { rejectWithValue }) => {
    try {
      const wishlistRef = doc(db, 'wishlists', userId);
      const wishlistDoc = await getDoc(wishlistRef);
      
      if (wishlistDoc.exists()) {
        await updateDoc(wishlistRef, {
          giftIds: arrayUnion(giftId)
        });
      } else {
        await setDoc(wishlistRef, {
          userId,
          giftIds: [giftId],
          createdAt: new Date()
        });
      }
      
      return giftId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeFromWishlist = createAsyncThunk(
  'wishlist/removeFromWishlist',
  async ({ userId, giftId }, { rejectWithValue }) => {
    try {
      const wishlistRef = doc(db, 'wishlists', userId);
      await updateDoc(wishlistRef, {
        giftIds: arrayRemove(giftId)
      });
      
      return giftId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  giftIds: [],
  loading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlist: (state) => {
      state.giftIds = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.giftIds = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add to Wishlist
      .addCase(addToWishlist.fulfilled, (state, action) => {
        if (!state.giftIds.includes(action.payload)) {
          state.giftIds.push(action.payload);
        }
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Remove from Wishlist
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.giftIds = state.giftIds.filter(id => id !== action.payload);
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
