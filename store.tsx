
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, Order, Category, Post, AppSettings } from './types';
import { INITIAL_SETTINGS, INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_POSTS } from './constants';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  supportNotificationCount: number;
  setSupportNotificationCount: (count: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('nex_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('nex_users');
    const admin: User = {
      id: 'admin-id',
      name: 'Admin User',
      mobile: '01700000000',
      email: 'admin@nex.com',
      password: '123456',
      division: 'Dhaka',
      district: 'Dhaka',
      upazila: 'Main',
      village: 'Admin Villa',
      isBlocked: false,
      isAdmin: true
    };
    return saved ? JSON.parse(saved) : [admin];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('nex_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nex_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('nex_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('nex_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('nex_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [supportNotificationCount, setSupportNotificationCount] = useState<number>(2);

  useEffect(() => {
    localStorage.setItem('nex_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('nex_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('nex_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('nex_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('nex_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('nex_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('nex_settings', JSON.stringify(settings));
  }, [settings]);

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser,
      products, setProducts,
      orders, setOrders,
      categories, setCategories,
      posts, setPosts,
      settings, setSettings,
      users, setUsers,
      supportNotificationCount, setSupportNotificationCount
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
