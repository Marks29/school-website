import React from "react";

const CTASection: React.FC = () => {
  return (
    <section className="relative bg-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
          <img
            src="https://tailwindcss-school-website.vercel.app/assets/images/cta-left-image.png"
            alt="Meeting"
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">Get the sale right now!</h2>
          <p className="text-xl font-semibold mb-2">
            Up to 50% OFF For 1+ courses
          </p>
          <p className="mb-6 opacity-90">
            Kogi VHS freegan bicycle rights try-hard green juice probably
            haven't heard of them cliche la croix af chillwave.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition">
            View Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
