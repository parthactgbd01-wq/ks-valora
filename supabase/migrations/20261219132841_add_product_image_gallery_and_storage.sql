/*
# Add product image galleries and secure catalog storage

1. Modified Tables
- `public.products`
  - Adds `image_urls` (text[]) for up to six uploaded gallery images per product.
  - Existing `image_url` remains as the required primary image for backwards compatibility.
  - Existing products receive their current image as the first gallery image.

2. Storage
- Creates the public `product-images` bucket for storefront catalog photography.
- Limits uploaded files to 5 MB and image/jpeg, image/png, or image/webp MIME types.
- Stores uploads under the `products/` path prefix.

3. Security
- Public visitors can only read active products and product catalog images.
- Authenticated users can manage products and upload/update/delete product catalog images.
- Anonymous users lose product insert, update, and delete privileges.
- Storage policies restrict writes to the `product-images` bucket and `products/` path.

4. Important Notes
- Product images are intentionally public because they are storefront catalog assets.
- The application still limits each product form to a maximum of six images; database storage enforces the file type and size boundary.
- Existing product data is preserved and backfilled into `image_urls` without removing the original `image_url` column.
*/

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS image_urls text[] NOT NULL DEFAULT '{}';

UPDATE public.products
SET image_urls = ARRAY[image_url]
WHERE cardinality(image_urls) = 0;

REVOKE INSERT, UPDATE, DELETE ON public.products FROM anon;
GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;

DROP POLICY IF EXISTS "Public can view active products" ON public.products;
CREATE POLICY "Public can view active products"
ON public.products FOR SELECT
TO anon
USING (is_active = true);

DROP POLICY IF EXISTS "Authenticated can view all products" ON public.products;
CREATE POLICY "Authenticated can view all products"
ON public.products FOR SELECT
TO authenticated
USING (true);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Authenticated can upload product images" ON storage.objects;
CREATE POLICY "Authenticated can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
);

DROP POLICY IF EXISTS "Authenticated can update product images" ON storage.objects;
CREATE POLICY "Authenticated can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
)
WITH CHECK (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
);

DROP POLICY IF EXISTS "Authenticated can delete product images" ON storage.objects;
CREATE POLICY "Authenticated can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = 'products'
);
