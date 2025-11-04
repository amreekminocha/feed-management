export interface User {
  id: number;
  email: string;
  password: string;
}

export type ToastType = "success" | "error";

export interface ToastData {
  id: number;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface GlobalContextType {
  isSignedIn: boolean;
  signIn: (email: string, password: string) => boolean;
  signUp: (email: string, password: string) => boolean;
  signOut: () => void;
  isSignInModalOpen: boolean;
  openSignInModal: () => void;
  closeSignInModal: () => void;
  currentUser: User | null;
  showToast: (message: string, type: ToastType, duration?: number) => void;
}

export interface Post {
  id: number;
  avatar: string;
  name: string;
  time: number;
  content: string;
  emoji: string;
}
