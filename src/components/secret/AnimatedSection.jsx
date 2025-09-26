import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { TypeAnimation } from "react-type-animation";

const AnimatedSection = ({ children, className = "" }) => {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <section
      className={`relative w-full py-20 overflow-hidden ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
          : "bg-gradient-to-br from-blue-50 via-white to-indigo-100"
      } ${className}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Glowing circles */}
        <div
          className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 ${
            isDark ? "bg-green-500 blur-3xl" : "bg-blue-200 blur-2xl"
          } animate-pulse`}
        ></div>
        <div
          className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 ${
            isDark ? "bg-cyan-500 blur-3xl" : "bg-purple-200 blur-2xl"
          } animate-pulse`}
        ></div>

        {/* Floating Dev Icons */}
        <div className="absolute top-20 left-10 opacity-40">
          <svg
            className={`w-8 h-8 ${
              isDark ? "text-green-400" : "text-blue-500"
            } animate-bounce`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 18l6-6-6-6M8 6l-6 6 6 6"
            />
          </svg>
        </div>
        <div className="absolute top-40 right-20 opacity-40">
          <svg
            className={`w-10 h-10 ${
              isDark ? "text-cyan-400" : "text-purple-500"
            } animate-spin`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v18m9-9H3"
            />
          </svg>
        </div>
      </div>

      {/* Section Content */}
      <div className="relative px-5 md:px-10 text-center">
        {/* Developer Title */}
        <h1
          className={`mb-4 text-3xl md:text-5xl font-extrabold tracking-wide ${
            isDark
              ? "text-green-400 drop-shadow-lg"
              : "text-indigo-700 drop-shadow-md"
          }`}
        >
          👨‍💻 JahidTheCoder
        </h1>

        {/* Typewriter Subtitle */}
        <TypeAnimation
          sequence={[
            "Full Stack Web Developer",
            2000,
            "React | Next.js | Tailwind",
            2000,
            "Node.js | Express | MongoDB",
            2000,
            "Firebase | Authentication",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className={`block text-lg md:text-2xl font-medium ${
            isDark ? "text-cyan-300" : "text-indigo-600"
          }`}
        />

        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
};

export default AnimatedSection;
