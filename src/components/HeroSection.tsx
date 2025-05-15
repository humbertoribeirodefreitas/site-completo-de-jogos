import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gray-900 min-h-[90vh] flex items-center">
      {/* Background animation */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900" />
        <div id="particles-js" className="absolute inset-0" />
      </div>
      
      {/* Hero content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Your Gaming Collection{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Anywhere, Anytime
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-10">
          Premium USB drives and external hard drives loaded with the best video games. 
          No internet required. Just plug & play.
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Link
            to="/products"
            className="px-8 py-3 rounded-md bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium shadow-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
          >
            Browse Collection
          </Link>
          <Link
            to="/contact"
            className="px-8 py-3 rounded-md bg-transparent border-2 border-white text-white font-medium hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
          >
            Custom Orders
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">500+</div>
            <div className="text-sm text-gray-400">Games Available</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">4TB</div>
            <div className="text-sm text-gray-400">Maximum Capacity</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">24hr</div>
            <div className="text-sm text-gray-400">Delivery Time</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">100%</div>
            <div className="text-sm text-gray-400">Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;