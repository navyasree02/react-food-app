import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {

    // Add food to cart
    addToCart: (state, action) => {
      const food = action.payload;

      const existingItem = state.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...food,
          quantity: 1
        });
      }
    },

    // Increase quantity
    incrementQuantity: (state, action) => {
      const item = state.find(
        (item) => item.id === action.payload.id
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease quantity and remove at zero
    decrementQuantity: (state, action) => {
      const item = state.find(
        (item) => item.id === action.payload.id
      );

      if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
          return state.filter(
            (product) => product.id !== action.payload.id
          );
        }
      }
    },

    // Remove individual food
    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.id !== action.payload.id
      );
    },

    // Clear entire cart
    clearCart: () => []
  }
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;