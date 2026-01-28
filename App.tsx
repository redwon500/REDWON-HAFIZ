
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './store';
import { View, Product } from './types';
import UserHome from './views/UserHome';
import ProductDetails from './views/ProductDetails';
import Checkout from './views/Checkout';
import OrderHistory from './views/OrderHistory';
import Support from './views/Support';
import AiChat from './views/AiChat';
import AuthView from './views/AuthView';
import AdminDashboard from './views/AdminDashboard';
import AdminOrders from './views/AdminOrders';
import AdminProducts from './views/AdminProducts';
import AdminUsers from './views/AdminUsers';
import AdminSettings from './views/AdminSettings';
import AdminPosts from './views/AdminPosts';

const AppContent: React.FC = () => {
  const { currentUser } = useApp();
  const [view, setView] = useState<View>('Splash');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (view === 'Splash') {
      const timer = setTimeout(() => {
        if (currentUser) {
          setView(currentUser.isAdmin ? 'AdminDashboard' : 'Home');
        } else {
          setView('Auth');
        }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [view, currentUser]);

  if (view === 'Splash') {
    return (
      <div className="fixed inset-0 bg-blue-600 flex flex-col items-center justify-center z-50">
        <div className="bg-white p-6 rounded-full shadow-2xl mb-6">
          <i className="fa-solid fa-bolt-lightning text-6xl text-blue-600"></i>
        </div>
        <h1 className="text-4xl font-bold text-white tracking-wider">NEX APP</h1>
        <p className="text-blue-100 mt-2">Next Gen E-Commerce</p>
        <div className="mt-12 flex space-x-2">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce delay-100"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    );
  }

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('ProductDetails');
  };

  const renderView = () => {
    switch (view) {
      case 'Auth': return <AuthView onAuthSuccess={() => setView('Home')} />;
      case 'Home': return <UserHome onNavigateToProduct={navigateToProduct} onNavigateToView={setView} />;
      case 'ProductDetails': return <ProductDetails product={selectedProduct} onBack={() => setView('Home')} onNavigateToCheckout={() => setView('Checkout')} />;
      case 'Checkout': return <Checkout onBack={() => setView('ProductDetails')} onSuccess={() => setView('OrderHistory')} />;
      case 'OrderHistory': return <OrderHistory onBack={() => setView('Home')} />;
      case 'Support': return <Support onBack={() => setView('Home')} onNavigateToAi={() => setView('AiChat')} />;
      case 'AiChat': return <AiChat onBack={() => setView('Support')} />;
      
      // Admin Views
      case 'AdminDashboard': return <AdminDashboard setView={setView} />;
      case 'AdminOrders': return <AdminOrders setView={setView} />;
      case 'AdminProducts': return <AdminProducts setView={setView} />;
      case 'AdminUsers': return <AdminUsers setView={setView} />;
      case 'AdminSettings': return <AdminSettings setView={setView} />;
      case 'AdminPosts': return <AdminPosts setView={setView} />;
      
      default: return <UserHome onNavigateToProduct={navigateToProduct} onNavigateToView={setView} />;
    }
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto bg-white shadow-xl flex flex-col relative overflow-hidden">
      {renderView()}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
