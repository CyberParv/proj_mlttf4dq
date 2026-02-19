export interface NavItem {
  label: string;
  href: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  productCount: number;
  description?: string;
}

export interface Product {
  name: string;
  slug?: string;
  price: number;
  originalPrice?: number | null;
  image: string;
  category: string;
  badge?: string | null;
  rating?: number;
  reviews?: number;
}

export interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  product?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}
