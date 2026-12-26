import { createSlice } from "@reduxjs/toolkit";
import { loadState, saveState } from "../storage";

const CART_KEY = "kova26_cart";
const PROMO_KEY = "kova26_promo";

const initialState = {
  items: loadState(CART_KEY, []),
  appliedPromo: loadState(PROMO_KEY, null),
  isDrawerOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find(
        (i) =>
          i.productId === item.productId &&
          i.size === item.size &&
          i.color === item.color
      );
      if (existing) {
        existing.quantity += item.quantity || 1;
      } else {
        state.items.push({
          ...item,
          quantity: item.quantity || 1,
        });
      }
      saveState(CART_KEY, state.items);
    },
    updateCartQuantity: (state, action) => {
      const { productId, size, color, quantity } = action.payload;
      const existing = state.items.find(
        (i) => i.productId === productId && i.size === size && i.color === color
      );
      if (existing) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (i) =>
              !(
                i.productId === productId &&
                i.size === size &&
                i.color === color
              )
          );
        } else {
          existing.quantity = quantity;
        }
        saveState(CART_KEY, state.items);
      }
    },
    removeFromCart: (state, action) => {
      const { productId, size, color } = action.payload;
      state.items = state.items.filter(
        (i) =>
          !(i.productId === productId && i.size === size && i.color === color)
      );
      saveState(CART_KEY, state.items);
    },
    clearCart: (state) => {
      state.items = [];
      state.appliedPromo = null;
      saveState(CART_KEY, []);
      saveState(PROMO_KEY, null);
    },
    applyPromo: (state, action) => {
      state.appliedPromo = action.payload;
      saveState(PROMO_KEY, state.appliedPromo);
    },
    removePromo: (state) => {
      state.appliedPromo = null;
      saveState(PROMO_KEY, null);
    },
    openCart: (state) => {
      state.isDrawerOpen = true;
    },
    closeCart: (state) => {
      state.isDrawerOpen = false;
    },
    toggleCart: (state) => {
      state.isDrawerOpen = !state.isDrawerOpen;
    },
  },
});

export const {
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  applyPromo,
  removePromo,
  openCart,
  closeCart,
  toggleCart,
} = cartSlice.actions;

export default cartSlice.reducer;
