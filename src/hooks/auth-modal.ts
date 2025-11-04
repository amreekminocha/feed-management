import { useCallback, useEffect } from "react";
import { useGlobalState } from ".";

export const useAuthModal = () => {
  const { isSignedIn, isSignInModalOpen, openSignInModal } = useGlobalState();

  const handleClick = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      openSignInModal();
    },
    [openSignInModal]
  );

  useEffect(() => {
    if (!isSignedIn && !isSignInModalOpen) {
      window.addEventListener("click", handleClick);
      return () => {
        window.removeEventListener("click", handleClick);
      };
    }
  }, [isSignedIn, isSignInModalOpen, handleClick]);

  return { isAuthenticated: isSignedIn };
};
