
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailsProps {
  product: Product | null;
  onBack: () => void;
  onNavigateToCheckout: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onBack, onNavigateToCheckout }) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleCheckout = () => {
    // Store cart in local temp storage for checkout
    sessionStorage.setItem('nex_pending_checkout', JSON.stringify({
      product,
      quantity
    }));
    onNavigateToCheckout();
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-6 py-4 flex items-center sticky top-0 bg-white border-b z-10">
        <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 mr-4">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-lg font-bold text-gray-800">Product Details</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="w-full aspect-square bg-gray-50 rounded-3xl mb-8 flex items-center justify-center text-gray-200 border-4 border-dashed border-gray-100">
          <div className="text-center">
            <i className="fa-solid fa-image text-7xl mb-4"></i>
            <p className="text-gray-400 text-sm font-medium">Detailed info in link below</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {product.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${product.stockStatus === 'In Stock' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {product.stockStatus}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
        <p className="text-3xl font-black text-blue-600 mb-6">৳{product.price}</p>

        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-2 text-sm">Product Source</h3>
            <a 
              href={product.link} 
              target="_blank" 
              className="text-blue-600 text-xs font-medium break-all hover:underline flex items-center"
            >
              <i className="fa-solid fa-link mr-2"></i>
              {product.link}
            </a>
          </div>

          <div className="flex items-center justify-between bg-white border p-4 rounded-2xl">
            <span className="font-bold text-gray-800">Quantity</span>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50"
              >
                <i className="fa-solid fa-minus"></i>
              </button>
              <span className="font-bold text-lg w-6 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50"
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t sticky bottom-0">
        <button 
          onClick={handleCheckout}
          disabled={product.stockStatus === 'Out of Stock'}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 flex items-center justify-center space-x-3 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="fa-solid fa-cart-shopping"></i>
          <span>BUY NOW (৳{product.price * quantity})</span>
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
