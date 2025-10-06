import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaUser, FaPaperPlane } from 'react-icons/fa';

function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200 py-16 px-6 sm:px-8 lg:px-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 sm:p-12 hover:shadow-2xl transition-all duration-300">
        {/* Heading */}
        <h1 className="flex items-center justify-center text-4xl font-bold text-blue-700 mb-6">
          <FaEnvelope className="mr-3 text-blue-600" />
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-10 text-lg">
          Have questions or feedback? We'd love to hear from you!
        </p>

        {/* Form */}
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
              <FaUser className="ml-3 text-gray-400" />
              <input
                type="text"
                id="name"
                className="w-full px-3 py-2 outline-none"
                placeholder="Your Name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
              <FaEnvelope className="ml-3 text-gray-400" />
              <input
                type="email"
                id="email"
                className="w-full px-3 py-2 outline-none"
                placeholder="Your Email"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white text-lg font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300"
          >
            <FaPaperPlane /> Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-10 text-center text-gray-700">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-base">
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-blue-600" /> uzairghalib590@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt className="text-blue-600" /> +92 319 1723277
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
