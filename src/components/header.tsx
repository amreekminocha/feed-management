import { type FC } from "react";
import { MdLogin } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../constants";
import { useGlobalState } from "../hooks";

export const Header: FC = () => {
  const { pathname } = useLocation();

  const { openSignInModal, isSignedIn, signOut } = useGlobalState();

  const isLoginPage = [ROUTES.SIGN_IN, ROUTES.SIGN_UP].includes(pathname);

  const handleLoginClick = () => {
    openSignInModal();
  };

  const handleLogoutClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    signOut();
  };

  const renderLoginButton = () => {
    if (isSignedIn) {
      return (
        <button
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleLogoutClick}
        >
          <span className="font-medium">Logout</span>
        </button>
      );
    }

    if (isLoginPage) {
      return (
        <Link to={ROUTES.HOME} className="font-medium">
          Back to Home
        </Link>
      );
    }

    return (
      <button
        className="flex items-center gap-2 cursor-pointer"
        onClick={handleLoginClick}
      >
        <span className="font-medium">Login</span>
        <MdLogin className="w-5 h-5" />
      </button>
    );
  };

  return (
    <>
      <header className="w-full px-8 py-7 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-8 border-[6px] border-black rounded-[1rem] flex items-center justify-end pr-1">
            <div className="w-3 h-2 bg-black rounded-[1rem]"></div>
          </div>
          <span className="text-xl font-bold">foo-rum</span>
        </div>

        {renderLoginButton()}
      </header>
    </>
  );
};
