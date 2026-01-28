
import { AppSettings, Category, Product, Post } from './types';

export const INITIAL_SETTINGS: AppSettings = {
  fbPageLink: 'https://www.facebook.com/profile.php?id=61586983742202',
  teamLeadLink: 'https://www.facebook.com/profile.php?id=61586663147817',
  customerCareLinks: [
    'https://www.facebook.com/profile.php?id=61568645266589',
    'https://www.facebook.com/profile.php?id=61569345085719',
    'https://www.facebook.com/profile.php?id=61568928809347',
    'https://www.facebook.com/profile.php?id=61568579649857'
  ],
  contactPhone: '+8801823258617',
  divisions: [
    { name: 'Dhaka', districts: ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail'] },
    { name: 'Chattogram', districts: ['Chattogram', 'Cox\'s Bazar', 'Cumilla', 'Feni'] },
    { name: 'Rajshahi', districts: ['Rajshahi', 'Bogra', 'Pabna', 'Naogaon'] },
    { name: 'Khulna', districts: ['Khulna', 'Jashore', 'Satkhira', 'Kushtia'] },
    { name: 'Barishal', districts: ['Barishal', 'Bhola', 'Patuakhali', 'Pirojpur'] },
    { name: 'Sylhet', districts: ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'] },
    { name: 'Rangpur', districts: ['Rangpur', 'Dinajpur', 'Kurigram', 'Gaibandha'] },
    { name: 'Mymensingh', districts: ['Mymensingh', 'Jamalpur', 'Netrokona', 'Sherpur'] }
  ]
};

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics' },
  { id: '2', name: 'Clothing' },
  { id: '3', name: 'Home Appliances' },
  { id: '4', name: 'Accessories' }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Pro Wireless Headphones',
    price: 1200,
    description: 'High-quality wireless headphones with noise cancellation and 40-hour battery life.',
    stockStatus: 'In Stock',
    link: 'https://example.com/product/1',
    category: 'Electronics'
  },
  {
    id: 'p2',
    name: 'Smart Watch Gen 5',
    price: 3500,
    description: 'Modern smartwatch with heart rate monitoring, GPS, and water resistance.',
    stockStatus: 'In Stock',
    link: 'https://example.com/product/2',
    category: 'Electronics'
  }
];

export const INITIAL_POSTS: Post[] = [
  { id: '1', title: 'Welcome to Nex App', content: 'Explore our latest collection of premium products. Best deals guaranteed!', date: '2023-10-27' },
  { id: '2', title: 'New Arrival: Summer Collection', content: 'Our new summer clothing line is now live. Check out the latest trends!', date: '2023-10-28' }
];
