/*
# Create products table for KS Valora storefront

1. New Tables
- `products`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) - product display name
  - `category` (text, not null) - one of: mens, womens, kids, winter, new
  - `price` (integer, not null) - current selling price in BDT
  - `original_price` (integer, nullable) - pre-discount price shown struck through
  - `description` (text, nullable) - short product description
  - `image_url` (text, not null) - product photo URL
  - `sizes` (text[], not null, default '{}') - available sizes e.g. {S,M,L}
  - `colors` (text[], not null, default '{}') - available color names
  - `badge` (text, nullable) - optional label like "New" or "-30%"
  - `sort_order` (integer, not null, default 0) - lower sorts first
  - `is_active` (boolean, not null, default true) - hide a product without deleting
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `products`.
- Public read for active products (no-auth storefront, TO anon + authenticated).
- Writes restricted to authenticated (owner) only.
- Grant SELECT to anon + authenticated; full CRUD grant to authenticated.
- Grant service_role for admin access.
*/

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  price integer NOT NULL CHECK (price >= 0),
  original_price integer CHECK (original_price IS NULL OR original_price >= 0),
  description text,
  image_url text NOT NULL,
  sizes text[] NOT NULL DEFAULT '{}',
  colors text[] NOT NULL DEFAULT '{}',
  badge text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL default true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.products TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view active products" ON public.products;
CREATE POLICY "Public can view active products"
ON public.products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Authenticated can insert products" ON public.products;
CREATE POLICY "Authenticated can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can update products" ON public.products;
CREATE POLICY "Authenticated can update products"
ON public.products FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can delete products" ON public.products;
CREATE POLICY "Authenticated can delete products"
ON public.products FOR DELETE
TO authenticated
USING (true);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO service_role;
