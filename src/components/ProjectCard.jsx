// src/components/ProjectCard.jsx
import React from "react";

export default function ProjectCard({ project }) {
  return (
    <div className="rounded-lg overflow-hidden shadow hover:shadow-xl transition">
      <div className="h-48 bg-gray-200">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="text-sm text-gray-500 mb-1">{project.type}</div>
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-sm text-gray-700">{project.description}</p>
      </div>
    </div>
  );
}
