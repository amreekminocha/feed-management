import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import { SignUpComponent } from "../../components/sign-up-component";
import { ROUTES } from "../../constants";

const SignIn: FC = () => {
  const navigate = useNavigate();

  const handleSignInClick = () => {
    navigate(ROUTES.SIGN_IN);
  };

  return (
    <div className="w-full h-full flex mt-20 justify-center">
      <div className="w-[500px]">
        <SignUpComponent handleSignInClick={handleSignInClick} />
      </div>
    </div>
  );
};

export default SignIn;
