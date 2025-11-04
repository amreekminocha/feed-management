import { useEffect, type FC } from "react";
import { useNavigate } from "react-router-dom";
import { SignUpComponent } from "../../components/sign-up-component";
import { ROUTES } from "../../constants";

const SignIn: FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Sign Up | Feed App";
    return () => {
      document.title = "Feed App";
    };
  }, []);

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
