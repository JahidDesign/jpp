import React from "react";
import { Helmet } from "react-helmet-async";

function Projects() {
  return (
    <>
      <Helmet>
        <title>Projects - Jahid Hasan Portfolio</title>
        <meta name="description" content="View Jahid Hasan's projects and portfolio." />
      </Helmet>

      <section className="py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">My Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Add ProjectCard components here */}
        </div>
      </section>
    </>
  );
}

export default Projects;
