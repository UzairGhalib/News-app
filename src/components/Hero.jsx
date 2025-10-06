import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 flex flex-col items-center justify-center text-center text-white px-4">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6">
        Stay Informed with <span className="text-yellow-300">NewsHub</span>
      </h1>

      <p className="text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl">
        Unleash the power of global news, curated just for you.
      </p>

      <Link
        to="/news"
        className="bg-white text-blue-700 font-bold px-8 py-3 rounded-full shadow-md hover:shadow-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
      >
        Get Started
      </Link>

      <svg
        className="absolute bottom-0 w-full h-24 text-white"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 L1440,0 L1440,120 C1200,60 900,60 720,60 C540,60 240,60 0,120 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}

export default Hero;
