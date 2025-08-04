// src/components/Projects.jsx
import React, { useState } from "react";
import { projects } from "../data";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const types = ["All", ...new Set(projects.map((p) => p.type))];
  const filtered = projects.filter(
    (p) => filter === "All" || p.type === filter
  );

  return (
    <section id="projects" className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-6">Projects</h2>

        <div className="flex gap-4 mb-8 flex-wrap">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-full border ${
                filter === t
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
