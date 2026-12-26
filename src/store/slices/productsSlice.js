import { createSlice } from "@reduxjs/toolkit";
import { SEED_PRODUCTS, SEED_REVIEWS } from "../../data/seedData";
import { loadState, saveState } from "../storage";

const PRODUCTS_KEY = "kova26_products";
const REVIEWS_KEY = "kova26_reviews";

const initialState = {
  items: loadState(PRODUCTS_KEY, SEED_PRODUCTS),
  reviewsByProduct: loadState(REVIEWS_KEY, SEED_REVIEWS),
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const payload = action.payload;
      const newProduct = {
        ...payload,
        id: payload.id || `kv-${Date.now().toString().slice(-5)}`,
        sku: payload.sku || `KV-AW26-${Math.floor(100 + Math.random() * 900)}`,
        rating: payload.rating || 4.8,
        numReviews: payload.numReviews || 0,
        isNewArrival: payload.isNewArrival ?? true,
      };
      state.items.unshift(newProduct);
      saveState(PRODUCTS_KEY, state.items);
    },
    updateProduct: (state, action) => {
      const idx = state.items.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...action.payload };
        saveState(PRODUCTS_KEY, state.items);
      }
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
      saveState(PRODUCTS_KEY, state.items);
    },
    addReview: (state, action) => {
      const { productId, review } = action.payload;
      const existing = state.reviewsByProduct[productId] || [];
      const newReview = {
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        verified: true,
        ...review,
      };
      const updated = [newReview, ...existing];
      state.reviewsByProduct[productId] = updated;
      saveState(REVIEWS_KEY, state.reviewsByProduct);

      // Recalculate product rating
      const product = state.items.find((p) => p.id === productId);
      if (product) {
        const avg =
          updated.reduce((acc, r) => acc + Number(r.rating), 0) / updated.length;
        product.rating = Number(avg.toFixed(1));
        product.numReviews = Math.max(product.numReviews + 1, updated.length);
        saveState(PRODUCTS_KEY, state.items);
      }
    },
    resetCatalog: (state) => {
      state.items = SEED_PRODUCTS;
      state.reviewsByProduct = SEED_REVIEWS;
      saveState(PRODUCTS_KEY, state.items);
      saveState(REVIEWS_KEY, state.reviewsByProduct);
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  addReview,
  resetCatalog,
} = productsSlice.actions;

export default productsSlice.reducer;
