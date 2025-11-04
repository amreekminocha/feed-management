import { createContext } from "react";
import type { GlobalContextType } from "../types";

export const GlobalContext = createContext<GlobalContextType>({
  isSignedIn: false,
  signIn: () => false,
  signUp: () => false,
  signOut: () => {},
  isSignInModalOpen: false,
  openSignInModal: () => {},
  closeSignInModal: () => {},
  currentUser: null,
  showToast: () => {},
});
