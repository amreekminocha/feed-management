import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { ROUTES } from "./constants";
import { useGlobalState } from "./hooks";
import { Header } from "./components/header";
import { AuthModal } from "./components/auth-modal";

const Home = lazy(() => import("./pages/home"));
const SignIn = lazy(() => import("./pages/sign-in"));
const SignUp = lazy(() => import("./pages/sign-up"));

function App() {
  const { isSignInModalOpen, isSignedIn } = useGlobalState();

  return (
    <BrowserRouter>
      <div className="w-full h-full overflow-y-auto flex flex-col">
        <Header />
        <Routes>
          <Route
            path={ROUTES.HOME}
            element={
              <Suspense>
                <Home />
              </Suspense>
            }
          />
          {!isSignedIn && (
            <>
              <Route
                path={ROUTES.SIGN_UP}
                element={
                  <Suspense>
                    <SignUp />
                  </Suspense>
                }
              />
              <Route
                path={ROUTES.SIGN_IN}
                element={
                  <Suspense>
                    <SignIn />
                  </Suspense>
                }
              />
            </>
          )}
          <Route path="*" element={<Navigate to={ROUTES.HOME} />} />
        </Routes>
      </div>
      {isSignInModalOpen && <AuthModal />}
    </BrowserRouter>
  );
}

export default App;
