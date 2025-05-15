import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, HardDrive, Usb } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] border border-gray-800">
        <div className="h-48 sm:h-64 overflow-hidden relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.featured && (
            <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-md">
              Featured
            </div>
          )}
          <div className="absolute top-2 right-2 bg-gray-900 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
            {product.storageType === 'usb' ? (
              <Usb className="h-3 w-3" />
            ) : (
              <HardDrive className="h-3 w-3" />
            )}
            {product.capacity}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-purple-400 transition-colors duration-200">
            {product.name}
          </h3>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-sm">
              {product.gameCount} Games
            </span>
            <span className="text-purple-400 font-bold">${product.price.toFixed(2)}</span>
          </div>
          <p className="text-gray-400 text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 rounded-md flex items-center justify-center space-x-2 transition-all duration-300 hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;