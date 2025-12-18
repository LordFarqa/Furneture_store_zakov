import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const purchasedSlice = createSlice({
  name: "purchased",
  initialState,
  reducers: {
    clearPurchases(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase("cart/checkout/fulfilled", (state, action) => {
      if (action.payload && action.payload.length) {
        state.items.push({
          date: new Date().toISOString(),
          items: action.payload,
        });
      }
    });
  },
});

export const { clearPurchases } = purchasedSlice.actions;
export default purchasedSlice.reducer;
