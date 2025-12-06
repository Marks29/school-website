// src/components/HeroSection.tsx
import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl font-bold text-gray-800">Our Services</h1>
        </div>
        <div className="md:w-1/2 flex justify-center relative">
          <img
            src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-image.png"
            alt="Student"
            className="z-10"
          />
          <img
            src="https://tailwindcss-school-website.vercel.app/assets/images/banner-left-dec.png"
            alt=""
            className="absolute left-0 top-0 opacity-30"
          />
          <img
            src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-dec.png"
            alt=""
            className="absolute right-0 bottom-0 opacity-30"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
