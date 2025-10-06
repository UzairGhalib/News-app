import React from 'react';
import {
  FaGlobeAmericas,
  FaClock,
  FaSearch,
  FaMobileAlt,
  FaUserCog,
  FaShieldAlt,
  FaNewspaper
} from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="flex items-center justify-center text-4xl sm:text-5xl font-bold text-blue-700 mb-10">
          <FaNewspaper className="mr-3 text-blue-600 animate-pulse" size={42} />
          About NewsHub
        </h1>

        <ul className="text-lg sm:text-xl text-gray-800 space-y-4 max-w-2xl mx-auto">
          {/* 1 */}
          <li className="flex items-center justify-start bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <span className="bg-blue-100 text-blue-700 p-3 rounded-full">
              <FaGlobeAmericas size={24} />
            </span>
            <span className="ml-4 font-medium text-left">
              Your gateway to the latest global news, delivered instantly.
            </span>
          </li>

          {/* 2 */}
          <li className="flex items-center justify-start bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <span className="bg-yellow-100 text-yellow-600 p-3 rounded-full">
              <FaClock size={24} />
            </span>
            <span className="ml-4 font-medium text-left">
              Accurate and timely updates tailored to your interests.
            </span>
          </li>

          {/* 3 */}
          <li className="flex items-center justify-start bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <span className="bg-green-100 text-green-600 p-3 rounded-full">
              <FaSearch size={24} />
            </span>
            <span className="ml-4 font-medium text-left">
              Explore trending stories with our powerful API integration.
            </span>
          </li>

          {/* 4 */}
          <li className="flex items-center justify-start bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <span className="bg-purple-100 text-purple-600 p-3 rounded-full">
              <FaMobileAlt size={24} />
            </span>
            <span className="ml-4 font-medium text-left">
              Seamless experience across all devices for easy navigation.
            </span>
          </li>

          {/* 5 (new) */}
          <li className="flex items-center justify-start bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <span className="bg-pink-100 text-pink-600 p-3 rounded-full">
              <FaUserCog size={24} />
            </span>
            <span className="ml-4 font-medium text-left">
              Customize your feed to follow topics and regions you care about.
            </span>
          </li>

          {/* 6 (new) */}
          <li className="flex items-center justify-start bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <span className="bg-red-100 text-red-600 p-3 rounded-full">
              <FaShieldAlt size={24} />
            </span>
            <span className="ml-4 font-medium text-left">
              Trusted sources ensure reliability and authenticity of every story.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default About;
