import { BaseEntity } from './base';

export interface Expert extends BaseEntity {
  email: string;
  name: string;
  avatar?: string;
  role: 'expert' | 'owner';
}

export interface Product extends BaseEntity {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
}
