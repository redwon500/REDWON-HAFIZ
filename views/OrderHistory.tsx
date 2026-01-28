
import React from 'react';
import { useApp } from '../store';

interface OrderHistoryProps {
  onBack: () => void;
}

const OrderHistory: React.FC<OrderHistoryProps> = ({ onBack }) => {
  const { orders, currentUser } = useApp();
  const userOrders = orders.filter(o => o.userId === currentUser?.id);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-6 py-4 flex items-center sticky top-0 bg-white border-b z-10">
        <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 mr-4">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-lg font-bold text-gray-800">Order History</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {userOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <i className="fa-solid fa-box-open text-6xl mb-4 text-gray-100"></i>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (
          userOrders.map(order => (
            <div key={order.id} className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{order.orderDate}</span>
                  <h4 className="font-bold text-gray-800">#{order.id}</h4>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                  order.status === 'Confirmed' ? 'bg-blue-100 text-blue-600' :
                  order.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {order.status}
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                {order.products.map((p, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{p.name} <span className="text-gray-400">x{p.quantity}</span></span>
                    <span className="font-semibold">৳{p.price * p.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed pt-4 flex justify-between items-center">
                <span className="text-sm font-bold text-gray-800">Total Paid</span>
                <span className="text-lg font-black text-blue-600">৳{order.totalAmount}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
