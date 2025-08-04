import React, { useEffect, useState, useRef } from "react";
import { projects } from "../data";

const DELAY = 4500; // ms

export default function CarouselHeroNoDeps() {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);
  const length = Math.min(5, projects.length); // show up to first 5

  // auto-play
  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () => setIndex((prev) => (prev + 1) % length),
      DELAY
    );
    return () => {
      resetTimeout();
    };
  }, [index, length]);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const goTo = (i) => {
    setIndex(i % length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + length) % length);
  };
  const next = () => {
    setIndex((prev) => (prev + 1) % length);
  };

  return (
    <section className="relative w-full overflow-hidden h-[70vh]">
      {projects.slice(0, length).map((proj, i) => (
        <div
          key={proj.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={proj.image}
            alt={proj.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
            <div className="text-center text-white max-w-xl px-4">
              <div className="text-sm uppercase tracking-wider mb-2">
                {proj.type}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-2">
                {proj.title}
              </h2>
              <p className="text-base md:text-lg">{proj.description}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 p-3 rounded-full text-white hover:bg-black/70 transition"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 p-3 rounded-full text-white hover:bg-black/70 transition"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
        {Array.from({ length }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-3 h-3 rounded-full transition-all ${
              i === index ? "bg-white scale-125" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
