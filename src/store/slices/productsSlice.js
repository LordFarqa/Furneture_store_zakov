import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import { getProducts, getProductById } from "../../utils/productsApi";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      const data = await getProducts();
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err?.message || "Ошибка получения товаров");
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id, thunkAPI) => {
    try {
      const data = await getProductById(id);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err?.message || "Ошибка получения товара");
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  sortBy: "default",
  filter: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSort(state, action) {
      state.sortBy = action.payload;
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
    clearFilter(state) {
      state.filter = null;
    },
    addProduct(state, action) {
      state.items.push(action.payload);
    },
    updateProduct(state, action) {
      const idx = state.items.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload };
    },
    clearProducts(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload || [];
      })
      .addCase(fetchProducts.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || a.error?.message;
      })
      .addCase(fetchProductById.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchProductById.fulfilled, (s, a) => {
        s.loading = false;
        const idx = s.items.findIndex((p) => p.id === a.payload.id);
        if (idx === -1) s.items.push(a.payload);
        else s.items[idx] = a.payload;
      })
      .addCase(fetchProductById.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || a.error?.message;
      });
  },
});

export const {
  setSort,
  setFilter,
  clearFilter,
  addProduct,
  updateProduct,
  clearProducts,
} = productsSlice.actions;

export default productsSlice.reducer;


export const selectProductsState = (state) => state.products;

export const selectProducts = (state) => state.products.items;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;
export const selectSortBy = (state) => state.products.sortBy;

export const selectSortedProducts = createSelector(
  [selectProducts, selectSortBy],
  (items, sortBy) => {
    const list = Array.isArray(items) ? [...items] : [];
    switch (sortBy) {
      case "price_asc":
        return list.sort((a, b) => Number(a.price) - Number(b.price));
      case "price_desc":
        return list.sort((a, b) => Number(b.price) - Number(a.price));
      case "title_asc":
        return list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
      case "title_desc":
        return list.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
      default:
        return list;
    }
  }
);
