import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../entities/product/model/productsSlice";
import cartReducer from "../entities/cart/model/cartSlice";
import favoritesReducer from "../entities/favorites/model/favoritesSlice";
import purchasedReducer from "../entities/purchased/model/purchasedSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
    purchased: purchasedReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});
