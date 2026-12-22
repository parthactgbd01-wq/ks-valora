export type Category = 'mens' | 'womens' | 'kids' | 'winter' | 'new';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  original_price: number | null;
  description: string | null;
  image_url: string;
  image_urls: string[];
  sizes: string[];
  colors: string[];
  badge: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}
