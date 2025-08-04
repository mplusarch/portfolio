// src/components/Team.jsx
import React from "react";
import { team } from "../data";

export default function Team() {
  return (
    <section id="team" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-6">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white p-6 rounded-lg shadow flex flex-col"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold">{member.name}</h3>
                <div className="text-sm text-gray-500 mb-2">{member.role}</div>
                <div className="text-sm">
                  {member.qualification} | {member.experience}
                </div>
                {member.description && (
                  <p className="mt-2 text-gray-700 text-sm">
                    {member.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
