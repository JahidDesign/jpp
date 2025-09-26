import React from "react";
import { Helmet } from "react-helmet-async";

function About() {
  return (
    <>
      <Helmet>
        <title>About - Jahid Hasan Portfolio</title>
        <meta
          name="description"
          content="Learn more about Jahid Hasan, a Full-Stack Developer."
        />
      </Helmet>

      <section className="py-20 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">About Me</h1>
        <p>I build responsive web applications using React, Node.js, and Firebase.</p>
      </section>
    </>
  );
}

export default About;
