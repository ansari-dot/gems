import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productAPI } from '../../api.js';

// Async thunk to fetch products from backend
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productAPI.getAllProducts();
      console.log('API Response:', response); // Debug log
      return response;
    } catch (error) {
      console.error('API Error:', error); // Debug log
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk to fetch products by category
export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async (category, { rejectWithValue }) => {
    try {
      if (category === 'all') {
        const response = await productAPI.getAllProducts();
        return response;
      } else {
        const response = await productAPI.getProductsByCategory(category);
        return response;
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  categories: [],
  selectedCategory: 'all',
  priceRange: [0, 10000],
  sortBy: 'name',
  sortOrder: 'asc',
  searchTerm: '',
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    clearFilters: (state) => {
      state.selectedCategory = 'all';
      state.priceRange = [0, 10000];
      state.sortBy = 'name';
      state.sortOrder = 'asc';
      state.searchTerm = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        
        // Handle different response formats
        let products = action.payload;
        if (action.payload && action.payload.products) {
          products = action.payload.products;
        }
        
        // Ensure we have an array
        if (!Array.isArray(products)) {
          console.error('API response is not an array:', action.payload);
          state.items = [];
          state.categories = ['all'];
          return;
        }
        
        state.items = products;
        
        // Extract unique categories from products
        if (products.length > 0) {
          const uniqueCategories = [...new Set(products.map(product => product.category))];
          console.log('Extracted categories from products:', uniqueCategories);
          console.log('All products with their categories:', products.map(p => ({name: p.name, category: p.category})));
          state.categories = ['all', ...uniqueCategories];
        } else {
          state.categories = ['all'];
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle fetchProductsByCategory
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        
        // Handle different response formats
        let products = action.payload;
        if (action.payload && action.payload.products) {
          products = action.payload.products;
        }
        
        // Ensure we have an array
        if (!Array.isArray(products)) {
          console.error('API response is not an array:', action.payload);
          state.items = [];
          return;
        }
        
        state.items = products;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCategory, setPriceRange, setSortBy, setSortOrder, setSearchTerm, clearFilters } = productSlice.actions;

export default productSlice.reducer;
