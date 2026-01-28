
import React, { useState } from 'react';
import { useApp } from '../store';
import { Product, View } from '../types';

interface UserHomeProps {
  onNavigateToProduct: (product: Product) => void;
  onNavigateToView: (view: View) => void;
}

const UserHome: React.FC<UserHomeProps> = ({ onNavigateToProduct, onNavigateToView }) => {
  const { products, categories, posts, settings, currentUser, setCurrentUser, supportNotificationCount } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] overflow-hidden">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div>
          <h1 className="text-xl font-extrabold text-blue-600 tracking-tight">Nex App</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hi, {currentUser?.name}</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => onNavigateToView('OrderHistory')}
            className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-600 shadow-sm border border-gray-100 active:scale-90 transition-transform"
          >
            <i className="fa-solid fa-clock-rotate-left text-sm"></i>
          </button>
          <button 
            onClick={() => { setCurrentUser(null); onNavigateToView('Auth'); }}
            className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center text-red-600 shadow-sm border border-red-100 active:scale-90 transition-transform"
          >
            <i className="fa-solid fa-power-off text-sm"></i>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 pb-28 scrollbar-hide">
        {/* Search */}
        <div className="relative mb-8 group">
          <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"></i>
          <input 
            type="text" 
            placeholder="Search products..."
            className="w-full pl-14 pr-6 py-4 rounded-[20px] bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Discover</h3>
            <span className="h-px bg-gray-100 flex-1 ml-4"></span>
          </div>
          <div className="flex overflow-x-auto space-x-3 pb-4 scrollbar-hide -mx-1 px-1">
            <button 
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-3 rounded-2xl whitespace-nowrap text-[11px] font-black uppercase tracking-wider transition-all active:scale-95 ${!selectedCategory ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50 shadow-sm'}`}
            >
              All Items
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-6 py-3 rounded-2xl whitespace-nowrap text-[11px] font-black uppercase tracking-wider transition-all active:scale-95 ${selectedCategory === cat.name ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50 shadow-sm'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Posts */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5 px-1">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Featured</h3>
            <a href={settings.fbPageLink} target="_blank" className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
              JOIN FACEBOOK <i className="fa-solid fa-chevron-right ml-1"></i>
            </a>
          </div>
          <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide">
            {posts.map(post => (
              <div key={post.id} className="min-w-[280px] bg-white border border-gray-100 rounded-[24px] p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 mr-3">
                    <i className="fa-solid fa-bullhorn"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm leading-tight">{post.title}</h4>
                    <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">{post.date}</span>
                  </div>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed font-medium line-clamp-2">{post.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-5 px-1">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Shop Collection</h3>
            <span className="h-px bg-gray-100 flex-1 ml-4"></span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                onClick={() => onNavigateToProduct(product)}
                className="group bg-white border border-gray-100 rounded-[28px] p-4 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-full aspect-square bg-slate-50 rounded-[20px] mb-4 flex items-center justify-center text-slate-300 group-hover:bg-blue-50 group-hover:text-blue-400 transition-colors">
                    <i className="fa-solid fa-box-open text-3xl"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm line-clamp-1 mb-1">{product.name}</h4>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-[10px] font-bold text-gray-400 tracking-tighter">৳</span>
                    <span className="text-lg font-black text-blue-600">{product.price}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className={`text-[8px] px-2 py-1 rounded-md font-black uppercase tracking-widest ${product.stockStatus === 'In Stock' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {product.stockStatus}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <i className="fa-solid fa-plus text-[10px]"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[32px] border border-dashed border-gray-200">
              <i className="fa-solid fa-cloud-moon text-5xl text-gray-200 mb-4"></i>
              <p className="text-gray-400 text-sm font-bold">No results found</p>
            </div>
          )}
        </div>
      </div>

      {/* Modern Bottom Navigation with Badge */}
      <div className="fixed bottom-6 left-6 right-6 h-18 glass-card rounded-[28px] shadow-2xl flex items-center justify-around px-4 z-30">
        <div className="flex flex-col items-center justify-center text-blue-600">
          <i className="fa-solid fa-house-chimney text-lg"></i>
          <span className="text-[8px] font-black mt-1 uppercase tracking-widest">HOME</span>
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1"></div>
        </div>
        
        <button onClick={() => onNavigateToView('Support')} className="flex flex-col items-center justify-center text-gray-400 group relative active:scale-90 transition-transform">
          <div className="relative">
            <i className="fa-solid fa-headset text-lg"></i>
            {supportNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1.5 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500 border-2 border-white items-center justify-center">
                   <span className="text-[6px] text-white font-black">{supportNotificationCount}</span>
                </span>
              </span>
            )}
          </div>
          <span className="text-[8px] font-black mt-1 uppercase tracking-widest">SUPPORT</span>
        </button>

        <button onClick={() => onNavigateToView('OrderHistory')} className="flex flex-col items-center justify-center text-gray-400 group active:scale-90 transition-transform">
          <i className="fa-solid fa-box-archive text-lg"></i>
          <span className="text-[8px] font-black mt-1 uppercase tracking-widest">ORDERS</span>
        </button>
      </div>
    </div>
  );
};

export default UserHome;
