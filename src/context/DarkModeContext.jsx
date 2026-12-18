import { createContext, useContext, useEffect } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

// 01. Create context
const DarkModeContext = createContext();

export function DarkModeContextProvider({ children }) {
  // State 🧠
  // const [isDarkMode, setIsDarkMode] = useLocalStorageState(false, "dark-mode");
  const [isDarkMode, setIsDarkMode] = useLocalStorageState(
    window.matchMedia("prefers-color-scheme: dark").matches, // Note: true or false
    "dark-mode",
  );

  //  Effect 🌀
  useEffect(
    function () {
      if (isDarkMode) {
        document.documentElement.classList.add("dark-mode");
        document.documentElement.classList.remove("light-mode");
      } else {
        document.documentElement.classList.add("light-mode");
        document.documentElement.classList.remove("dark-mode");
      }
    },
    [isDarkMode],
  );

  // Handlers 🖱️
  function handleToggle() {
    setIsDarkMode((prev) => !prev);
  }

  // 02. Provide context
  return (
    <DarkModeContext.Provider value={{ isDarkMode, handleToggle }}>
      {children}
    </DarkModeContext.Provider>
  );
}

// 03. Consume context (hook)
export function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (!context)
    throw new Error("Dark mode context is used outside it's provider 😢");
  return context;
}
