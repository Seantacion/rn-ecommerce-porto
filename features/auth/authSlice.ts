import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Role = "user" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type AuthState = {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
};

const initialState: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    registerDummy: (
      state,
      action: PayloadAction<{ name: string; email: string; password: string }>,
    ) => {
      // dummy register -> langsung login
      state.user = {
        id: `u-${Date.now()}`,
        name: action.payload.name,
        email: action.payload.email,
        role: action.payload.email.toLowerCase().includes("admin")
          ? "admin"
          : "user",
      };
      state.token = "dummy-token";
      state.isLoggedIn = true;
    },

    loginDummy: (
      state,
      action: PayloadAction<{ email: string; password: string }>,
    ) => {
      state.user = {
        id: "u-1",
        name: "User Demo",
        email: action.payload.email,
        role: action.payload.email.toLowerCase().includes("admin")
          ? "admin"
          : "user",
      };
      state.token = "dummy-token";
      state.isLoggedIn = true;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
    },

    updateProfile: (
      state,
      action: PayloadAction<{ name?: string; email?: string }>,
    ) => {
      if (!state.user) return;
      if (action.payload.name !== undefined)
        state.user.name = action.payload.name;
      if (action.payload.email !== undefined)
        state.user.email = action.payload.email;
      // Optional: kalau email berubah, role ikut berubah (biar demo gampang)
      state.user.role = state.user.email.toLowerCase().includes("admin")
        ? "admin"
        : "user";
    },
  },
});

export const { registerDummy, loginDummy, logout, updateProfile } =
  authSlice.actions;
export default authSlice.reducer;
