import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaNewspaper,
  FaInfoCircle,
  FaStar,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "News", path: "/news", icon: <FaNewspaper /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Features", path: "/features", icon: <FaStar /> },
    { name: "Contact", path: "/contact", icon: <FaEnvelope /> },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 🔵 Logo + Title */}
          <NavLink to="/" className="flex items-center space-x-2">
            <img
              src="/logo.png" // 👈 place your logo image in the public folder (public/logo.png)
              alt="NewsHub Logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-2xl font-extrabold text-blue-700 tracking-tight">
              NewsHub
            </span>
          </NavLink>

          {/* 🌐 Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 ${
                    isActive ? "text-blue-600 font-semibold" : ""
                  }`
                }
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* 📱 Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 📋 Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg animate-slide-down">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 ${
                    isActive ? "bg-blue-100 text-blue-700 font-semibold" : ""
                  }`
                }
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
