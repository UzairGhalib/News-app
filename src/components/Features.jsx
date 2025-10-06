import React from 'react';
import { 
  FaClock, 
  FaSearch, 
  FaPaintBrush, 
  FaCalendarAlt, 
  FaGlobe, 
  FaStar 
} from 'react-icons/fa';

function Features() {
  const features = [
    { title: 'Real-Time News', description: 'Get the latest updates as they happen.', icon: <FaClock /> },
    { title: 'Personalized Search', description: 'Search news on any topic instantly.', icon: <FaSearch /> },
    { title: 'User-Friendly Design', description: 'Enjoy a clean, easy interface.', icon: <FaPaintBrush /> },
    { title: 'Daily Highlights', description: 'Get a daily summary of top stories.', icon: <FaCalendarAlt /> },
    { title: 'Multi-Language Support', description: 'Access news in multiple languages.', icon: <FaGlobe /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading with Icon */}
        <h1 className="flex items-center justify-center text-3xl sm:text-4xl font-bold text-blue-700 mb-10">
          <FaStar className="text-yellow-500 mr-3 animate-pulse" size={38} />
          Our Features
        </h1>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl text-blue-500 mb-3 text-center">
                {feature.icon}
              </div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                {feature.title}
              </h2>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Features;
