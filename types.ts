
export type OrderStatus = 'Pending' | 'Confirmed' | 'Delivered' | 'Cancelled';

export interface User {
  id: string;
  name: string;
  mobile: string;
  email: string;
  password: string;
  division: string;
  district: string;
  upazila: string;
  village: string;
  isBlocked: boolean;
  isAdmin?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  stockStatus: 'In Stock' | 'Out of Stock';
  link: string;
  category: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  mobile: string;
  address: string;
  products: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: OrderStatus;
  orderDate: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface AppSettings {
  fbPageLink: string;
  teamLeadLink: string;
  customerCareLinks: string[];
  contactPhone: string;
  divisions: {
    name: string;
    districts: string[];
  }[];
}

export type View = 'Splash' | 'Auth' | 'Home' | 'ProductDetails' | 'Checkout' | 'OrderHistory' | 'Support' | 'AiChat' | 'AdminDashboard' | 'AdminOrders' | 'AdminProducts' | 'AdminUsers' | 'AdminSettings' | 'AdminPosts';
