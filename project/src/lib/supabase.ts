import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  original_price: number | null;
  image_url: string;
  gallery_urls: string[];
  category_id: string;
  is_featured: boolean;
  is_new: boolean;
  sizes: string[];
  colors: string[];
  rating: number;
  review_count: number;
  created_at: string;
  categories?: Category;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  created_at: string;
};

export type Review = {
  id: string;
  product_id: string;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type CartItem = {
  id: string;
  session_id: string;
  product_id: string;
  size: string;
  color: string;
  quantity: number;
  created_at: string;
  products?: Product;
};

export type WishlistItem = {
  id: string;
  session_id: string;
  product_id: string;
  created_at: string;
  products?: Product;
};
