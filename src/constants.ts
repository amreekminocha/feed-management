export const ROUTES = {
  HOME: "/",
  SIGN_IN: "/signin",
  SIGN_UP: "/signup",
} as const;

export const MINIMUM_PASSWORD_LENGTH = 6;

export const POSTS_STORAGE_KEY = "posts";

export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
} as const;
