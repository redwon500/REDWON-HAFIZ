
import React, { useState, useEffect } from 'react';
import { useApp } from '../store';
import { Product, Order } from '../types';

interface CheckoutProps {
  onBack: () => void;
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack, onSuccess }) => {
  const { currentUser, settings, orders, setOrders } = useApp();
  const [checkoutItem, setCheckoutItem] = useState<{product: Product, quantity: number} | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [name, setName] = useState(currentUser?.name || '');
  const [mobile, setMobile] = useState(currentUser?.mobile || '');
  const [division, setDivision] = useState(currentUser?.division || '');
  const [district, setDistrict] = useState(currentUser?.district || '');
  const [upazila, setUpazila] = useState(currentUser?.upazila || '');
  const [village, setVillage] = useState(currentUser?.village || '');

  useEffect(() => {
    const saved = sessionStorage.getItem('nex_pending_checkout');
    if (saved) setCheckoutItem(JSON.parse(saved));
  }, []);

  if (!checkoutItem) return null;

  const subtotal = checkoutItem.product.price * checkoutItem.quantity;
  const deliveryFee = 60;
  const total = subtotal + deliveryFee;

  const handleConfirmOrder = () => {
    const orderId = 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    const newOrder: Order = {
      id: orderId,
      userId: currentUser?.id || 'guest',
      userName: name,
      mobile: mobile,
      address: `${village}, ${upazila}, ${district}, ${division}`,
      products: [{
        productId: checkoutItem.product.id,
        name: checkoutItem.product.name,
        price: checkoutItem.product.price,
        quantity: checkoutItem.quantity
      }],
      totalAmount: total,
      status: 'Pending',
      orderDate: new Date().toLocaleDateString()
    };

    setOrders([newOrder, ...orders]);
    sessionStorage.removeItem('nex_pending_checkout');
    alert(`Order Placed! Your ID: ${orderId}`);
    onSuccess();
  };

  const selectedDivisionObj = settings.divisions.find(d => d.name === division);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-6 py-4 flex items-center sticky top-0 bg-white border-b z-10">
        <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 mr-4">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-lg font-bold text-gray-800">Checkout</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Order Summary */}
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 text-sm">Order Summary</h3>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-gray-300 border">
                <i className="fa-solid fa-box"></i>
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm line-clamp-1">{checkoutItem.product.name}</p>
                <p className="text-xs text-gray-500">Qty: {checkoutItem.quantity}</p>
              </div>
            </div>
            <p className="font-bold text-gray-800">৳{subtotal}</p>
          </div>
          <div className="border-t border-dashed border-gray-200 pt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-800">৳{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Delivery Fee</span>
              <span className="text-gray-800">৳{deliveryFee}</span>
            </div>
            <div className="flex justify-between text-base font-bold pt-1">
              <span className="text-gray-800">Total</span>
              <span className="text-blue-600">৳{total}</span>
            </div>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 text-sm">Shipping Information</h3>
            <button 
              onClick={() => setIsEditing(!isEditing)} 
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              {isEditing ? 'Cancel' : 'Modify Info'}
            </button>
          </div>

          {!isEditing ? (
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <i className="fa-solid fa-user text-gray-400 mt-1"></i>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Receiver Name</p>
                  <p className="text-sm font-semibold text-gray-800">{name}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fa-solid fa-phone text-gray-400 mt-1"></i>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Mobile Number</p>
                  <p className="text-sm font-semibold text-gray-800">{mobile}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fa-solid fa-location-dot text-gray-400 mt-1"></i>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Shipping Address</p>
                  <p className="text-sm font-semibold text-gray-800">
                    {village}, {upazila}, {district}, {division}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-sm" placeholder="Full Name" />
              <input type="tel" value={mobile} onChange={e => setMobile(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-sm" placeholder="Mobile" />
              <div className="grid grid-cols-2 gap-2">
                <select value={division} onChange={e => { setDivision(e.target.value); setDistrict(''); }} className="px-3 py-2 rounded-lg border text-sm">
                  <option value="">Division</option>
                  {settings.divisions.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
                </select>
                <select value={district} onChange={e => setDistrict(e.target.value)} className="px-3 py-2 rounded-lg border text-sm">
                  <option value="">District</option>
                  {selectedDivisionObj?.districts.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              </div>
              <input type="text" value={upazila} onChange={e => setUpazila(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-sm" placeholder="Upazila" />
              <input type="text" value={village} onChange={e => setVillage(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-sm" placeholder="Village" />
            </div>
          )}
        </div>

        {/* Payment */}
        <div className="bg-white rounded-2xl p-4 border border-blue-100 bg-blue-50/30">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px]">
              <i className="fa-solid fa-check"></i>
            </div>
            <h3 className="font-bold text-gray-800 text-sm">Payment Method</h3>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-blue-600 rounded-xl bg-white">
            <div className="flex items-center space-x-3">
              <i className="fa-solid fa-money-bill-wave text-blue-600"></i>
              <span className="font-bold text-gray-800">Cash on Delivery</span>
            </div>
            <i className="fa-solid fa-circle-check text-blue-600 text-xl"></i>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t">
        <button 
          onClick={handleConfirmOrder}
          className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-100 flex items-center justify-center space-x-3 hover:bg-green-700 transition-colors"
        >
          <span>CONFIRM ORDER</span>
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Checkout;
