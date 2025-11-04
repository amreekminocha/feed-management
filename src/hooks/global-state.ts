import { useContext } from "react";
import type { GlobalContextType } from "../types";
import { GlobalContext } from "../context";

export const useGlobalState = (): GlobalContextType => {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error("useGlobalState must be used within an GlobalProvider");
  }
  return context;
};
