import { createSlice } from "@reduxjs/toolkit";
import { loadState, saveState } from "../storage";

const WISHLIST_KEY = "kova26_wishlist";

const initialState = {
  ids: loadState(WISHLIST_KEY, ["kv-001", "kv-004"]),
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((item) => item !== id);
      } else {
        state.ids.unshift(id);
      }
      saveState(WISHLIST_KEY, state.ids);
    },
    clearWishlist: (state) => {
      state.ids = [];
      saveState(WISHLIST_KEY, []);
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
