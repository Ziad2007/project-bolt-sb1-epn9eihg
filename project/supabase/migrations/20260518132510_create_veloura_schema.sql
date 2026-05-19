/*
  # Create Veloura Luxury Fashion Ecommerce Schema

  1. New Tables
    - `categories` - Product categories (e.g., Dresses, Bags, Shoes)
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `slug` (text, unique)
      - `description` (text)
      - `image_url` (text)
      - `created_at` (timestamptz)

    - `products` - Fashion products
      - `id` (uuid, primary key)
      - `name` (text)
      - `slug` (text, unique)
      - `description` (text)
      - `price` (numeric)
      - `original_price` (numeric, nullable)
      - `image_url` (text)
      - `gallery_urls` (text array)
      - `category_id` (uuid, FK to categories)
      - `is_featured` (boolean)
      - `is_new` (boolean)
      - `sizes` (text array)
      - `colors` (text array)
      - `rating` (numeric)
      - `review_count` (integer)
      - `created_at` (timestamptz)

    - `reviews` - Product reviews and testimonials
      - `id` (uuid, primary key)
      - `product_id` (uuid, FK to products)
      - `author_name` (text)
      - `rating` (integer)
      - `comment` (text)
      - `created_at` (timestamptz)

    - `cart_items` - Shopping cart items
      - `id` (uuid, primary key)
      - `session_id` (uuid)
      - `product_id` (uuid, FK to products)
      - `size` (text)
      - `color` (text)
      - `quantity` (integer)
      - `created_at` (timestamptz)

    - `wishlist_items` - Wishlist items
      - `id` (uuid, primary key)
      - `session_id` (uuid)
      - `product_id` (uuid, FK to products)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Categories and products: public read access
    - Reviews: public read, authenticated insert
    - Cart and wishlist: session-based access using auth.uid()

  3. Indexes
    - products by category, featured, new
    - cart_items and wishlist_items by session_id
*/

-- Categories
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Products
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  price numeric NOT NULL,
  original_price numeric,
  image_url text DEFAULT '',
  gallery_urls text[] DEFAULT '{}',
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  sizes text[] DEFAULT '{}',
  colors text[] DEFAULT '{}',
  rating numeric DEFAULT 0,
  review_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  author_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Cart Items
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  size text DEFAULT '',
  color text DEFAULT '',
  quantity integer DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now()
);

-- Wishlist Items
CREATE TABLE IF NOT EXISTS wishlist_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_products_new ON products(is_new) WHERE is_new = true;
CREATE INDEX IF NOT EXISTS idx_cart_items_session ON cart_items(session_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_items_session ON wishlist_items(session_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist_items ENABLE ROW LEVEL SECURITY;

-- Categories: public read
CREATE POLICY "Public can view categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (true);

-- Products: public read
CREATE POLICY "Public can view products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

-- Reviews: public read, authenticated insert
CREATE POLICY "Public can view reviews"
  ON reviews FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can create reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Cart items: session-based access
CREATE POLICY "Users can view own cart items"
  ON cart_items FOR SELECT
  TO anon, authenticated
  USING (session_id = auth.uid());

CREATE POLICY "Users can add to own cart"
  ON cart_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (session_id = auth.uid());

CREATE POLICY "Users can update own cart items"
  ON cart_items FOR UPDATE
  TO anon, authenticated
  USING (session_id = auth.uid())
  WITH CHECK (session_id = auth.uid());

CREATE POLICY "Users can delete own cart items"
  ON cart_items FOR DELETE
  TO anon, authenticated
  USING (session_id = auth.uid());

-- Wishlist items: session-based access
CREATE POLICY "Users can view own wishlist items"
  ON wishlist_items FOR SELECT
  TO anon, authenticated
  USING (session_id = auth.uid());

CREATE POLICY "Users can add to own wishlist"
  ON wishlist_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (session_id = auth.uid());

CREATE POLICY "Users can delete own wishlist items"
  ON wishlist_items FOR DELETE
  TO anon, authenticated
  USING (session_id = auth.uid());
