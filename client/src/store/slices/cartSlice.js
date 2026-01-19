import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartAPI } from '../../api';

const loadCartFromLocalStorage = () => {
  try {
    const cartItems = localStorage.getItem('cartItems');
    if (cartItems) {
      return JSON.parse(cartItems);
    }
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
  }
  return [];
};

export const updateCartQuantityAsync = createAsyncThunk(
  'cart/updateQuantityAsync',
  async ({ productId, quantity, isIncrease }, { rejectWithValue }) => {
    try {
      if (isIncrease) {
        await cartAPI.increaseQuantity(productId);
      } else {
        await cartAPI.decreaseQuantity(productId);
      }
      return { productId, quantity };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeFromCartAsync = createAsyncThunk(
  'cart/removeFromCartAsync',
  async (productId, { rejectWithValue }) => {
    try {
      await cartAPI.removeFromCart(productId);
      return productId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const clearCartAsync = createAsyncThunk(
  'cart/clearCartAsync',
  async (_, { rejectWithValue }) => {
    try {
      await cartAPI.clearCart();
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: loadCartFromLocalStorage(),
  total: loadCartFromLocalStorage().reduce((sum, item) => sum + item.price * item.quantity, 0),
  loading: false,
  error: null,
  cartId: null,
  isAuthenticated: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Local cart actions
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      // Save to localStorage
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      // Save to localStorage
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      // Save to localStorage
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      // Clear localStorage
      localStorage.removeItem('cartItems');
    },
    
    // Backend sync actions
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setCartFromBackend: (state, action) => {
      const items = action.payload;
      if (items && items.length > 0) {
        state.items = items;
        state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        // Save to localStorage
        localStorage.setItem('cartItems', JSON.stringify(state.items));
      } else {
        state.items = [];
        state.total = 0;
        // Clear localStorage
        localStorage.removeItem('cartItems');
      }
      state.loading = false;
      state.error = null;
    },
    syncItemWithBackend: (state, action) => {
      const { productId, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === productId);
      if (existingItem) {
        existingItem.quantity = quantity;
      }
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    // Handle authentication state changes
    handleAuthChange: (state, action) => {
      const { isAuthenticated } = action.payload;
      state.isAuthenticated = isAuthenticated;
      
      if (!isAuthenticated) {
        // Clear cart when user logs out
        state.items = [];
        state.total = 0;
        state.cartId = null;
        localStorage.removeItem('cartItems');
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle updateCartQuantityAsync
      .addCase(updateCartQuantityAsync.fulfilled, (state, action) => {
        const { productId, quantity } = action.payload;
        const item = state.items.find(item => item.id === productId);
        if (item) {
          item.quantity = quantity;
        }
        state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        localStorage.setItem('cartItems', JSON.stringify(state.items));
      })
      .addCase(updateCartQuantityAsync.rejected, (state, action) => {
        state.error = action.payload;
        console.error('Failed to update cart quantity:', action.payload);
      })
      // Handle removeFromCartAsync
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        const productId = action.payload;
        state.items = state.items.filter(item => item.id !== productId);
        state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        localStorage.setItem('cartItems', JSON.stringify(state.items));
      })
      .addCase(removeFromCartAsync.rejected, (state, action) => {
        state.error = action.payload;
        console.error('Failed to remove item from cart:', action.payload);
      })
      // Handle clearCartAsync
      .addCase(clearCartAsync.fulfilled, (state) => {
        state.items = [];
        state.total = 0;
        localStorage.removeItem('cartItems');
      })
      .addCase(clearCartAsync.rejected, (state, action) => {
        state.error = action.payload;
        console.error('Failed to clear cart:', action.payload);
      });
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart,
  setLoading,
  setError,
  setCartFromBackend,
  syncItemWithBackend,
  handleAuthChange
} = cartSlice.actions;

export default cartSlice.reducer;
