import React from "react";

const CoursesSection: React.FC = () => {
  return (
    <section className="relative bg-blue-50 py-16 px-4">
      <img
        src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-left-dec.png"
        alt=""
        className="absolute left-0 top-0 opacity-20"
      />
      <img
        src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-right-dec.png"
        alt=""
        className="absolute right-0 bottom-0 opacity-20"
      />
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2">Our Courses</h2>
        <p className="text-gray-600 mb-6">What You Can Learn</p>
        <p className="mb-6">
          You just think about TemplateMo whenever you need free CSS templates
        </p>
        <ul className="flex flex-wrap justify-center gap-2 mb-10">
          <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
            Web Development
          </li>
          <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
            Graphic Design
          </li>
          <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
            Web Design
          </li>
          <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
            WordPress
          </li>
        </ul>

        <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
          <img
            src="https://tailwindcss-school-website.vercel.app/assets/images/courses-01.jpg"
            alt="Web Dev Course"
            className="w-full rounded mb-4"
          />
          <h3 className="text-xl font-bold">Web Development</h3>
          <p className="text-gray-600 mt-2">
            Did you know that you can visit TooCSS website for latest listing of
            HTML templates...
          </p>
          <div className="flex justify-between mt-4 text-sm text-gray-500">
            <span>36 Hours</span>
            <span>4 Weeks</span>
            <span>3 Certificates</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
