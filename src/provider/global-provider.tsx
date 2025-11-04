import { useCallback, useState, type ReactNode, useEffect } from "react";
import { GlobalContext } from "../context";
import type { User, ToastData, ToastType } from "../types";
import { useAuthService } from "../hooks/auth";
import { ToastContainer } from "../components/toast";
import { TOAST_TYPES } from "../constants";

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [isSignInModalOpen, setIsSignInModalOpen] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const {
    initializeUsers,
    getUserFromSession,
    clearSession,
    signInUser,
    signUpUser,
  } = useAuthService();

  useEffect(() => {
    initializeUsers();

    const sessionUser = getUserFromSession();
    if (sessionUser) {
      setCurrentUser(sessionUser);
    }
  }, [initializeUsers, getUserFromSession]);

  const openSignInModal = useCallback(() => {
    setIsSignInModalOpen(true);
  }, []);

  const closeSignInModal = useCallback(() => {
    setIsSignInModalOpen(false);
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType, duration?: number) => {
      const id = Date.now();
      const newToast: ToastData = {
        id,
        message,
        type,
        duration,
      };
      setToasts((prev) => [...prev, newToast]);
    },
    []
  );

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const signIn = useCallback(
    (email: string, password: string): boolean => {
      const user = signInUser(email, password);

      if (user) {
        setCurrentUser(user);
        closeSignInModal();
        showToast("Successfully signed in!", TOAST_TYPES.SUCCESS);
        return true;
      }

      return false;
    },
    [signInUser, closeSignInModal, showToast]
  );

  const signUp = useCallback(
    (email: string, password: string): boolean => {
      const newUser = signUpUser(email, password);

      if (!newUser) {
        return false;
      }

      setCurrentUser(newUser);
      closeSignInModal();
      showToast("Account created successfully!", TOAST_TYPES.SUCCESS);
      return true;
    },
    [signUpUser, closeSignInModal, showToast]
  );

  const signOut = useCallback(() => {
    setCurrentUser(null);
    clearSession();
    showToast("Successfully signed out", TOAST_TYPES.SUCCESS);
  }, [clearSession, showToast]);

  return (
    <GlobalContext.Provider
      value={{
        isSignedIn: !!currentUser,
        signIn,
        signUp,
        signOut,
        isSignInModalOpen,
        openSignInModal,
        closeSignInModal,
        currentUser,
        showToast,
      }}
    >
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </GlobalContext.Provider>
  );
};
