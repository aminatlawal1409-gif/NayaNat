export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  shortDescription: string;
  ingredients?: string[];
  benefits?: string[];
  howToUse?: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
  sizes?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  image?: string;
  product?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  authorImage?: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export interface WellnessArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  tips?: string[];
}

export interface NavLink {
  label: string;
  path: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface NewsletterFormData {
  email: string;
}
