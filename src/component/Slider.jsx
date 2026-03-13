import React, { useEffect, useState } from "react";

const Slider = ({ slides = [] }) => {

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {

    if (slides.length === 0 || paused) return;

    const interval = setInterval(() => {

      setCurrent((prev) => (prev + 1) % slides.length);

    }, 4000);

    return () => clearInterval(interval);

  }, [slides.length, paused]);

  useEffect(() => {
    setCurrent(0);
  }, [slides.length]);

  if (slides.length === 0) {

    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        No banners available
      </div>
    );

  }

  return (

    <div
      className="w-full h-full relative bg-black overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >

      {/* Logo */}
      <div className="absolute top-4 left-6 z-10 bg-black/40 px-4 py-2 rounded">
        <h1 className="text-3xl font-bold text-white">
          BORNO
        </h1>
      </div>

      {/* Slide */}
      <img
        src={slides[current]}
        alt={`slide-${current}`}
        loading="lazy"
        className="w-full h-full object-cover transition-all duration-700"
      />

      {/* Dots */}
      <div className="absolute bottom-5 w-full flex justify-center gap-2">

        {slides.map((_, index) => (

          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 cursor-pointer rounded-full transition transform hover:scale-125 ${
              current === index
                ? "bg-white scale-110"
                : "bg-gray-500"
            }`}
          />

        ))}

      </div>

    </div>

  );

};

export default Slider;