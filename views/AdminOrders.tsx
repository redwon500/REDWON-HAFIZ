
import React from 'react';
import { useApp } from '../store';
import { View, OrderStatus } from '../types';

interface AdminOrdersProps {
  setView: (v: View) => void;
}

const AdminOrders: React.FC<AdminOrdersProps> = ({ setView }) => {
  const { orders, setOrders } = useApp();

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  const deleteOrder = (id: string) => {
    if (window.confirm('Delete this order permanently?')) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="bg-white border-b px-6 py-4 flex items-center">
        <button onClick={() => setView('AdminDashboard')} className="mr-4 text-gray-400">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-bold text-gray-800">Order Management</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {orders.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No orders placed yet.</div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-white border rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-gray-800">#{order.id}</h4>
                  <p className="text-xs text-blue-600 font-medium">{order.userName}</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-gray-400 font-bold mb-1">{order.orderDate}</span>
                  <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                    order.status === 'Confirmed' ? 'bg-blue-100 text-blue-600' :
                    order.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {order.status}
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-600 mb-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <p className="font-bold text-gray-700 mb-1">Items:</p>
                {order.products.map((p, i) => (
                  <p key={i}>{p.name} x {p.quantity}</p>
                ))}
                <p className="font-bold text-gray-700 mt-2">Address:</p>
                <p className="text-gray-500">{order.address}</p>
                <p className="text-gray-500">{order.mobile}</p>
              </div>

              <div className="flex items-center justify-between gap-2 mt-4">
                <div className="flex gap-1 overflow-x-auto pb-1">
                  {(['Pending', 'Confirmed', 'Delivered', 'Cancelled'] as OrderStatus[]).map(status => (
                    <button 
                      key={status}
                      onClick={() => updateStatus(order.id, status)}
                      className={`px-2 py-1 rounded text-[8px] font-black uppercase transition-colors ${
                        order.status === status ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => deleteOrder(order.id)}
                  className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                >
                  <i className="fa-solid fa-trash-can text-xs"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
