import { BaseEntity } from './base';

export interface User extends BaseEntity {
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
}

export interface Product extends BaseEntity {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
}
