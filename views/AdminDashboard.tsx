
import React from 'react';
import { useApp } from '../store';
import { View } from '../types';

interface AdminDashboardProps {
  setView: (v: View) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ setView }) => {
  const { setCurrentUser, orders, users, products } = useApp();

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: 'fa-shopping-cart', color: 'bg-blue-500', view: 'AdminOrders' },
    { label: 'Total Users', value: users.length, icon: 'fa-users', color: 'bg-purple-500', view: 'AdminUsers' },
    { label: 'Products', value: products.length, icon: 'fa-box', color: 'bg-green-500', view: 'AdminProducts' },
    { label: 'System Posts', value: 2, icon: 'fa-newspaper', color: 'bg-orange-500', view: 'AdminPosts' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-red-600">Admin Control</h1>
        <button 
          onClick={() => { setCurrentUser(null); setView('Auth'); }}
          className="text-xs font-bold text-gray-500 flex items-center"
        >
          LOGOUT <i className="fa-solid fa-right-from-bracket ml-2"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Hello, Master</h2>
          <p className="text-gray-500 text-sm">Every aspect of the app is at your fingertips.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <button 
              key={i}
              onClick={() => setView(stat.view as View)}
              className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-start hover:border-blue-200 transition-all text-left group"
            >
              <div className={`${stat.color} w-10 h-10 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-gray-100`}>
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
              <span className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors">{stat.value}</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{stat.label}</span>
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Management Modules</h3>
          <div className="grid grid-cols-1 gap-3">
            <button onClick={() => setView('AdminOrders')} className="flex items-center p-4 bg-white border rounded-2xl hover:bg-blue-50 transition-colors group">
              <i className="fa-solid fa-receipt text-blue-500 w-8"></i>
              <span className="flex-1 font-bold text-gray-700 text-left">Manage Orders</span>
              <i className="fa-solid fa-chevron-right text-gray-300 group-hover:translate-x-1 transition-transform"></i>
            </button>
            <button onClick={() => setView('AdminProducts')} className="flex items-center p-4 bg-white border rounded-2xl hover:bg-green-50 transition-colors group">
              <i className="fa-solid fa-box-open text-green-500 w-8"></i>
              <span className="flex-1 font-bold text-gray-700 text-left">Inventory & Catalog</span>
              <i className="fa-solid fa-chevron-right text-gray-300 group-hover:translate-x-1 transition-transform"></i>
            </button>
            <button onClick={() => setView('AdminUsers')} className="flex items-center p-4 bg-white border rounded-2xl hover:bg-purple-50 transition-colors group">
              <i className="fa-solid fa-users-gear text-purple-500 w-8"></i>
              <span className="flex-1 font-bold text-gray-700 text-left">User Management</span>
              <i className="fa-solid fa-chevron-right text-gray-300 group-hover:translate-x-1 transition-transform"></i>
            </button>
            <button onClick={() => setView('AdminPosts')} className="flex items-center p-4 bg-white border rounded-2xl hover:bg-orange-50 transition-colors group">
              <i className="fa-solid fa-bullhorn text-orange-500 w-8"></i>
              <span className="flex-1 font-bold text-gray-700 text-left">Announcement Feed</span>
              <i className="fa-solid fa-chevron-right text-gray-300 group-hover:translate-x-1 transition-transform"></i>
            </button>
            <button onClick={() => setView('AdminSettings')} className="flex items-center p-4 bg-white border rounded-2xl hover:bg-gray-100 transition-colors group">
              <i className="fa-solid fa-gears text-gray-500 w-8"></i>
              <span className="flex-1 font-bold text-gray-700 text-left">System Settings</span>
              <i className="fa-solid fa-chevron-right text-gray-300 group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
