// src/components/TestimonialsSection.tsx
import React from "react";

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 bg-white px-4 relative">
      {/* Decorative images */}
      <img
        src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-left-dec.png"
        alt=""
        className="absolute left-0 top-0 opacity-20"
      />
      <img
        src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-right-dec.png"
        alt=""
        className="absolute right-0 bottom-0 opacity-20"
      />

      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Testimonials</h2>
        <p className="text-gray-600 mb-12">What They Think</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="p-6 border border-gray-200 rounded-lg text-center">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
              alt="Quote"
              className="h-8 mx-auto mb-4"
            />
            <p className="italic text-gray-700">
              “Praesent accumsan condimentum arcu, id porttitor est semper nec.
              Nunc diam lorem.”
            </p>
            <h4 className="mt-4 font-bold">Olivia Too</h4>
            <p className="text-gray-500">Creative Designer</p>
          </div>

          {/* Testimonial 2 */}
          <div className="p-6 border border-gray-200 rounded-lg text-center">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
              alt="Quote"
              className="h-8 mx-auto mb-4"
            />
            <p className="italic text-gray-700">
              “Praesent accumsan condimentum arcu, id porttitor est semper nec.
              Nunc diam lorem.”
            </p>
            <h4 className="mt-4 font-bold">Catherine Walk</h4>
            <p className="text-gray-500">CEO & Founder</p>
          </div>

          {/* Testimonial 3 */}
          <div className="p-6 border border-gray-200 rounded-lg text-center">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
              alt="Quote"
              className="h-8 mx-auto mb-4"
            />
            <p className="italic text-gray-700">
              “Praesent accumsan condimentum arcu, id porttitor est semper nec.
              Nunc diam lorem.”
            </p>
            <h4 className="mt-4 font-bold">David Martin</h4>
            <p className="text-gray-500">CTO of Tech Company</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
