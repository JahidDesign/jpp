import React from "react";
import { Helmet } from "react-helmet-async";

function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact - Jahid Hasan Portfolio</title>
        <meta name="description" content="Contact Jahid Hasan for projects or collaboration." />
      </Helmet>

      <section className="py-20 max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
        <p>Email: <a href="mailto:jahidhasan.en@gmail.com" className="text-blue-500">jahidhasan.en@gmail.com</a></p>
      </section>
    </>
  );
}

export default Contact;
