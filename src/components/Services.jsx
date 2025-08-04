// src/components/Services.jsx
import React from "react";
import { services } from "../data";

export default function Services() {
  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-6">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-bold mb-2">{s}</h3>
              <p className="text-sm text-gray-600">
                {/** Brief placeholder; could be expanded per service */}
                Expert delivery in {s.toLowerCase()} ensuring quality and
                sustainability. :contentReference[oaicite:12]
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
