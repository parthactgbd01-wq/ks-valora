/*
# Restrict KS Valora product management to two owner emails

1. New Tables
- `public.product_admin_allowlist`
  - `email` (text, primary key) - one of the approved owner email addresses, stored lowercase.
  - `is_active` (boolean, default true) - allows access to be disabled without deleting the record.
  - `created_at` (timestamptz, default now()) - when the allowlist entry was created.
- Seeded owner emails:
  - `parthactgbd01@gmail.com`
  - `kazisagor135@gmail.com`

2. New Function
- `public.is_product_admin()` returns whether the signed-in user's verified auth email is an active allowlist entry.
- Runs with a fixed search path and is not callable by anonymous users.

3. Modified Security
- Product read/write policies now require `is_product_admin()` for authenticated access.
- Product image upload, update, and delete policies now require `is_product_admin()`.
- Anonymous visitors retain read-only access to active products and public catalog images.
- The allowlist table exposes only the signed-in user's own active entry to authenticated clients.

4. Important Notes
- These two email addresses can use the Manage Products panel; all other email addresses are denied even if they create a normal Supabase account.
- Passwords are handled by Supabase Auth and are not stored in this migration.
- Existing products and images are preserved.
*/

CREATE TABLE IF NOT EXISTS public.product_admin_allowlist (
  email text PRIMARY KEY CHECK (email = lower(email)),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.product_admin_allowlist ENABLE ROW LEVEL SECURITY;

INSERT INTO public.product_admin_allowlist (email)
VALUES
  ('parthactgbd01@gmail.com'),
  ('kazisagor135@gmail.com')
ON CONFLICT (email) DO UPDATE
SET is_active = true;

REVOKE ALL ON public.product_admin_allowlist FROM anon, authenticated;
GRANT SELECT ON public.product_admin_allowlist TO authenticated;

DROP POLICY IF EXISTS "Admins can view own allowlist entry" ON public.product_admin_allowlist;
CREATE POLICY "Admins can view own allowlist entry"
ON public.product_admin_allowlist FOR SELECT
TO authenticated
USING (
  is_active = true
  AND email = lower(auth.jwt() ->> 'email')
);

CREATE OR REPLACE FUNCTION public.is_product_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.product_admin_allowlist
    WHERE email = lower(auth.jwt() ->> 'email')
      AND is_active = true
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_product_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_product_admin() TO authenticated;

DROP POLICY IF EXISTS "Authenticated can view all products" ON public.products;
CREATE POLICY "Authenticated admins can view all products"
ON public.products FOR SELECT
TO authenticated
USING (public.is_product_admin());

DROP POLICY IF EXISTS "Authenticated can insert products" ON public.products;
CREATE POLICY "Authenticated admins can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (public.is_product_admin());

DROP POLICY IF EXISTS "Authenticated can update products" ON public.products;
CREATE POLICY "Authenticated admins can update products"
ON public.products FOR UPDATE
TO authenticated
USING (public.is_product_admin())
WITH CHECK (public.is_product_admin());

DROP POLICY IF EXISTS "Authenticated can delete products" ON public.products;
CREATE POLICY "Authenticated admins can delete products"
ON public.products FOR DELETE
TO authenticated
USING (public.is_product_admin());

DROP POLICY IF EXISTS "Authenticated can upload product images" ON storage.objects;
CREATE POLICY "Authenticated admins can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  public.is_product_admin()
  AND bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
);

DROP POLICY IF EXISTS "Authenticated can update product images" ON storage.objects;
CREATE POLICY "Authenticated admins can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  public.is_product_admin()
  AND bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
)
WITH CHECK (
  public.is_product_admin()
  AND bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
);

DROP POLICY IF EXISTS "Authenticated can delete product images" ON storage.objects;
CREATE POLICY "Authenticated admins can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  public.is_product_admin()
  AND bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
);
