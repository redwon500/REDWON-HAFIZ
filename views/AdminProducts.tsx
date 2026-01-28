
import React, { useState } from 'react';
import { useApp } from '../store';
import { View, Product } from '../types';

interface AdminProductsProps {
  setView: (v: View) => void;
}

const AdminProducts: React.FC<AdminProductsProps> = ({ setView }) => {
  const { products, setProducts, categories } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');
  const [link, setLink] = useState('');
  const [cat, setCat] = useState('');
  const [stock, setStock] = useState<'In Stock' | 'Out of Stock'>('In Stock');

  const saveProduct = () => {
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...p, name, price: Number(price), description: desc, link, category: cat, stockStatus: stock } : p));
    } else {
      const newProd: Product = {
        id: 'P' + Math.random().toString(36).substr(2, 5).toUpperCase(),
        name, price: Number(price), description: desc, link, category: cat, stockStatus: stock
      };
      setProducts([newProd, ...products]);
    }
    resetForm();
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    setPrice(p.price.toString());
    setDesc(p.description);
    setLink(p.link);
    setCat(p.category);
    setStock(p.stockStatus);
    setShowAdd(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setPrice('');
    setDesc('');
    setLink('');
    setCat('');
    setStock('In Stock');
    setShowAdd(false);
  };

  const deleteProduct = (id: string) => {
    if (window.confirm('Remove this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => setView('AdminDashboard')} className="mr-4 text-gray-400">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Inventory</h1>
        </div>
        {!showAdd && (
          <button onClick={() => setShowAdd(true)} className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
            <i className="fa-solid fa-plus"></i>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {showAdd ? (
          <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
            <h3 className="font-bold text-gray-800">{editingId ? 'Edit Product' : 'New Product'}</h3>
            <input type="text" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
            <input type="number" placeholder="Price (৳)" value={price} onChange={e => setPrice(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
            <textarea placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm h-24" />
            <input type="url" placeholder="Direct Product Link" value={link} onChange={e => setLink(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
            <div className="grid grid-cols-2 gap-4">
              <select value={cat} onChange={e => setCat(e.target.value)} className="px-4 py-2 border rounded-xl text-sm">
                <option value="">Category</option>
                {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <select value={stock} onChange={e => setStock(e.target.value as any)} className="px-4 py-2 border rounded-xl text-sm">
                <option value="In Stock">In Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
            <div className="flex space-x-3 pt-2">
              <button onClick={saveProduct} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">SAVE</button>
              <button onClick={resetForm} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold">CANCEL</button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {products.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-2xl border flex items-center shadow-sm">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-gray-300 mr-4 border">
                  <i className="fa-solid fa-cube"></i>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{p.name}</h4>
                  <p className="text-blue-600 text-xs font-bold">৳{p.price}</p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => startEdit(p)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <i className="fa-solid fa-pen text-[10px]"></i>
                  </button>
                  <button onClick={() => deleteProduct(p.id)} className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                    <i className="fa-solid fa-trash text-[10px]"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
