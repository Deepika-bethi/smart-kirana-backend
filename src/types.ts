export type UserRole = 'shopkeeper' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  picture?: string;
  googleId?: string;
}

export interface Product {
  id: string;
  name: string;
  nameHi?: string;
  price: number;
  quantity: number;
  category: string;
  expiryDate?: string;
  barcode?: string;
  image?: string;
  salesCount: number;
}

export interface TransactionItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Transaction {
  id: string;
  userId: string;
  customerName: string;
  items: TransactionItem[];
  totalAmount: number;
  tax: number;
  date: string;
}
