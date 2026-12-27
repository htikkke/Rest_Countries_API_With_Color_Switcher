import { createContext, useState } from "react";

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
