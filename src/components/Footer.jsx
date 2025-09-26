import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Footer() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <footer
      className={`text-center p-4 mt-10 transition-colors duration-500 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      &copy; {new Date().getFullYear()} Jahid Hasan Portfolio. All rights reserved.
    </footer>
  );
}

export default Footer;
