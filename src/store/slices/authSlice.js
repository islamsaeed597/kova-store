import { createSlice } from "@reduxjs/toolkit";
import { SEED_USERS } from "../../data/seedData";
import { loadState, saveState } from "../storage";

const USERS_KEY = "kova26_users";
const CURRENT_USER_KEY = "kova26_current_user";

const initialState = {
  users: loadState(USERS_KEY, SEED_USERS),
  currentUser: loadState(CURRENT_USER_KEY, SEED_USERS[1]), // Default signed in as Alex Rivera for instant portfolio exploration
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.currentUser = action.payload;
      saveState(CURRENT_USER_KEY, state.currentUser);
    },
    logout: (state) => {
      state.currentUser = null;
      saveState(CURRENT_USER_KEY, null);
    },
    registerUser: (state, action) => {
      const { name, email, role = "customer" } = action.payload;
      const newUser = {
        id: `usr-${Date.now().toString().slice(-6)}`,
        name,
        email,
        role,
        joinedAt: new Date().toISOString().slice(0, 10),
        ordersCount: 0,
        totalSpent: 0,
      };
      state.users.unshift(newUser);
      state.currentUser = newUser;
      saveState(USERS_KEY, state.users);
      saveState(CURRENT_USER_KEY, state.currentUser);
    },
    addAdminUser: (state, action) => {
      const { name, email, role = "customer" } = action.payload;
      const newUser = {
        id: `usr-${Date.now().toString().slice(-6)}`,
        name,
        email,
        role,
        joinedAt: new Date().toISOString().slice(0, 10),
        ordersCount: 0,
        totalSpent: 0,
      };
      state.users.unshift(newUser);
      saveState(USERS_KEY, state.users);
    },
    updateUserRole: (state, action) => {
      const { id, role } = action.payload;
      const target = state.users.find((u) => u.id === id);
      if (target) {
        target.role = role;
        saveState(USERS_KEY, state.users);
        if (state.currentUser?.id === id) {
          state.currentUser.role = role;
          saveState(CURRENT_USER_KEY, state.currentUser);
        }
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
      saveState(USERS_KEY, state.users);
    },
    updateProfile: (state, action) => {
      if (!state.currentUser) return;
      state.currentUser = { ...state.currentUser, ...action.payload };
      saveState(CURRENT_USER_KEY, state.currentUser);
      const idx = state.users.findIndex((u) => u.id === state.currentUser.id);
      if (idx !== -1) {
        state.users[idx] = { ...state.users[idx], ...action.payload };
        saveState(USERS_KEY, state.users);
      }
    },
  },
});

export const {
  loginSuccess,
  logout,
  registerUser,
  addAdminUser,
  updateUserRole,
  deleteUser,
  updateProfile,
} = authSlice.actions;

export default authSlice.reducer;
