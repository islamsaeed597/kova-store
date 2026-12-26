import { createSlice } from "@reduxjs/toolkit";
import { SEED_ORDERS } from "../../data/seedData";
import { loadState, saveState } from "../storage";

const ORDERS_KEY = "kova26_orders";

const initialState = {
  items: loadState(ORDERS_KEY, SEED_ORDERS),
  lastOrderId: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    createOrder: (state, action) => {
      const order = {
        ...action.payload,
        id:
          action.payload.id ||
          `KV-26${Math.floor(1100 + Math.random() * 8800)}`,
        createdAt: new Date().toISOString(),
        status: "Processing",
        isPaid: true,
      };
      state.items.unshift(order);
      state.lastOrderId = order.id;
      saveState(ORDERS_KEY, state.items);
    },
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.items.find((o) => o.id === id);
      if (order) {
        order.status = status;
        saveState(ORDERS_KEY, state.items);
      }
    },
    deleteOrder: (state, action) => {
      state.items = state.items.filter((o) => o.id !== action.payload);
      saveState(ORDERS_KEY, state.items);
    },
  },
});

export const { createOrder, updateOrderStatus, deleteOrder } =
  ordersSlice.actions;

export default ordersSlice.reducer;
