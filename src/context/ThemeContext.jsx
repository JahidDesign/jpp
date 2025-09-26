import React, { createContext, useState, useEffect, useContext } from "react";

// Create ThemeContext
export const ThemeContext = createContext();

// Provider component
export const ThemeProvider = ({ children, user }) => {
  const getInitialTheme = () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved;
      if (user?.theme) return user.theme;
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);
  const [userToggled, setUserToggled] = useState(false);

  useEffect(() => {
    if (user?.theme && !userToggled) setTheme(user.theme);
  }, [user, userToggled]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");

    if (userToggled) localStorage.setItem("theme", theme);
  }, [theme, userToggled]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    setUserToggled(true);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="w-full min-h-screen m-0 p-0">{children}</div>
    </ThemeContext.Provider>
  );
};

// Custom hook to access theme
export const useTheme = () => useContext(ThemeContext);
