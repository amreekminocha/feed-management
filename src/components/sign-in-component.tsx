import type { FC } from "react";
import { useState } from "react";
import { MdLogin } from "react-icons/md";
import CardWrapper from "./card-wrapper";
import ExternalCardWrapper from "./external-card-wrapper";
import { useGlobalState } from "../hooks";

interface SignInComponentProps {
  handleSignupClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const SignInComponent: FC<SignInComponentProps> = ({
  handleSignupClick,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signIn } = useGlobalState();

  const handleSigninClick = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email?.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }

    const success = signIn(email, password);
    if (!success) {
      setError("Invalid email or password");
    }
  };

  return (
    <ExternalCardWrapper className="w-full p-2">
      <CardWrapper>
        <div className="bg-white rounded-2xl flex flex-col">
          <div className="w-13 h-13 bg-[#F8F8F8] rounded-full flex items-center justify-center mx-auto mt-7">
            <MdLogin className="w-6 h-6" />
          </div>

          <h1 className="text-xl font-bold text-center mt-5">
            Sign in to continue
          </h1>
          <p className="text-center text-gray-500 mt-1 text-sm">
            Sign in to access all the features on this app
          </p>
          <form className="mt-16 px-12 mb-14" onSubmit={handleSigninClick}>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-semibold">
                Email or username
              </label>
              <input
                type="text"
                id="email"
                placeholder="Enter your email or username"
                className="p-3 bg-[#F4F4F4] rounded-lg text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label htmlFor="password" className="text-sm font-semibold">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                className="p-3 bg-[#F4F4F4] rounded-lg text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full bg-[#5057EA] hover:bg-[#4349D4] cursor-pointer text-white py-2 rounded-xl h-12"
            >
              Sign In
            </button>
          </form>
        </div>
      </CardWrapper>
      <p className="text-center text-sm mt-4 text-gray-600 font-medium mb-2">
        Do not have and account?&nbsp;
        <button
          className="text-[#5057EA] font-semibold hover:underline cursor-pointer"
          onClick={handleSignupClick}
        >
          Sign Up
        </button>
      </p>
    </ExternalCardWrapper>
  );
};
