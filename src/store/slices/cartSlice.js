import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
  try {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

const initialState = {
  items: loadCartFromStorage(),
  loading: false,
  error: null,
};

export const checkout = createAsyncThunk(
  "cart/checkout",
  async (_, { getState }) => {
    const items = getState().cart.items;
    await new Promise((r) => setTimeout(r, 500));
    return items;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const { id, title, price, image } = action.payload;
      
      const existingItemIndex = state.items.findIndex(item => item.id === id);
      if (existingItemIndex >= 0) {
 
        state.items[existingItemIndex].quantity += 1;
      } else {

        state.items.push({
          id,
          title,
          price: Number(price),
          image,
          quantity: 1
        });
      }
      
      saveCartToStorage(state.items);
    },
    
    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter(item => item.id !== id);
      saveCartToStorage(state.items);
    },
    
    incrementQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity += 1;
        saveCartToStorage(state.items);
      }
    },
    
    decrementQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {

          state.items = state.items.filter(item => item.id !== id);
        }
        saveCartToStorage(state.items);
      }
    },
    
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        if (quantity > 0) {
          item.quantity = quantity;
        } else {
          state.items = state.items.filter(item => item.id !== id);
        }
        saveCartToStorage(state.items);
      }
    },
    
    clearCart(state) {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkout.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(checkout.fulfilled, (s) => {
        s.loading = false;
        s.items = [];
        saveCartToStorage([]);
      })
      .addCase(checkout.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || a.error?.message;
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;