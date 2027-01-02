/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const StatesAndFunctionsContext = createContext(null);

export function StatesAndFunctionsProvider({ children }) {
  // Mode states for home-screen
  const [mode, setMode] = useState("Light");
  // Search Item state
  const [searchItem, setSearchItem] = useState("");
  // filter Region states and functions
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSelectRegion = (region) => {
    setSelectedRegion(region);
    setIsFilterOpen(false);
  };

  // toggle mode function
  const toggleMode = () => {
    setMode((prev) => (prev === "Light" ? "Dark" : "Light"));
  };
  const value = {
    mode,
    setMode,
    toggleMode,
    searchItem,
    setSearchItem,
    selectedRegion,
    setSelectedRegion,
    isFilterOpen,
    setIsFilterOpen,
    handleSelectRegion,
  };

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
