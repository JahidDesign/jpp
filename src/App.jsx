// src/App.jsx
import React, { useContext, useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import Router from "./router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";

function AppWrapper() {
  const location = useLocation();
  const { theme } = useContext(ThemeContext);

  // Routes where Navbar/Footer should be hidden
  const hideNavFooter = ["/login", "/signup", "/404"];
  const shouldHide = hideNavFooter.includes(location.pathname);

  // Apply dark/light theme class to <body> or <html>
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <>
      {!shouldHide && <Navbar />}
      <Router />
      {!shouldHide && <BottomNav />}
      {!shouldHide && <Footer />}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppWrapper />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
