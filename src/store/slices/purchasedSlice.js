import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], 
};

const purchasedSlice = createSlice({
  name: "purchased",
  initialState,
  reducers: {
    addPurchase(state, action) {
      state.items.push(action.payload);
    },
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

export const { addPurchase, clearPurchases } = purchasedSlice.actions;
export default purchasedSlice.reducer;
