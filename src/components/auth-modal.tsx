import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { SignInComponent } from "./sign-in-component";
import { SignUpComponent } from "./sign-up-component";
import { useGlobalState } from "../hooks";

const LoginView = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  const { closeSignInModal } = useGlobalState();

  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeSignInModal();
      }
    };

    document.addEventListener("keydown", handleEscKey);

    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [closeSignInModal]);

  const handleSignupClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsSignIn(false);
  };

  const handleSignInClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsSignIn(true);
  };

  const handleClose = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    closeSignInModal();
  };

  return (
    <div
      className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-black/[0.5]"
      onClick={handleClose}
    >
      <div className="w-[500px]" onClick={(e) => e.stopPropagation()}>
        {isSignIn ? (
          <SignInComponent handleSignupClick={handleSignupClick} />
        ) : (
          <SignUpComponent handleSignInClick={handleSignInClick} />
        )}
      </div>
    </div>
  );
};

export const AuthModal = () => {
  return createPortal(<LoginView />, document.body);
};
