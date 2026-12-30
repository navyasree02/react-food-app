 import { createSlice } from "@reduxjs/toolkit";
import { coupons } from "./cupon";

const cuponSlice = createSlice({
  name: "cuponDetails",
  initialState: {
    code: "",
    discount: 0,
    applied: false,
    message: "",
  },
  reducers: {
    applyCupon: (state, action) => {
      const enteredCode = String(action.payload || "")
        .trim()
        .toUpperCase();

      if (Object.prototype.hasOwnProperty.call(coupons, enteredCode)) {
        state.code = enteredCode;
        state.discount = coupons[enteredCode];
        state.applied = true;
        state.message = `${enteredCode} applied successfully!`;
      } else {
        state.code = "";
        state.discount = 0;
        state.applied = false;
        state.message = "Invalid coupon code!";
      }
    },

    resetCoupon: (state) => {
      state.code = "";
      state.discount = 0;
      state.applied = false;
      state.message = "";
    },
  },
});

export const { applyCupon, resetCoupon } = cuponSlice.actions;
export default cuponSlice.reducer;