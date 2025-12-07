// import React from "react";
// import Header from "./components/Header";
// import HeroSection from "./components/HeroSection";
// import ServicesSection from "./components/ServicesSection";
// import CoursesSection from "./components/CoursesSection";
// import CTASection from "./components/CTASection";
// import TestimonialsSection from "./components/TestimonialsSection";
// import Footer from "./components/Footer";

// const App: React.FC = () => {
//   return (
//     <div className="font-sans">
//       <Header />
//       <HeroSection />
//       <ServicesSection />
//       <CoursesSection />
//       <CTASection />
//       <TestimonialsSection />
//       <Footer />
//     </div>
//   );
// };

// export default App;
import "./App.css";
import Table from "./components/Table";
// import SimpleTable from "./components/SimpleTable"; //

function App() {
  return (
    <div className="App">
      <h1>My Website</h1>
      {/* <SimpleTable />  */}
      <Table />
    </div>
  );
}

export default App; // import React from "react";

// const App: React.FC = () => {
//   return (
//     <div className="font-sans">
//       {/* Hero Banner */}
//       <section className="relative bg-blue-50 py-16 px-4">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
//           <div className="md:w-1/2 mb-10 md:mb-0">
//             <h1 className="text-4xl font-bold text-gray-800">Our Services</h1>
//           </div>
//           <div className="md:w-1/2 flex justify-center relative">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-image.png"
//               alt="Student"
//               className="z-10"
//             />
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-left-dec.png"
//               alt=""
//               className="absolute left-0 top-0 opacity-30"
//             />
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-dec.png"
//               alt=""
//               className="absolute right-0 bottom-0 opacity-30"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Provided Services */}
//       <section className="py-16 bg-white px-4">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Provided Services
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {/* Only show 4 unique services (the rest are duplicates) */}
//             <div className="text-center p-6 bg-gray-50 rounded-lg">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-01.png"
//                 alt="Useful Tricks"
//                 className="mx-auto h-12 mb-4"
//               />
//               <h3 className="text-xl font-semibold mb-2">Useful Tricks</h3>
//               <p className="text-gray-600">
//                 EduWell is the professional HTML5 template for your school or
//                 university websites.
//               </p>
//             </div>
//             <div className="text-center p-6 bg-gray-50 rounded-lg">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-02.png"
//                 alt="Creative Ideas"
//                 className="mx-auto h-12 mb-4"
//               />
//               <h3 className="text-xl font-semibold mb-2">Creative Ideas</h3>
//               <p className="text-gray-600">
//                 You can download and use this EduWell Template for your teaching
//                 and learning stuffs.
//               </p>
//             </div>
//             <div className="text-center p-6 bg-gray-50 rounded-lg">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-03.png"
//                 alt="Ready Target"
//                 className="mx-auto h-12 mb-4"
//               />
//               <h3 className="text-xl font-semibold mb-2">Ready Target</h3>
//               <p className="text-gray-600">
//                 Please tell your friends about the best CSS template website
//                 that is TemplateMo.
//               </p>
//             </div>
//             <div className="text-center p-6 bg-gray-50 rounded-lg">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/service-icon-04.png"
//                 alt="Advanced Learning"
//                 className="mx-auto h-12 mb-4"
//               />
//               <h3 className="text-xl font-semibold mb-2">Advanced Learning</h3>
//               <p className="text-gray-600">
//                 Aenean bibendum consectetur ex eu porttitor. Pellentesque id
//                 ultrices metus.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Our Courses */}
//       <section className="py-16 bg-gray-100 px-4 relative">
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-left-dec.png"
//           alt=""
//           className="absolute left-0 top-0 opacity-20"
//         />
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-right-dec.png"
//           alt=""
//           className="absolute right-0 bottom-0 opacity-20"
//         />
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-3xl font-bold mb-2">Our Courses</h2>
//           <p className="text-gray-600 mb-6">What You Can Learn</p>
//           <p className="mb-6">
//             You just think about TemplateMo whenever you need free CSS templates
//           </p>
//           <ul className="flex flex-wrap justify-center gap-2 mb-10">
//             <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
//               Web Development
//             </li>
//             <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
//               Graphic Design
//             </li>
//             <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
//               Web Design
//             </li>
//             <li className="bg-white px-4 py-1.5 rounded-full text-sm font-medium">
//               WordPress
//             </li>
//           </ul>

//           <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/courses-01.jpg"
//               alt="Web Dev Course"
//               className="w-full rounded mb-4"
//             />
//             <h3 className="text-xl font-bold">Web Development</h3>
//             <p className="text-gray-600 mt-2">
//               Did you know that you can visit TooCSS website for latest listing
//               of HTML templates...
//             </p>
//             <div className="flex justify-between mt-4 text-sm text-gray-500">
//               <span>36 Hours</span>
//               <span>4 Weeks</span>
//               <span>3 Certificates</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-blue-600 text-white px-4">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
//           <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/cta-left-image.png"
//               alt="Meeting"
//               className="rounded-lg shadow-lg"
//             />
//           </div>
//           <div className="md:w-1/2 text-center md:text-left">
//             <h2 className="text-3xl font-bold mb-4">Get the sale right now!</h2>
//             <p className="text-xl font-semibold mb-2">
//               Up to 50% OFF For 1+ courses
//             </p>
//             <p className="mb-6 opacity-90">
//               Kogi VHS freegan bicycle rights try-hard green juice probably
//               haven't heard of them cliche la croix af chillwave.
//             </p>
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition">
//               View Courses
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-16 bg-white px-4 relative">
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-left-dec.png"
//           alt=""
//           className="absolute left-0 top-0 opacity-20"
//         />
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-right-dec.png"
//           alt=""
//           className="absolute right-0 bottom-0 opacity-20"
//         />
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-2">Testimonials</h2>
//           <p className="text-gray-600 text-center mb-12">What They Think</p>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             <div className="p-6 border border-gray-200 rounded-lg text-center">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
//                 alt="Quote"
//                 className="h-8 mx-auto mb-4"
//               />
//               <p className="italic text-gray-700">
//                 “Praesent accumsan condimentum arcu, id porttitor est semper
//                 nec. Nunc diam lorem.”
//               </p>
//               <h4 className="mt-4 font-bold">Olivia Too</h4>
//               <p className="text-gray-500">Creative Designer</p>
//             </div>
//             <div className="p-6 border border-gray-200 rounded-lg text-center">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
//                 alt="Quote"
//                 className="h-8 mx-auto mb-4"
//               />
//               <p className="italic text-gray-700">
//                 “Praesent accumsan condimentum arcu, id porttitor est semper
//                 nec. Nunc diam lorem.”
//               </p>
//               <h4 className="mt-4 font-bold">Catherine Walk</h4>
//               <p className="text-gray-500">CEO & Founder</p>
//             </div>
//             <div className="p-6 border border-gray-200 rounded-lg text-center">
//               <img
//                 src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
//                 alt="Quote"
//                 className="h-8 mx-auto mb-4"
//               />
//               <p className="italic text-gray-700">
//                 “Praesent accumsan condimentum arcu, id porttitor est semper
//                 nec. Nunc diam lorem.”
//               </p>
//               <h4 className="mt-4 font-bold">David Martin</h4>
//               <p className="text-gray-500">CTO of Tech Company</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default App;
/////////////////////////////////////////////////////
// import React from "react";

// const App: React.FC = () => {
//   return (
//     <div className="font-sans text-gray-800">
//       {/* Hero Banner */}
//       <section className="relative bg-blue-50 py-16 px-4">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
//           <div className="md:w-1/2 mb-10 md:mb-0">
//             <h1 className="text-4xl font-bold">Our Services</h1>
//           </div>
//           <div className="md:w-1/2 flex justify-center relative">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-image.png"
//               alt="Student"
//               className="relative z-10"
//             />
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-left-dec.png"
//               alt=""
//               className="absolute left-0 top-0 opacity-30"
//             />
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-dec.png"
//               alt=""
//               className="absolute right-0 bottom-0 opacity-30"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Provided Services — replicated exactly as in source (8 duplicates = 32 cards) */}
//       <section className="py-16 bg-white px-4">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Provided Services
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {Array.from({ length: 32 }).map((_, i) => {
//               const icons = [
//                 "service-icon-01.png",
//                 "service-icon-02.png",
//                 "service-icon-03.png",
//                 "service-icon-04.png",
//               ];
//               const titles = [
//                 "Useful Tricks",
//                 "Creative Ideas",
//                 "Ready Target",
//                 "Useful Tricks",
//               ];
//               const descriptions = [
//                 "EduWell is the professional HTML5 template for your school or university websites.",
//                 "You can download and use this EduWell Template for your teaching and learning stuffs.",
//                 "Please tell your friends about the best CSS template website that is TemplateMo.",
//                 "Aenean bibendum consectetur ex eu porttitor. Pellentesque id ultrices metus.",
//               ];
//               const idx = i % 4;
//               return (
//                 <div key={i} className="text-center p-6 bg-gray-50 rounded-lg">
//                   <img
//                     src={`https://tailwindcss-school-website.vercel.app/assets/images/${icons[idx]}`}
//                     alt={titles[idx]}
//                     className="mx-auto h-12 mb-4"
//                   />
//                   <h3 className="text-xl font-semibold mb-2">{titles[idx]}</h3>
//                   <p className="text-gray-600">{descriptions[idx]}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Our Courses */}
//       <section className="py-16 bg-gray-100 px-4 relative overflow-hidden">
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-left-dec.png"
//           alt=""
//           className="absolute left-0 top-0 opacity-20"
//         />
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-right-dec.png"
//           alt=""
//           className="absolute right-0 bottom-0 opacity-20"
//         />
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-3xl font-bold mb-2">Our Courses</h2>
//           <p className="text-gray-600 mb-2">What You Can Learn</p>
//           <p className="mb-6">
//             You just think about TemplateMo whenever you need free CSS templates
//             for your business website
//           </p>
//           <ul className="flex flex-wrap justify-center gap-2 mb-10">
//             {[
//               "Web Development",
//               "Graphic Design",
//               "Web Design",
//               "WordPress",
//             ].map((item) => (
//               <li
//                 key={item}
//                 className="bg-white px-4 py-1.5 rounded-full text-sm font-medium border"
//               >
//                 {item}
//               </li>
//             ))}
//           </ul>

//           <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/courses-01.jpg"
//               alt="Web Development"
//               className="w-full rounded mb-4"
//             />
//             <h3 className="text-xl font-bold mb-2">Web Development</h3>
//             <p className="text-gray-600 mb-4">
//               Did you know that you can visit TooCSS website for latest listing
//               of HTML templates and a variety of useful templates. You just need
//               to go and visit that website right now. IF you have any suggestion
//               or comment about this template, you can feel free to go to contact
//               page for our email address.
//             </p>
//             <div className="flex justify-between text-sm text-gray-500 border-t pt-4">
//               <span>36 Hours</span>
//               <span>4 Weeks</span>
//               <span>3 Certificates</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-blue-600 text-white px-4">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
//           <div className="md:w-1/2 flex justify-center">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/cta-left-image.png"
//               alt="Meeting"
//               className="rounded-lg shadow-lg max-w-full"
//             />
//           </div>
//           <div className="md:w-1/2 text-center md:text-left">
//             <h2 className="text-3xl font-bold mb-4">Get the sale right now!</h2>
//             <p className="text-xl font-semibold mb-2">
//               Up to 50% OFF For 1+ courses
//             </p>
//             <p className="mb-6 opacity-90">
//               Kogi VHS freegan bicycle rights try-hard green juice probably
//               haven't heard of them cliche la croix af chillwave.
//             </p>
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition">
//               View Courses
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials — repeated 3x as in source (24 total) */}
//       <section className="py-16 bg-white px-4 relative">
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-left-dec.png"
//           alt=""
//           className="absolute left-0 top-0 opacity-20"
//         />
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-right-dec.png"
//           alt=""
//           className="absolute right-0 bottom-0 opacity-20"
//         />
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-2">Testimonials</h2>
//           <p className="text-gray-600 text-center mb-12">What They Think</p>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {Array.from({ length: 24 }).map((_, i) => {
//               const people = [
//                 { name: "Olivia Too", role: "Creative Designer" },
//                 { name: "Catherine Walk", role: "CEO & Founder" },
//                 { name: "David Martin", role: "CTO of Tech Company" },
//                 { name: "Sophia Whity", role: "CEO and Co-Founder" },
//                 { name: "Maxi Power", role: "Fashion Designer" },
//                 { name: "Andrew Hall", role: "Marketing Manager" },
//                 { name: "Helen Shiny", role: "Tech Officer" },
//               ];
//               const person = people[i % people.length];
//               return (
//                 <div
//                   key={i}
//                   className="p-6 border border-gray-200 rounded-lg text-center"
//                 >
//                   <img
//                     src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
//                     alt="Quote"
//                     className="h-8 mx-auto mb-4"
//                   />
//                   <p className="italic text-gray-700">
//                     “Praesent accumsan condimentum arcu, id porttitor est semper
//                     nec. Nunc diam lorem.”
//                   </p>
//                   <h4 className="mt-4 font-bold">{person.name}</h4>
//                   <p className="text-gray-500">{person.role}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default App;
///////////////////////////////////////////////////////////////////////////
// import React from "react";

// const App: React.FC = () => {
//   // Service data (4 unique, repeated)
//   const services = [
//     {
//       icon: "service-icon-01.png",
//       title: "Useful Tricks",
//       desc: "EduWell is the professional HTML5 template for your school or university websites.",
//     },
//     {
//       icon: "service-icon-02.png",
//       title: "Creative Ideas",
//       desc: "You can download and use this EduWell Template for your teaching and learning stuffs.",
//     },
//     {
//       icon: "service-icon-03.png",
//       title: "Ready Target",
//       desc: "Please tell your friends about the best CSS template website that is TemplateMo.",
//     },
//     {
//       icon: "service-icon-04.png",
//       title: "Useful Tricks",
//       desc: "Aenean bibendum consectetur ex eu porttitor. Pellentesque id ultrices metus.",
//     },
//   ];

//   // Testimonial data (7 unique, repeated)
//   const testimonials = [
//     { name: "Olivia Too", role: "Creative Designer" },
//     { name: "Catherine Walk", role: "CEO & Founder" },
//     { name: "David Martin", role: "CTO of Tech Company" },
//     { name: "Sophia Whity", role: "CEO and Co-Founder" },
//     { name: "Maxi Power", role: "Fashion Designer" },
//     { name: "Andrew Hall", role: "Marketing Manager" },
//     { name: "Helen Shiny", role: "Tech Officer" },
//   ];

//   return (
//     <div className="font-sans text-gray-800">
//       {/* === Hero Banner === */}
//       <section className="relative bg-blue-50 py-16 px-4">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
//           <div className="md:w-1/2 mb-10 md:mb-0">
//             <h1 className="text-4xl font-bold">Our Services</h1>
//           </div>
//           <div className="md:w-1/2 flex justify-center relative">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-image.png"
//               alt="Student"
//               className="z-10"
//             />
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-left-dec.png"
//               alt=""
//               className="absolute left-0 top-0 opacity-30"
//             />
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/banner-right-dec.png"
//               alt=""
//               className="absolute right-0 bottom-0 opacity-30"
//             />
//           </div>
//         </div>
//       </section>

//       {/* === Provided Services (32 cards) === */}
//       <section className="py-16 bg-white px-4">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Provided Services
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {Array.from({ length: 32 }).map((_, i) => {
//               const service = services[i % 4];
//               return (
//                 <div key={i} className="text-center p-6 bg-gray-50 rounded-lg">
//                   <img
//                     src={`https://tailwindcss-school-website.vercel.app/assets/images/${service.icon}`}
//                     alt={service.title}
//                     className="mx-auto h-12 mb-4"
//                   />
//                   <h3 className="text-xl font-semibold mb-2">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-600">{service.desc}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* === Our Courses === */}
//       <section className="py-16 bg-gray-100 px-4 relative overflow-hidden">
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-left-dec.png"
//           alt=""
//           className="absolute left-0 top-0 opacity-20"
//         />
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/our-courses-right-dec.png"
//           alt=""
//           className="absolute right-0 bottom-0 opacity-20"
//         />
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-3xl font-bold mb-2">Our Courses</h2>
//           <p className="text-gray-600 mb-2">What You Can Learn</p>
//           <p className="mb-6">
//             You just think about TemplateMo whenever you need free CSS templates
//             for your business website
//           </p>
//           <ul className="flex flex-wrap justify-center gap-2 mb-10">
//             {[
//               "Web Development",
//               "Graphic Design",
//               "Web Design",
//               "WordPress",
//             ].map((item) => (
//               <li
//                 key={item}
//                 className="bg-white px-4 py-1.5 rounded-full text-sm font-medium border"
//               >
//                 {item}
//               </li>
//             ))}
//           </ul>
//           <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/courses-01.jpg"
//               alt="Web Development"
//               className="w-full rounded mb-4"
//             />
//             <h3 className="text-xl font-bold mb-2">Web Development</h3>
//             <p className="text-gray-600 mb-4">
//               Did you know that you can visit TooCSS website for latest listing
//               of HTML templates and a variety of useful templates. You just need
//               to go and visit that website right now. IF you have any suggestion
//               or comment about this template, you can feel free to go to contact
//               page for our email address.
//             </p>
//             <div className="flex justify-between text-sm text-gray-500 border-t pt-4">
//               <span>36 Hours</span>
//               <span>4 Weeks</span>
//               <span>3 Certificates</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* === CTA Section === */}
//       <section className="py-16 bg-blue-600 text-white px-4">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
//           <div className="md:w-1/2 flex justify-center">
//             <img
//               src="https://tailwindcss-school-website.vercel.app/assets/images/cta-left-image.png"
//               alt="Meeting"
//               className="rounded-lg shadow-lg max-w-full"
//             />
//           </div>
//           <div className="md:w-1/2 text-center md:text-left">
//             <h2 className="text-3xl font-bold mb-4">Get the sale right now!</h2>
//             <p className="text-xl font-semibold mb-2">
//               Up to 50% OFF For 1+ courses
//             </p>
//             <p className="mb-6 opacity-90">
//               Kogi VHS freegan bicycle rights try-hard green juice probably
//               haven't heard of them cliche la croix af chillwave.
//             </p>
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition">
//               View Courses
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* === Testimonials (24 cards) === */}
//       <section className="py-16 bg-white px-4 relative">
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-left-dec.png"
//           alt=""
//           className="absolute left-0 top-0 opacity-20"
//         />
//         <img
//           src="https://tailwindcss-school-website.vercel.app/assets/images/testimonials-right-dec.png"
//           alt=""
//           className="absolute right-0 bottom-0 opacity-20"
//         />
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-2">Testimonials</h2>
//           <p className="text-gray-600 text-center mb-12">What They Think</p>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {Array.from({ length: 24 }).map((_, i) => {
//               const person = testimonials[i % testimonials.length];
//               return (
//                 <div
//                   key={i}
//                   className="p-6 border border-gray-200 rounded-lg text-center relative"
//                 >
//                   <img
//                     src="https://tailwindcss-school-website.vercel.app/assets/images/quote.png"
//                     alt="Quote"
//                     className="h-8 mx-auto mb-4"
//                   />
//                   <p className="italic text-gray-700">
//                     “Praesent accumsan condimentum arcu, id porttitor est semper
//                     nec. Nunc diam lorem.”
//                   </p>
//                   <h4 className="mt-4 font-bold">{person.name}</h4>
//                   <p className="text-gray-500">{person.role}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default App;
