export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  category: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Booking {
  id: number;
  userId: number;
  productId: number;
  date: string;
  time: string;
}