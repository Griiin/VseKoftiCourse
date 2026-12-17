import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://raw.githubusercontent.com/Griiin/VseKoftiCatalogue/refs/heads/master/products.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    
    search: '',
    category: 'all',
    priceMin: null,
    priceMax: null,
    sortBy: 'default',

    currentPage: 1,
    perPage: 12,
  },
  reducers: {
    setPage: (state, action) => { state.currentPage = action.payload; },
    setPerPage: (state, action) => { 
      state.perPage = action.payload;
      state.currentPage = 1;
    },
    setSearch: (state, action) => { 
      state.search = action.payload; 
      state.currentPage = 1; 
    },
    setCategory: (state, action) => { 
      state.category = action.payload; 
      state.currentPage = 1; 
    },
    setPriceRange: (state, action) => {
      state.priceMin = action.payload.min;
      state.priceMax = action.payload.max;
      state.currentPage = 1;
    },
    setSortBy: (state, action) => { state.sortBy = action.payload; },
    resetFilters: (state) => {
      state.search = '';
      state.category = 'all';
      state.priceMin = null;
      state.priceMax = null;
      state.sortBy = 'default';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Ошибка';
      });
  },
});

export const {
  setSearch, setCategory, setPriceRange, setSortBy, resetFilters, setPage, setPerPage
} = productsSlice.actions;

export default productsSlice.reducer;