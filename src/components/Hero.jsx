// src/components/Hero.jsx
import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-[url('/images/hero-bg.jpg')] bg-cover bg-center"
    >
      <div className="bg-black/50 p-8 rounded-lg text-white max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">
          Visionary & Achievable Architecture
        </h1>
        <p className="mb-6">
          Shaping and enhancing urban environments through holistic design and
          strategic action. We craft unique solutions rooted in context. :contentReference[oaicite:11]
        </p>
        <a
          href="#projects"
          className="inline-block bg-blue-600 px-6 py-3 rounded-md font-medium"
        >
          View Projects
        </a>
      </div>
    </section>
  );
}
