import { RootState } from "@/store/store";

export const selectUser = (s: RootState) => s.auth.user;
export const selectIsLoggedIn = (s: RootState) => !!s.auth.user;

export const selectIsAdmin = (s: RootState) => s.auth.user?.role === "admin";
