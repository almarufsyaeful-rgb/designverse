export type UserRole = "guest" | "buyer" | "designer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
}

export interface AIFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'active' | 'beta' | 'coming_soon';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  designerId: string;
  designerName: string;
  designerAvatar: string;
  thumbnail: string;
  images: string[];
  category: string;
  tags: string[];
  rating: number;
  reviewsCount: number;
  sales: number;
  createdAt: string;
  format: string; // e.g., PSD, FIG, MP4
  fileSize: string;
  aiScore: number; // 0-100 quality score
}

export interface CartItem {
  product: Product;
  quantity: number;
}
