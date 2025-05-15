import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, HardDrive, Usb } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
  const { itemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-900 shadow-lg backdrop-blur-sm bg-opacity-90'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2">
              <HardDrive className="h-8 w-8 text-purple-500" />
              <span className="text-white font-bold text-xl tracking-tight">GameVault</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">
              Home
            </Link>
            <Link to="/products" className="text-gray-300 hover:text-white transition-colors duration-200">
              All Games
            </Link>
            <Link to="/usb-drives" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-1">
              <Usb className="h-4 w-4" /> USB Drives
            </Link>
            <Link to="/hard-drives" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-1">
              <HardDrive className="h-4 w-4" /> Hard Drives
            </Link>
            <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              className="p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              aria-label="Search"
            >
              <Search className="h-6 w-6" />
            </button>
            <Link
              to="/cart"
              className="p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 relative"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              className="md:hidden p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              onClick={toggleMenu}
              aria-label="Open menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-900 shadow-xl">
            <Link
              to="/"
              onClick={closeMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-800"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={closeMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-800"
            >
              All Games
            </Link>
            <Link
              to="/usb-drives"
              onClick={closeMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-800 flex items-center gap-1"
            >
              <Usb className="h-4 w-4" /> USB Drives
            </Link>
            <Link
              to="/hard-drives"
              onClick={closeMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-800 flex items-center gap-1"
            >
              <HardDrive className="h-4 w-4" /> Hard Drives
            </Link>
            <Link
              to="/contact"
              onClick={closeMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-800"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;