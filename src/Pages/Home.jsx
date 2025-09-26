// File: src/pages/Home.jsx
import React, { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { ThemeContext } from "../context/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <>
      {/* SEO Optimization */}
      <Helmet>
        <title>Jahid Hasan Portfolio - Home</title>
        <meta
          name="description"
          content="Welcome to Jahid Hasan's Full-Stack Developer Portfolio. Explore projects, skills, and experience in modern web development."
        />
      </Helmet>

      {/* Main Hero Section */}
      <section
        className={`relative text-center py-32 min-h-screen flex flex-col justify-center items-center transition-colors duration-500 ${
          isDark ? "bg-black text-white" : "bg-white text-black"
        }`}
      >
        <div className="relative z-10 px-5 md:px-10">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
            Hi, I'm <span className="text-blue-500">Jahid Hasan</span>
          </h1>
          <p className="mt-4 text-2xl md:text-3xl font-medium">
            Full-Stack Developer
          </p>
          <p
            className={`mt-6 max-w-2xl mx-auto text-lg leading-relaxed ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            I build modern, scalable, and responsive web applications using the
            latest technologies. Passionate about React, Node.js, and crafting
            clean UI/UX experiences.
          </p>

          {/* Call to Action */}
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-md transition"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className={`px-6 py-3 rounded-xl font-semibold shadow-md transition ${
                isDark
                  ? "bg-gray-800 hover:bg-gray-700 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-black"
              }`}
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
