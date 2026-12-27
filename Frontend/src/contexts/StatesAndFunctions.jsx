import { createContext, useContext, useState } from "react";

const StatesAndFunctionsContext = createContext(null);

export function StatesAndFunctionsProvider({ children }) {
  const [mode, setMode] = useState("lightMode");
  const value = { mode, setMode };
  return (
    <StatesAndFunctionsContext.Provider value={value}>
      {children}
    </StatesAndFunctionsContext.Provider>
  );
}

export function useStatesAndFunctions() {
  const ctx = useContext(StatesAndFunctionsContext);
  if (!ctx) {
    throw new Error(
      "useStatesAndFunctions must be used inside StatesAndFunctionsProvider",
    );
  }
  return ctx;
}
