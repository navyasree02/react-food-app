 
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.find(
        (food) => food.id === item.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...item, quantity: 1 });
      }
    },

    removeFromCart: (state, action) =>
      state.filter((item) => item.id !== action.payload.id),

    incrementQuantity: (state, action) => {
      const item = state.find(
        (food) => food.id === action.payload.id
      );
      if (item) item.quantity += 1;
    },

    decrementQuantity: (state, action) => {
      const item = state.find(
        (food) => food.id === action.payload.id
      );

      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          return state.filter(
            (food) => food.id !== action.payload.id
          );
        }
      }
    },

    clearCart: () => []
  }
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
