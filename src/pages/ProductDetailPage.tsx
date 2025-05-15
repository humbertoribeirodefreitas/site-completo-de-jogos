import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { useCart } from '../context/CartContext';
import { HardDrive, ShoppingCart, Check, ChevronRight, Usb, Database, Tag } from 'lucide-react';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();
  
  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-900 pt-24 flex items-center justify-center">
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl text-white font-bold mb-4">Product Not Found</h2>
          <p className="text-gray-400 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link
            to="/products"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-purple-400 transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <Link to="/products" className="hover:text-purple-400 transition-colors">Products</Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <span className="text-gray-500">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-gray-800 rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-2xl font-bold text-purple-400">${product.price.toFixed(2)}</span>
              {product.featured && (
                <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-md">
                  Featured
                </span>
              )}
            </div>

            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-4 flex items-center">
                  {product.storageType === 'usb' ? (
                    <Usb className="h-5 w-5 text-purple-400 mr-3" />
                  ) : (
                    <HardDrive className="h-5 w-5 text-purple-400 mr-3" />
                  )}
                  <div>
                    <div className="text-gray-400 text-sm">Storage Type</div>
                    <div className="text-white font-medium">
                      {product.storageType === 'usb' ? 'USB Drive' : 'External HDD'}
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4 flex items-center">
                  <Database className="h-5 w-5 text-purple-400 mr-3" />
                  <div>
                    <div className="text-gray-400 text-sm">Capacity</div>
                    <div className="text-white font-medium">{product.capacity}</div>
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4 flex items-center">
                  <Tag className="h-5 w-5 text-purple-400 mr-3" />
                  <div>
                    <div className="text-gray-400 text-sm">Platforms</div>
                    <div className="text-white font-medium">
                      {product.platform?.join(', ') || 'All Platforms'}
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4 flex items-center">
                  <Database className="h-5 w-5 text-purple-400 mr-3" />
                  <div>
                    <div className="text-gray-400 text-sm">Game Count</div>
                    <div className="text-white font-medium">{product.gameCount} Games</div>
                  </div>
                </div>
              </div>

              {/* Genres */}
              {product.genres && product.genres.length > 0 && (
                <div>
                  <h3 className="text-white font-medium mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.genres.map(genre => (
                      <span 
                        key={genre} 
                        className="bg-gray-800 text-gray-300 px-3 py-1 rounded-md text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Add to Cart */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <button
                    onClick={decreaseQuantity}
                    className="bg-gray-800 text-white w-10 h-10 flex items-center justify-center rounded-l-md border-r border-gray-700"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    className="bg-gray-800 text-white w-16 h-10 text-center focus:outline-none"
                  />
                  <button
                    onClick={increaseQuantity}
                    className="bg-gray-800 text-white w-10 h-10 flex items-center justify-center rounded-r-md border-l border-gray-700"
                  >
                    +
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3 px-6 rounded-md font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                    addedToCart 
                      ? 'bg-green-600 hover:bg-green-700 text-white' 
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white'
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <Check className="h-5 w-5" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;