// File: src/components/BottomNav.jsx
import React, { useContext } from "react";
import { Home, User, Layers, Mail } from "lucide-react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

function BottomNav() {
  const { theme } = useContext(ThemeContext);

  const navItems = [
    { icon: Home, path: "/", label: "Home" },
    { icon: User, path: "/about", label: "About" },
    { icon: Layers, path: "/projects", label: "Projects" },
    { icon: Mail, path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div
        className={`w-full backdrop-blur-xl border-t transition-all duration-500
          ${theme === "dark"
            ? "bg-black/90 border-gray-800/50 shadow-2xl shadow-black/50"
            : "bg-white/95 border-gray-200/30 shadow-2xl shadow-gray-900/15"
          }`}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

        <div className="flex justify-between items-center w-full">
          {navItems.map((item, index) => {
            const IconComponent = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative flex flex-col items-center justify-center flex-1 py-6 cursor-pointer group transition-all duration-400 ease-out
                  ${isActive ? "transform -translate-y-1" : "hover:transform hover:-translate-y-0.5"}`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Active background */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-50/80 via-blue-50/40 to-transparent transition-all duration-400" />
                    )}

                    {/* Hover effect */}
                    {!isActive && (
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-50/0 via-gray-50/0 to-transparent hover:from-gray-50/60 hover:via-gray-50/20 transition-all duration-300" />
                    )}

                    {/* Icon container */}
                    <div
                      className={`relative mb-2 p-3 rounded-full transition-all duration-400
                        ${isActive
                          ? "text-blue-600 bg-white shadow-xl shadow-blue-500/20 scale-115 border border-blue-100"
                          : theme === "dark"
                            ? "text-gray-400 group-hover:text-gray-200 group-hover:bg-gray-800/80 group-hover:scale-110 group-hover:shadow-lg"
                            : "text-gray-500 group-hover:text-gray-700 group-hover:bg-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-gray-300/30"
                        }`}
                    >
                      <IconComponent size={24} strokeWidth={isActive ? 2.5 : 2} className="transition-all duration-300" />

                      {/* Glow effect */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl scale-150 transition-all duration-400" />
                      )}
                    </div>

                    {/* Label */}
                    <span
                      className={`text-xs font-bold tracking-wider uppercase transition-all duration-400
                        ${isActive
                          ? "text-blue-700 opacity-100 transform translate-y-0 scale-105"
                          : theme === "dark"
                            ? "text-gray-500 opacity-70 group-hover:text-gray-300 group-hover:opacity-100 group-hover:scale-105"
                            : "text-gray-500 opacity-75 group-hover:text-gray-700 group-hover:opacity-100 group-hover:scale-105"
                        }`}
                    >
                      {item.label}
                    </span>

                    {/* Top indicator */}
                    {isActive && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-b-full transition-all duration-400" />
                    )}

                    {/* Floating dot */}
                    {isActive && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-lg shadow-blue-500/50" />
                    )}

                    {/* Side separators */}
                    {index < navItems.length - 1 && !isActive && (
                      <div className={`absolute right-0 top-1/2 transform -translate-y-1/2 w-px h-8 transition-opacity duration-300
                        ${theme === "dark" ? "bg-gray-700/50" : "bg-gray-200/60"}`} 
                      />
                    )}

                    {/* Ripple effect */}
                    <div className="absolute inset-0 rounded-full overflow-hidden">
                      <div className="absolute inset-0 bg-blue-500/10 scale-0 rounded-full group-active:scale-100 group-active:opacity-0 transition-all duration-300" />
                    </div>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Safe area */}
        <div className={`h-safe-area-inset-bottom bg-gradient-to-t transition-colors duration-500
          ${theme === "dark" ? "from-black/95 to-transparent" : "from-white/95 to-transparent"}`} 
        />
      </div>
    </nav>
  );
}

export default BottomNav;
