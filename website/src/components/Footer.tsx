// src/components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 px-4">
      <div className="max-w-7xl mx-auto text-center">
        {/* Logo or site name */}
        <div className="text-2xl font-bold mb-4">EduWell</div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 mb-4 text-gray-300">
          <a href="#" className="hover:text-white transition">
            Home
          </a>
          <a href="#" className="hover:text-white transition">
            Services
          </a>
          <a href="#" className="hover:text-white transition">
            Courses
          </a>
          <a href="#" className="hover:text-white transition">
            Pages
          </a>
          <a href="#" className="hover:text-white transition">
            Testimonials
          </a>
          <a href="#" className="hover:text-white transition">
            Contact
          </a>
        </div>

        {/* Social Media Icons (optional placeholders) */}
        <div className="flex justify-center gap-4 mb-4">
          <a href="#" className="hover:text-blue-400 transition">
            Facebook
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            Twitter
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            Instagram
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} EduWell. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
