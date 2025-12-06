// src/components/ServicesSection.tsx
import React from "react";

const ServicesSection: React.FC = () => {
  return (
    <section className="py-16 bg-white px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Provided Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Service 1 */}
          <div className="text-center p-6 bg-gray-50 rounded-lg hover:scale-105 transition duration-300">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-01.png"
              alt="Useful Tricks"
              className="mx-auto h-12 mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Useful Tricks</h3>
            <p className="text-gray-600">
              EduWell is the professional HTML5 template for your school or
              university websites.
            </p>
          </div>

          {/* Service 2 */}
          <div className="text-center p-6 bg-gray-50 rounded-lg hover:scale-105 transition duration-300">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-02.png"
              alt="Creative Ideas"
              className="mx-auto h-12 mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Creative Ideas</h3>
            <p className="text-gray-600">
              You can download and use this EduWell Template for your teaching
              and learning tasks.
            </p>
          </div>

          {/* Service 3 */}
          <div className="text-center p-6 bg-gray-50 rounded-lg hover:scale-105 transition duration-300">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-03.png"
              alt="Ready Target"
              className="mx-auto h-12 mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Ready Target</h3>
            <p className="text-gray-600">
              Please tell your friends about the best CSS template website that
              is TemplateMo.
            </p>
          </div>

          {/* Service 4 */}
          <div className="text-center p-6 bg-gray-50 rounded-lg hover:scale-105 transition duration-300">
            <img
              src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-04.png"
              alt="Advanced Learning"
              className="mx-auto h-12 mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Advanced Learning</h3>
            <p className="text-gray-600">
              Aenean bibendum consectetur ex eu porttitor. Pellentesque id
              ultrices metus.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
