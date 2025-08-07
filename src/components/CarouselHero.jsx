import React, { useState } from "react";
import Slider from "react-slick";
import { projects } from "../data";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function NextArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Next"
      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 p-3 rounded-full text-white hover:bg-black/70 z-10"
    >
      ›
    </button>
  );
}

function PrevArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Previous"
      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 p-3 rounded-full text-white hover:bg-black/70 z-10"
    >
      ‹
    </button>
  );
}

export default function CarouselHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const visibleProjects = projects.slice(0, 5);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    pauseOnHover: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    beforeChange: (_, next) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
        },
      },
    ],
  };

  return (
    <section className="relative w-full h-[70vh] overflow-hidden">
      <Slider {...settings}>
        {visibleProjects.map((proj) => (
          <div key={proj.id} className="relative h-[70vh]">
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
      </Slider>

      {/* Dot-Line Progress Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {visibleProjects.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === currentSlide ? "w-8 bg-white" : "w-4 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
