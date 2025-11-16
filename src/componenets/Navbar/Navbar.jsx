import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="shadow-md p-4 mb-6 bg-black fixed w-full top-0 z-50 ">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/home" className="flex items-center space-x-2 text-white">
          <span className="text-2xl font-bold">Canvas</span>
        </Link>

        {/* Hamburger Icon (mobile only) */}
        <button
          className="text-white text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>

        {/* Menu Links */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute md:static top-16 left-0 w-full md:w-auto bg-orange-800 md:bg-transparent md:flex md:space-x-6 text-center md:text-left`}
        >
          <div className="flex flex-col md:flex-row items-center md:space-x-4 py-2 md:py-0">
            <Link
              to="/home"
              className={getNavLinkClass(location, "/home")}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          
            <Link
              to="/aboutus"
              className={getNavLinkClass(location, "/aboutus")}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contactus"
              className={getNavLinkClass(location, "/contactus")}
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Icons (right side) */}
        <div className="hidden md:flex items-center space-x-3 text-white">
         <button type="submit" class="text-black bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Get in touch</button>
        </div>
      </div>
    </nav>
  );
}

// Helper function for active link styling
function getNavLinkClass(location, path) {
  return `block rounded-md px-3 py-2 text-base font-medium transition-all duration-200 ${
    location.pathname === path
      ? "bg-gray-900 text-white"
      : "text-white hover:bg-gray-700 hover:text-white"
  }`;
}
