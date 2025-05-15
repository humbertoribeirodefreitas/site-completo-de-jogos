import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Product, Platform, Genre } from '../types';
import { Database, HardDrive, SlidersHorizontal, Usb, X } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Check for query parameters
    const platformParam = searchParams.get('platform');
    const genreParam = searchParams.get('genre');
    const typeParam = searchParams.get('type');
    const featuredParam = searchParams.get('featured');

    // Set filters based on URL parameters
    if (platformParam) {
      setSelectedPlatforms([platformParam]);
    }
    if (genreParam) {
      setSelectedGenres([genreParam]);
    }
    if (typeParam) {
      setSelectedType(typeParam);
    }

    // Apply filters
    let filtered = [...products];

    if (featuredParam === 'true') {
      filtered = filtered.filter(product => product.featured);
    }

    if (selectedPlatforms.length > 0) {
      filtered = filtered.filter(product => 
        product.platform?.some(platform => selectedPlatforms.includes(platform))
      );
    }

    if (selectedGenres.length > 0) {
      filtered = filtered.filter(product => 
        product.genres?.some(genre => selectedGenres.includes(genre))
      );
    }

    if (selectedType) {
      filtered = filtered.filter(product => product.storageType === selectedType);
    }

    setFilteredProducts(filtered);
  }, [searchParams, selectedPlatforms, selectedGenres, selectedType]);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform) 
        ? prev.filter(p => p !== platform) 
        : [...prev, platform]
    );
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre) 
        : [...prev, genre]
    );
  };

  const toggleType = (type: string) => {
    setSelectedType(prev => prev === type ? null : type);
  };

  const clearFilters = () => {
    setSelectedPlatforms([]);
    setSelectedGenres([]);
    setSelectedType(null);
  };

  const platforms: Platform[] = ['PC', 'PlayStation', 'Xbox', 'Nintendo'];
  const genres: Genre[] = ['Action', 'Adventure', 'RPG', 'FPS', 'Strategy', 'Sports', 'Racing', 'Fighting'];

  return (
    <div className="bg-gray-900 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Mobile Filter Toggle */}
          <button 
            className="md:hidden flex items-center gap-2 text-white mb-4 bg-gray-800 py-2 px-4 rounded-md"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-5 w-5" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          {/* Filters Sidebar */}
          <div className={`w-full md:w-1/4 bg-gray-800 rounded-lg p-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Filters</h2>
              {(selectedPlatforms.length > 0 || selectedGenres.length > 0 || selectedType) && (
                <button 
                  className="text-sm text-gray-400 hover:text-white flex items-center gap-1"
                  onClick={clearFilters}
                >
                  <X className="h-4 w-4" />
                  Clear All
                </button>
              )}
            </div>
            
            {/* Storage Type Filter */}
            <div className="mb-6">
              <h3 className="text-white font-medium mb-3">Storage Type</h3>
              <div className="space-y-2">
                <button 
                  className={`flex items-center gap-2 px-3 py-2 rounded-md w-full text-left ${
                    selectedType === 'usb' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => toggleType('usb')}
                >
                  <Usb className="h-4 w-4" />
                  USB Drives
                </button>
                <button 
                  className={`flex items-center gap-2 px-3 py-2 rounded-md w-full text-left ${
                    selectedType === 'hdd' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => toggleType('hdd')}
                >
                  <HardDrive className="h-4 w-4" />
                  External Hard Drives
                </button>
              </div>
            </div>
            
            {/* Platform Filter */}
            <div className="mb-6">
              <h3 className="text-white font-medium mb-3">Platform</h3>
              <div className="space-y-2">
                {platforms.map(platform => (
                  <button 
                    key={platform}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md w-full text-left ${
                      selectedPlatforms.includes(platform) 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                    onClick={() => togglePlatform(platform)}
                  >
                    <Database className="h-4 w-4" />
                    {platform}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Genre Filter */}
            <div>
              <h3 className="text-white font-medium mb-3">Genre</h3>
              <div className="grid grid-cols-2 gap-2">
                {genres.map(genre => (
                  <button 
                    key={genre}
                    className={`px-3 py-2 rounded-md text-sm text-center ${
                      selectedGenres.includes(genre) 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                    onClick={() => toggleGenre(genre)}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="w-full md:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-white">
                Game Collections
                {selectedType === 'usb' && ' - USB Drives'}
                {selectedType === 'hdd' && ' - Hard Drives'}
              </h1>
              <p className="text-gray-400">{filteredProducts.length} products</p>
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-gray-800 rounded-lg p-8 text-center">
                <p className="text-gray-300 mb-4">No products match your current filters.</p>
                <button 
                  onClick={clearFilters}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;