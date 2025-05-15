import React from 'react';
import { Link } from 'react-router-dom';
import { HardDrive, Usb } from 'lucide-react';

const StorageTypes: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Choose Your Storage Device
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* USB Drives */}
          <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7887800/pexels-photo-7887800.jpeg"
                alt="USB Drives"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <div className="flex items-center mb-3">
                  <Usb className="h-6 w-6 text-purple-400 mr-2" />
                  <h3 className="text-2xl font-bold text-white">USB Drives</h3>
                </div>
                <p className="text-gray-300 mb-4">
                  Portable gaming libraries on USB drives. Perfect for gaming on the go.
                </p>
                <ul className="text-gray-300 mb-6">
                  <li className="flex items-center mb-1">
                    <span className="bg-purple-500 rounded-full h-2 w-2 mr-2"></span>
                    64GB - 256GB capacity
                  </li>
                  <li className="flex items-center mb-1">
                    <span className="bg-purple-500 rounded-full h-2 w-2 mr-2"></span>
                    25 - 100 games per drive
                  </li>
                  <li className="flex items-center">
                    <span className="bg-purple-500 rounded-full h-2 w-2 mr-2"></span>
                    Plug & play on any device
                  </li>
                </ul>
                <Link
                  to="/usb-drives"
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-md transition-colors duration-300"
                >
                  Browse USB Collections
                </Link>
              </div>
            </div>
          </div>

          {/* External Hard Drives */}
          <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg"
                alt="External Hard Drives"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <div className="flex items-center mb-3">
                  <HardDrive className="h-6 w-6 text-purple-400 mr-2" />
                  <h3 className="text-2xl font-bold text-white">External Hard Drives</h3>
                </div>
                <p className="text-gray-300 mb-4">
                  Massive game libraries on high-capacity external drives. Your complete collection.
                </p>
                <ul className="text-gray-300 mb-6">
                  <li className="flex items-center mb-1">
                    <span className="bg-purple-500 rounded-full h-2 w-2 mr-2"></span>
                    1TB - 4TB capacity
                  </li>
                  <li className="flex items-center mb-1">
                    <span className="bg-purple-500 rounded-full h-2 w-2 mr-2"></span>
                    100 - 500 games per drive
                  </li>
                  <li className="flex items-center">
                    <span className="bg-purple-500 rounded-full h-2 w-2 mr-2"></span>
                    Compatible with consoles & PC
                  </li>
                </ul>
                <Link
                  to="/hard-drives"
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-md transition-colors duration-300"
                >
                  Browse HDD Collections
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorageTypes;