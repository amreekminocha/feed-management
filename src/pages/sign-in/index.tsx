import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import { SignInComponent } from "../../components/sign-in-component";
import { ROUTES } from "../../constants";

const SignIn: FC = () => {
  const navigate = useNavigate();

  const handleSignupClick = () => {
    navigate(ROUTES.SIGN_UP);
  };
  return (
    <div className="w-full h-full flex mt-20 justify-center">
      <div className="w-[500px]">
        <SignInComponent handleSignupClick={handleSignupClick} />
      </div>
    </div>
  );
};

export default SignIn;
