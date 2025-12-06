import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-orange-300 via-pink-300 to-purple-400 rounded-b-[50px] -z-10"></div> */}
      {/* <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-orange-400 text-white font-bold px-3 py-1 rounded-md">
            ew
          </div>
          <span className="text-xl font-semibold">EduWell</span>
        </div>

        <nav className="hidden md:flex space-x-8 text-white font-medium">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Courses</a>
          <a href="#">Pages</a>
          <a href="#">Testimonials</a>
          <a href="#">Contact Us</a>
        </nav>
      </div> */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold text-indigo-600">EduWell</div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <a
            href="#home"
            className="text-gray-700 hover:text-indigo-600 font-medium"
          >
            Home
          </a>
          <a
            href="#services"
            className="text-gray-700 hover:text-indigo-600 font-medium"
          >
            Services
          </a>
          <a
            href="#courses"
            className="text-gray-700 hover:text-indigo-600 font-medium"
          >
            Courses
          </a>
          <a
            href="#testimonials"
            className="text-gray-700 hover:text-indigo-600 font-medium"
          >
            Testimonials
          </a>
          <a
            href="#contact"
            className="text-gray-700 hover:text-indigo-600 font-medium"
          >
            Contact
          </a>
        </nav>

        {/* CTA Button - Desktop */}
        <div className="hidden md:block">
          <a
            href="#courses"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-md font-medium transition"
          >
            View Courses
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            <a
              href="#home"
              className="text-gray-700 hover:text-indigo-600 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#services"
              className="text-gray-700 hover:text-indigo-600 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#courses"
              className="text-gray-700 hover:text-indigo-600 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Courses
            </a>
            <a
              href="#testimonials"
              className="text-gray-700 hover:text-indigo-600 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-indigo-600 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
            <a
              href="#courses"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium text-center w-full mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              View Courses
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
//////////////////////////////////////////////////////////////////////////////////////
// import { useState, useEffect, useRef } from "react";

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isPagesDropdownOpen, setIsPagesDropdownOpen] = useState(false);
//   const [isMobilePagesOpen, setIsMobilePagesOpen] = useState(false);
//   const mobileMenuRef = useRef<HTMLDivElement>(null);

//   // Close mobile menu when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         mobileMenuRef.current &&
//         !mobileMenuRef.current.contains(event.target as Node)
//       ) {
//         setIsMenuOpen(false);
//         setIsMobilePagesOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
//   const togglePagesDropdown = () =>
//     setIsPagesDropdownOpen(!isPagesDropdownOpen);
//   const toggleMobilePages = () => setIsMobilePagesOpen(!isMobilePagesOpen);

//   return (
//     <header
//       className="h-[100px] w-full z-[999] relative md:h-[110px]"
//       id="header"
//       aria-label="Main navigation header"
//     >
//       {/* Top Bar */}
//       <div className="relative h-full mx-auto px-10 z-50 gradient">
//         <div className="container xl:px-12 relative mx-auto flex justify-between h-full items-center">
//           {/* Background image - only visible on xl+ */}
//           <img
//             src="assets/images/header-bg.png"
//             className="absolute -z-10 left-0 hidden xl:block xl:saturate-150"
//             alt=""
//             aria-hidden="true"
//           />

//           {/* Logo */}
//           <a href="#home" aria-label="Go to homepage">
//             <img
//               src="assets/images/templatemo-eduwell.png"
//               alt="Home of EduWell School"
//               className="w-28 2xs:w-fit cursor-pointer"
//             />
//           </a>

//           {/* Mobile Menu Toggle */}
//           <svg
//             id="dropdown-menu"
//             xmlns="http://www.w3.org/2000/svg"
//             className="menu-icon h-10 w-8 2xs:w-10 block md:hidden text-white cursor-pointer"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//             role="button"
//             aria-label={isMenuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={isMenuOpen}
//             onClick={toggleMenu}
//             tabIndex={0}
//             onKeyDown={(e) => e.key === "Enter" && toggleMenu()}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 6h16M4 12h16M4 18h16"
//             />
//           </svg>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:block" aria-label="Main navigation">
//             <ul className="flex items-center space-x-1 lg:space-x-4">
//               <li className="nav-link">
//                 <a href="#home" className="p-2" role="button">
//                   Home
//                 </a>
//               </li>
//               <li className="nav-link">
//                 <a href="#services" className="p-2" role="button">
//                   Services
//                 </a>
//               </li>
//               <li className="nav-link">
//                 <a href="#courses" className="p-2" role="button">
//                   Courses
//                 </a>
//               </li>
//               <li
//                 id="pages"
//                 role="button"
//                 aria-expanded={isPagesDropdownOpen}
//                 className="mx-1 lg:mx-4 text-sm lg:text-base text-nav-link-color font-open-sans flex items-center relative"
//                 onClick={togglePagesDropdown}
//                 onKeyDown={(e) => e.key === "Enter" && togglePagesDropdown()}
//                 tabIndex={0}
//               >
//                 <span className="p-2 cursor-pointer">Pages</span>
//                 <svg
//                   version="1.1"
//                   xmlns="http://www.w3.org/2000/svg"
//                   className={`h-3 w-3 fill-nav-link-color ml-1 transition-transform duration-300 ${
//                     isPagesDropdownOpen ? "rotate-180" : ""
//                   }`}
//                   width="768"
//                   height="768"
//                   viewBox="0 0 768 768"
//                   aria-hidden="true"
//                 >
//                   <path d="M90 165l294 294 294-294 90 90-384 384-384-384z" />
//                 </svg>

//                 <ul
//                   id="pages-list"
//                   className={`absolute top-10 rounded-[5px] flex-col w-36 transition-all duration-300 overflow-hidden ${
//                     isPagesDropdownOpen
//                       ? "h-auto opacity-100 pages-submenu-active"
//                       : "h-0 opacity-0 pages-submenu-inactive"
//                   }`}
//                   aria-hidden={!isPagesDropdownOpen}
//                 >
//                   <li>
//                     <a
//                       href="#"
//                       className="pages-dropdown-menu-link block px-4 py-2 hover:bg-gray-100"
//                     >
//                       About Us
//                     </a>
//                   </li>
//                   <li>
//                     <a
//                       href="#"
//                       className="pages-dropdown-menu-link block px-4 py-2 hover:bg-gray-100"
//                     >
//                       Our Services
//                     </a>
//                   </li>
//                   <li>
//                     <a
//                       href="#"
//                       className="pages-dropdown-menu-link block px-4 py-2 hover:bg-gray-100"
//                     >
//                       Contact Us
//                     </a>
//                   </li>
//                 </ul>
//               </li>
//               <li className="nav-link">
//                 <a href="#testimonials" className="p-2" role="button">
//                   Testimonials
//                 </a>
//               </li>
//               <li className="nav-link">
//                 <a href="#contact" className="p-2" role="button">
//                   Contact Us
//                 </a>
//               </li>
//             </ul>
//           </nav>
//         </div>
//       </div>

//       {/* Mobile Dropdown Navigation */}
//       <nav
//         aria-label="Mobile dropdown navigation"
//         className={`nav px-3 w-full transition-all duration-300 md:hidden ${
//           isMenuOpen ? "h-auto py-4" : "h-0 overflow-hidden"
//         }`}
//         ref={mobileMenuRef}
//       >
//         <ul className="max-w-lg mx-auto flex flex-col items-center space-y-3">
//           <li>
//             <a
//               href="#home"
//               className="dropdown-menu-link block w-full text-center py-2"
//             >
//               Home
//             </a>
//           </li>
//           <li>
//             <a
//               href="#services"
//               className="dropdown-menu-link block w-full text-center py-2"
//             >
//               Services
//             </a>
//           </li>
//           <li>
//             <a
//               href="#courses"
//               className="dropdown-menu-link block w-full text-center py-2"
//             >
//               Courses
//             </a>
//           </li>
//           <li
//             className="relative w-full"
//             onClick={toggleMobilePages}
//             onKeyDown={(e) => e.key === "Enter" && toggleMobilePages()}
//             role="button"
//             tabIndex={0}
//             aria-expanded={isMobilePagesOpen}
//             aria-label="Toggle pages submenu"
//           >
//             <div className="dropdown-menu-link flex justify-between items-center w-full py-2 cursor-pointer">
//               Pages
//               <svg
//                 version="1.1"
//                 xmlns="http://www.w3.org/2000/svg"
//                 className={`h-2 w-2 fill-[#3b566e] transition-transform duration-300 ${
//                   isMobilePagesOpen ? "rotate-180" : ""
//                 }`}
//                 width="768"
//                 height="768"
//                 viewBox="0 0 768 768"
//                 aria-hidden="true"
//               >
//                 <path d="M90 165l294 294 294-294 90 90-384 384-384-384z" />
//               </svg>
//             </div>
//             <ul
//               className={`submenu transition-all duration-300 overflow-hidden ${
//                 isMobilePagesOpen ? "h-auto mt-2" : "h-0"
//               }`}
//               aria-hidden={!isMobilePagesOpen}
//             >
//               <li>
//                 <a
//                   href="#"
//                   className="submenu-dropdown-menu-link block px-4 py-2 text-sm"
//                 >
//                   About Us
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="submenu-dropdown-menu-link block px-4 py-2 text-sm"
//                 >
//                   Our Services
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#"
//                   className="submenu-dropdown-menu-link block px-4 py-2 text-sm"
//                 >
//                   Contact Us
//                 </a>
//               </li>
//             </ul>
//           </li>
//           <li>
//             <a
//               href="#testimonials"
//               className="dropdown-menu-link block w-full text-center py-2"
//             >
//               Testimonials
//             </a>
//           </li>
//           <li>
//             <a
//               href="#contact"
//               className="dropdown-menu-link block w-full text-center py-2"
//             >
//               Contact Us
//             </a>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;

///////////////////////////////////////////////////////////////////////////////////////////////////////////
// import { useState } from "react";

// const Header: React.FC = () => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   return (
//     <header
//       className="h-[100px] md:h-[110px] w-full relative z-[999]"
//       id="header"
//     >
//       <div className="relative h-full mx-auto px-10 z-50 gradient">
//         <div className="container xl:px-12 relative mx-auto flex justify-between h-full items-center">
//           <img
//             src="assets/images/header-bg.png"
//             className="absolute -z-10 left-0 hidden xl:block xl:saturate-150"
//             alt=""
//           />
//           <a href="#home">
//             <img
//               src="assets/images/templatemo-eduwell.png"
//               alt="Home of EduWell School"
//               className="w-28 2xs:w-fit cursor-pointer"
//             />
//           </a>

//           {/* Mobile Menu Icon */}
//           <svg
//             id="dropdown-menu"
//             xmlns="http://www.w3.org/2000/svg"
//             className="menu-icon h-10 w-8 2xs:w-10 block md:hidden text-white cursor-pointer"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//             role="button"
//             aria-label="open dropdown menu navigation"
//             aria-expanded={isMobileMenuOpen}
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 6h36M4 12h8m-8 6h36"
//             />
//           </svg>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:block">
//             <ul className="flex items-center">
//               <li className="nav-link">
//                 <a href="#home" className="p-2">
//                   Home
//                 </a>
//               </li>
//               <li className="nav-link">
//                 <a href="#services" className="p-2">
//                   Services
//                 </a>
//               </li>
//               <li className="nav-link">
//                 <a href="#courses" className="p-2">
//                   Courses
//                 </a>
//               </li>

//               {/* Pages Dropdown */}
//               <li
//                 className="mx-1 lg:mx-4 text-sm lg:text-base text-nav-link-color font-open-sans flex items-center relative"
//                 onMouseEnter={() => setIsDropdownOpen(true)}
//                 onMouseLeave={() => setIsDropdownOpen(false)}
//               >
//                 <a className="p-2 cursor-pointer">Pages</a>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-3 w-3 fill-nav-link-color"
//                   width="768"
//                   height="768"
//                   viewBox="0 0 768 768"
//                   aria-hidden="true"
//                 >
//                   <path d="M90 165l294 294 294-294 90 90-384 384-384-384z"></path>
//                 </svg>

//                 <ul
//                   className={`absolute top-10 rounded-[5px] flex-col w-36 transition-all duration-300 overflow-hidden ${
//                     isDropdownOpen
//                       ? "pages-submenu-active"
//                       : "pages-submenu-inactive"
//                   }`}
//                 >
//                   <li>
//                     <a href="#" className="pages-dropdown-menu-link">
//                       About Us
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="pages-dropdown-menu-link">
//                       Our Services
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="pages-dropdown-menu-link">
//                       Contact Us
//                     </a>
//                   </li>
//                 </ul>
//               </li>

//               <li className="nav-link">
//                 <a href="#testimonials" className="p-2">
//                   Testimonials
//                 </a>
//               </li>
//               <li className="nav-link">
//                 <a href="#contact" className="p-2">
//                   Contact Us
//                 </a>
//               </li>
//             </ul>
//           </nav>
//         </div>
//       </div>

//       {/* Mobile Dropdown Navigation */}
//       <nav
//         aria-label="dropdown navigation"
//         className={`nav px-3 w-full overflow-hidden md:hidden transition-all duration-300 ${
//           isMobileMenuOpen ? "h-auto py-3" : "h-0"
//         }`}
//       >
//         <ul className="max-w-lg mx-auto flex flex-col items-center">
//           <li>
//             <a href="#home" className="dropdown-menu-link">
//               Home
//             </a>
//           </li>
//           <li>
//             <a href="#services" className="dropdown-menu-link">
//               Services
//             </a>
//           </li>
//           <li>
//             <a href="#courses" className="dropdown-menu-link">
//               Courses
//             </a>
//           </li>

//           {/* Mobile Pages Submenu */}
//           <li className="relative w-full">
//             <button
//               className="dropdown-menu-link w-full flex justify-between items-center"
//               onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//             >
//               Pages
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-2 w-2 fill-[#3b566e]"
//                 width="768"
//                 height="768"
//                 viewBox="0 0 768 768"
//               >
//                 <path d="M90 165l294 294 294-294 90 90-384 384-384-384z"></path>
//               </svg>
//             </button>
//             <ul
//               className={`submenu overflow-hidden transition-all duration-300 ${
//                 isDropdownOpen ? "h-auto py-2" : "h-0"
//               }`}
//             >
//               <li>
//                 <a href="#" className="submenu-dropdown-menu-link">
//                   About Us
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="submenu-dropdown-menu-link">
//                   Our Services
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="submenu-dropdown-menu-link">
//                   Contact Us
//                 </a>
//               </li>
//             </ul>
//           </li>

//           <li>
//             <a href="#testimonials" className="dropdown-menu-link">
//               Testimonials
//             </a>
//           </li>
//           <li>
//             <a href="#contact" className="dropdown-menu-link">
//               Contact Us
//             </a>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;

///////////////////////////////////////////////////////////////////////////////////////////////////////////
// import { useState } from "react";

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <header className="relative sticky top-0 z-50">
//       {/* Gradient Header Shape */}
//       <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-r from-orange-300 via-pink-300 to-purple-400 rounded-b-[70px] -z-10"></div>

//       {/* Main Header Content */}
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         {/* Logo */}
//         <div className="flex items-center space-x-2">
//           <div className="bg-orange-400 text-white font-bold px-3 py-1 rounded-md">
//             ew
//           </div>
//           <span className="text-xl font-semibold">EduWell</span>
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex space-x-8 text-white font-medium">
//           <a href="#">Home</a>
//           <a href="#">Services</a>
//           <a href="#">Courses</a>
//           <a href="#">Pages</a>
//           <a href="#">Testimonials</a>
//           <a href="#">Contact Us</a>
//         </nav>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           {isMenuOpen ? "✖" : "☰"}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white shadow-lg">
//           <div className="px-6 py-4 flex flex-col space-y-4">
//             <a href="#" onClick={() => setIsMenuOpen(false)}>
//               Home
//             </a>
//             <a href="#" onClick={() => setIsMenuOpen(false)}>
//               Services
//             </a>
//             <a href="#" onClick={() => setIsMenuOpen(false)}>
//               Courses
//             </a>
//             <a href="#" onClick={() => setIsMenuOpen(false)}>
//               Testimonials
//             </a>
//             <a href="#" onClick={() => setIsMenuOpen(false)}>
//               Contact
//             </a>

//             <a
//               href="#courses"
//               className="bg-indigo-600 text-white px-4 py-2 rounded-md text-center"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               View Courses
//             </a>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
/////////////////////////////////////////////////////////////////////////////////////////
// import { useState } from "react";
// import { Link } from "react-router-dom";

// export default function Header() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="fixed top-0 left-0 w-full h-[100px] z-[999] bg-white/80 backdrop-blur-md shadow-sm">
//       <div className="container mx-auto px-6 h-full flex items-center justify-between">
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-2">
//           <img
//             src="/assets/images/template-logo.png"
//             alt="Logo"
//             className="w-12 h-auto"
//           />
//           <span className="text-2xl font-bold text-blue-600">EduWell</span>
//         </Link>

//         {/* Mobile Menu Icon */}
//         <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="w-8 h-8"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M4 6h16M4 12h16M4 18h16"
//             />
//           </svg>
//         </button>

//         {/* Desktop Menu */}
//         <nav className="hidden md:block">
//           <ul className="flex items-center gap-8 text-lg font-medium">
//             <li>
//               <Link to="/" className="hover:text-blue-600">
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link to="/courses" className="hover:text-blue-600">
//                 Courses
//               </Link>
//             </li>
//             <li>
//               <Link to="/about" className="hover:text-blue-600">
//                 About
//               </Link>
//             </li>
//             <li>
//               <Link to="/contact" className="hover:text-blue-600">
//                 Contact
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </div>

//       {/* Mobile Dropdown */}
//       {open && (
//         <div className="md:hidden w-full bg-white shadow-md">
//           <ul className="flex flex-col items-start gap-4 py-4 px-6 text-lg font-medium">
//             <li>
//               <Link to="/" onClick={() => setOpen(false)}>
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link to="/courses" onClick={() => setOpen(false)}>
//                 Courses
//               </Link>
//             </li>
//             <li>
//               <Link to="/about" onClick={() => setOpen(false)}>
//                 About
//               </Link>
//             </li>
//             <li>
//               <Link to="/contact" onClick={() => setOpen(false)}>
//                 Contact
//               </Link>
//             </li>
//           </ul>
//         </div>
//       )}
//     </header>
//   );
// }
