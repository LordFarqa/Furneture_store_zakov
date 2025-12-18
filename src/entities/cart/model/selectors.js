import { createSelector } from "reselect";

export const selectCartItems = (state) => state.cart.items;

export const selectTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((sum, it) => sum + Number(it.price) * (it.quantity || 1), 0)
);

export const selectTotalItems = createSelector([selectCartItems], (items) =>
  items.reduce((sum, it) => sum + (it.quantity || 1), 0)
);
