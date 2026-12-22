import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, LogOut, Pencil, Plus, Save, ShieldCheck, Trash2, UploadCloud, X } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { Category, Product } from '../lib/types';

interface ProductManagerProps {
  open: boolean;
  onClose: () => void;
  onProductCreated: () => void;
}

type AuthMode = 'signin' | 'signup';

type ProductForm = {
  name: string;
  category: Category;
  price: string;
  originalPrice: string;
  description: string;
  sizes: string;
  colors: string;
  badge: string;
  sortOrder: string;
};

const emptyForm: ProductForm = {
  name: '',
  category: 'new',
  price: '',
  originalPrice: '',
  description: '',
  sizes: 'S, M, L, XL',
  colors: 'Black, Ivory',
  badge: 'New',
  sortOrder: '0',
};

const categories: { value: Category; label: string }[] = [
  { value: 'new', label: 'New Arrivals' },
  { value: 'mens', label: "Men's Fashion" },
  { value: 'womens', label: "Women's Fashion" },
  { value: 'kids', label: "Kids' Fashion" },
  { value: 'winter', label: 'Winter Collection' },
];

const acceptedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
const maxFileSize = 5 * 1024 * 1024;
const ownerEmails = new Set([
  'parthactgbd01@gmail.com',
  'kazisagor135@gmail.com',
]);
const storageImageMarker = '/storage/v1/object/public/product-images/';

function splitValues(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function extensionFor(type: string): string {
  if (type === 'image/jpeg') return 'jpg';
  if (type === 'image/png') return 'png';
  return 'webp';
}

function categoryForForm(category: string): Category {
  return categories.some((option) => option.value === category) ? category as Category : 'new';
}

function storagePathForUrl(url: string): string | null {
  const markerIndex = url.indexOf(storageImageMarker);
  if (markerIndex === -1) return null;
  return decodeURIComponent(url.slice(markerIndex + storageImageMarker.length).split('?')[0]);
}

function productImages(product: Product): string[] {
  return product.image_urls?.length ? product.image_urls : [product.image_url];
}

export default function ProductManager({ open, onClose, onProductCreated }: ProductManagerProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [files, setFiles] = useState<File[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (mounted) setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setAuthError(null);
    setAuthNotice(null);
    setFormError(null);
    setFormNotice(null);
    setAuthMode('signin');
  }, [open]);

  useEffect(() => {
    if (!open || !session) return;
    let cancelled = false;
    setProductsLoading(true);

    void supabase
      .from('products')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setProducts([]);
          setFormError('We could not load your product list. Please try again.');
        } else {
          setProducts((data as Product[]) ?? []);
        }
        setProductsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, session]);

  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
  const editingProduct = editingProductId ? products.find((product) => product.id === editingProductId) ?? null : null;

  useEffect(() => {
    return () => previews.forEach((preview) => URL.revokeObjectURL(preview));
  }, [previews]);

  if (!open) return null;

  const updateForm = (field: keyof ProductForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);
    setAuthNotice(null);
    const normalizedEmail = email.trim().toLowerCase();

    if (!ownerEmails.has(normalizedEmail)) {
      setAuthError('This email is not approved for KS Valora owner access.');
      return;
    }

    setAuthLoading(true);

    const result = authMode === 'signin'
      ? await supabase.auth.signInWithPassword({ email: normalizedEmail, password })
      : await supabase.auth.signUp({ email: normalizedEmail, password });

    setAuthLoading(false);

    if (result.error) {
      setAuthError('We could not complete that request. Please check your details and try again.');
      return;
    }

    if (authMode === 'signup' && !result.data.session) {
      setAuthNotice('Your account was created. Please sign in with the same email and password.');
      setAuthMode('signin');
      return;
    }

    setSession(result.data.session);
    setPassword('');
  };

  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    setFormNotice(null);
    const selected = Array.from(event.target.files ?? []);

    if (selected.length === 0) return;
    if (selected.length > 6) {
      setFormError('Please choose no more than 6 photos for one product.');
      event.target.value = '';
      return;
    }

    const invalidFile = selected.find((file) => !acceptedTypes.has(file.type) || file.size > maxFileSize);
    if (invalidFile) {
      setFormError('Each photo must be JPG, PNG, or WEBP and no larger than 5 MB.');
      event.target.value = '';
      return;
    }

    setFiles(selected);
    event.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index));
  };

  const uploadImages = async (): Promise<{ urls: string[]; paths: string[] }> => {
    const urls: string[] = [];
    const paths: string[] = [];

    for (const file of files) {
      const path = `products/${crypto.randomUUID()}.${extensionFor(file.type)}`;
      const { error } = await supabase.storage
        .from('product-images')
        .upload(path, file, { cacheControl: '3600', contentType: file.type, upsert: false });

      if (error) throw new Error('upload failed');
      paths.push(path);
      urls.push(supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl);
    }

    return { urls, paths };
  };

  const removeStoredImages = async (urls: string[]) => {
    const paths = urls.map(storagePathForUrl).filter((path): path is string => Boolean(path));
    if (paths.length === 0) return;
    const { error } = await supabase.storage.from('product-images').remove(paths);
    if (error) throw new Error('image cleanup failed');
  };

  const resetProductForm = () => {
    setForm(emptyForm);
    setFiles([]);
    setEditingProductId(null);
  };

  const startEditing = (product: Product) => {
    setEditingProductId(product.id);
    setForm({
      name: product.name,
      category: categoryForForm(product.category),
      price: String(product.price),
      originalPrice: product.original_price === null ? '' : String(product.original_price),
      description: product.description ?? '',
      sizes: product.sizes.join(', '),
      colors: product.colors.join(', '),
      badge: product.badge ?? '',
      sortOrder: String(product.sort_order),
    });
    setFiles([]);
    setFormError(null);
    setFormNotice(null);
    document.getElementById('product-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSaveProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormNotice(null);

    const price = Number(form.price);
    const originalPrice = form.originalPrice ? Number(form.originalPrice) : null;
    const sortOrder = Number(form.sortOrder || 0);
    const isEditing = editingProductId !== null;

    if (!form.name.trim() || !Number.isFinite(price) || price < 0) {
      setFormError('Add a product name and a valid selling price.');
      return;
    }
    if (originalPrice !== null && (!Number.isFinite(originalPrice) || originalPrice < 0)) {
      setFormError('Please enter a valid original price or leave it empty.');
      return;
    }
    if ((!isEditing && (files.length < 5 || files.length > 6)) || (isEditing && files.length > 0 && (files.length < 5 || files.length > 6))) {
      setFormError(isEditing ? 'Choose 5 or 6 replacement photos, or leave photos unchanged.' : 'Please upload 5 or 6 product photos.');
      return;
    }

    if (isEditing && !editingProduct) {
      setFormError('This product is no longer available. Please refresh and try again.');
      return;
    }

    setSaving(true);
    let uploadedPaths: string[] = [];

    try {
      const uploaded = files.length > 0 ? await uploadImages() : { urls: [], paths: [] };
      uploadedPaths = uploaded.paths;
      const commonFields = {
        name: form.name.trim(),
        category: form.category,
        price: Math.round(price),
        original_price: originalPrice === null ? null : Math.round(originalPrice),
        description: form.description.trim() || null,
        sizes: splitValues(form.sizes),
        colors: splitValues(form.colors),
        badge: form.badge.trim() || null,
        sort_order: Number.isFinite(sortOrder) ? Math.round(sortOrder) : 0,
        is_active: true,
      };

      if (isEditing && editingProduct) {
        const updateFields = uploaded.urls.length > 0
          ? { ...commonFields, image_url: uploaded.urls[0], image_urls: uploaded.urls }
          : commonFields;
        const { data, error } = await supabase
          .from('products')
          .update(updateFields)
          .eq('id', editingProduct.id)
          .select('*')
          .maybeSingle();

        if (error || !data) throw new Error('product update failed');
        setProducts((current) => current.map((product) => product.id === editingProduct.id ? data as Product : product));

        if (uploaded.urls.length > 0) {
          try {
            await removeStoredImages(productImages(editingProduct));
          } catch {
            console.error('Could not clean up old product images.');
          }
        }
        resetProductForm();
        setFormNotice('Product updated successfully.');
      } else {
        const { data, error } = await supabase
          .from('products')
          .insert({
            ...commonFields,
            image_url: uploaded.urls[0],
            image_urls: uploaded.urls,
          })
          .select('*')
          .maybeSingle();

        if (error || !data) throw new Error('product save failed');
        setProducts((current) => [...current, data as Product].sort((a, b) => a.sort_order - b.sort_order));
        resetProductForm();
        setFormNotice('Product added to your catalog.');
      }

      onProductCreated();
    } catch {
      if (uploadedPaths.length > 0) {
        await supabase.storage.from('product-images').remove(uploadedPaths);
      }
      setFormError(isEditing ? 'We could not update this product. Please try again.' : 'We could not save this product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!window.confirm(`Delete “${product.name}” from the catalog? This cannot be undone.`)) return;

    setDeletingProductId(product.id);
    setFormError(null);
    setFormNotice(null);

    try {
      const { error } = await supabase.from('products').delete().eq('id', product.id);
      if (error) throw new Error('product delete failed');

      setProducts((current) => current.filter((item) => item.id !== product.id));
      if (editingProductId === product.id) resetProductForm();
      try {
        await removeStoredImages(productImages(product));
        setFormNotice('Product and its catalog photos were deleted.');
      } catch {
        setFormNotice('Product deleted. Some old catalog photos could not be cleaned up.');
      }
      onProductCreated();
    } catch {
      setFormError('We could not delete this product. Please try again.');
    } finally {
      setDeletingProductId(null);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setProducts([]);
    resetProductForm();
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-ink-950/95 backdrop-blur-md">
      <div className="min-h-full px-4 py-6 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-gold-400">KS Valora Studio</p>
              <h2 className="font-display text-3xl text-white sm:text-4xl">Product Manager</h2>
            </div>
            <button type="button" onClick={onClose} aria-label="Close product manager" className="p-2.5 text-white/70 transition-colors hover:text-gold-400">
              <X className="h-6 w-6" />
            </button>
          </div>

          {!session ? (
            <div className="max-w-md border border-gold-500/25 bg-ink-900 p-6 sm:p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/60 text-gold-400">
                <ShieldCheck className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2 font-display text-2xl text-white">Owner access</h3>
              <p className="mb-4 text-sm leading-relaxed text-white/55">
                {authMode === 'signup' ? 'First time here? Create your owner password with an approved email.' : 'Sign in to add, edit, or delete catalog products.'}
              </p>
              <p className="mb-6 text-xs leading-relaxed text-white/40">Approved owners: parthactgbd01@gmail.com and kazisagor135@gmail.com</p>

              <form onSubmit={handleAuth} className="space-y-4">
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-white/55">Email</span>
                  <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" className="w-full border border-white/15 bg-ink-950 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-gold-400" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-white/55">Password</span>
                  <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'} className="w-full border border-white/15 bg-ink-950 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-gold-400" />
                </label>
                {authError && <p className="text-sm text-red-300">{authError}</p>}
                {authNotice && <p className="text-sm text-emerald-300">{authNotice}</p>}
                <button type="submit" disabled={authLoading} className="inline-flex w-full items-center justify-center gap-2 bg-gold-500 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-950 transition-colors hover:bg-gold-300 disabled:opacity-60">
                  {authLoading ? 'Please wait...' : authMode === 'signin' ? 'Sign In' : 'Create Owner Account'}
                </button>
              </form>
              <button type="button" onClick={() => { setAuthMode((mode) => mode === 'signin' ? 'signup' : 'signin'); setAuthError(null); setAuthNotice(null); }} className="mt-5 text-sm text-gold-400 transition-colors hover:text-gold-300">
                {authMode === 'signin' ? 'First time here? Create an owner account' : 'Already have an account? Sign in'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
              <form id="product-form" onSubmit={handleSaveProduct} className="space-y-5 border border-white/10 bg-ink-900 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gold-400">{editingProduct ? 'Edit catalog item' : 'New catalog item'}</p>
                    <h3 className="font-display text-2xl text-white">{editingProduct ? 'Update product' : 'Add a product'}</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    {editingProduct && <button type="button" onClick={resetProductForm} className="text-xs uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-gold-400">Cancel edit</button>}
                    <button type="button" onClick={handleSignOut} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-gold-400"><LogOut className="h-4 w-4" /> Sign out</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2"><span className="field-label">Product name</span><input value={form.name} onChange={(event) => updateForm('name', event.target.value)} required className="field-input" placeholder="e.g. Monaco Satin Evening Gown" /></label>
                  <label className="block"><span className="field-label">Category</span><select value={form.category} onChange={(event) => updateForm('category', event.target.value)} className="field-input">{categories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}</select></label>
                  <label className="block"><span className="field-label">Badge</span><input value={form.badge} onChange={(event) => updateForm('badge', event.target.value)} className="field-input" placeholder="New, -20%, Limited" /></label>
                  <label className="block"><span className="field-label">Selling price (৳)</span><input type="number" min="0" step="1" value={form.price} onChange={(event) => updateForm('price', event.target.value)} required className="field-input" placeholder="2990" /></label>
                  <label className="block"><span className="field-label">Original price (৳)</span><input type="number" min="0" step="1" value={form.originalPrice} onChange={(event) => updateForm('originalPrice', event.target.value)} className="field-input" placeholder="3990" /></label>
                  <label className="block sm:col-span-2"><span className="field-label">Description</span><textarea value={form.description} onChange={(event) => updateForm('description', event.target.value)} rows={3} className="field-input resize-none" placeholder="A short description customers will see." /></label>
                  <label className="block"><span className="field-label">Sizes, comma separated</span><input value={form.sizes} onChange={(event) => updateForm('sizes', event.target.value)} className="field-input" placeholder="S, M, L, XL" /></label>
                  <label className="block"><span className="field-label">Colors, comma separated</span><input value={form.colors} onChange={(event) => updateForm('colors', event.target.value)} className="field-input" placeholder="Black, Ivory" /></label>
                  <label className="block"><span className="field-label">Display order</span><input type="number" min="0" step="1" value={form.sortOrder} onChange={(event) => updateForm('sortOrder', event.target.value)} className="field-input" /></label>
                </div>

                {editingProduct && files.length === 0 && (
                  <div>
                    <span className="field-label">Current photos</span>
                    <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">{productImages(editingProduct).map((image) => <img key={image} src={image} alt="Current product" className="aspect-square w-full object-cover" />)}</div>
                  </div>
                )}

                <div>
                  <span className="field-label">{editingProduct ? 'Replace product photos (optional)' : 'Product photos'}</span>
                  <label className="flex min-h-32 cursor-pointer items-center justify-center border border-dashed border-gold-500/50 bg-ink-950/60 px-5 py-6 text-center transition-colors hover:border-gold-400">
                    <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={handleFiles} className="sr-only" />
                    <span><UploadCloud className="mx-auto mb-2 h-7 w-7 text-gold-400" strokeWidth={1.5} /><span className="block text-sm text-white/80">{editingProduct ? 'Choose 5–6 replacement photos' : 'Choose 5–6 photos'}</span><span className="mt-1 block text-xs text-white/45">JPG, PNG or WEBP · 5 MB maximum each</span></span>
                  </label>
                </div>

                {previews.length > 0 && <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">{previews.map((preview, index) => <div key={preview} className="relative aspect-square overflow-hidden border border-white/10 bg-ink-950"><img src={preview} alt={`New product preview ${index + 1}`} className="h-full w-full object-cover" /><button type="button" onClick={() => removeFile(index)} aria-label={`Remove photo ${index + 1}`} className="absolute right-1 top-1 bg-ink-950/85 p-1 text-white transition-colors hover:text-red-300"><X className="h-3 w-3" /></button></div>)}</div>}

                {formError && <p className="text-sm text-red-300">{formError}</p>}
                {formNotice && <p className="text-sm text-emerald-300">{formNotice}</p>}
                <button type="submit" disabled={saving} className="inline-flex w-full items-center justify-center gap-2 bg-gold-500 px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-950 transition-colors hover:bg-gold-300 disabled:opacity-60"><>{editingProduct ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}</>{saving ? (editingProduct ? 'Updating...' : 'Uploading and saving...') : (editingProduct ? 'Update product' : 'Add product to catalog')}</button>
              </form>

              <aside className="h-fit border border-white/10 bg-ink-900/70 p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3"><div><p className="mb-2 text-xs uppercase tracking-[0.2em] text-gold-400">Your catalog</p><h3 className="font-display text-xl text-white">Manage products</h3></div><ImagePlus className="h-7 w-7 text-gold-400" strokeWidth={1.5} /></div>
                {productsLoading && <p className="text-sm text-white/50">Loading your products...</p>}
                {!productsLoading && products.length === 0 && <p className="text-sm leading-relaxed text-white/50">No products yet. Add your first product with 5–6 photos.</p>}
                {!productsLoading && products.length > 0 && <div className="max-h-[620px] space-y-3 overflow-y-auto pr-1">{products.map((product) => <div key={product.id} className="flex gap-3 border border-white/10 bg-ink-950/60 p-2.5"><img src={product.image_url} alt="" className="h-16 w-14 shrink-0 object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-sm text-white">{product.name}</p><p className="mt-1 text-xs text-gold-400">৳{product.price.toLocaleString('en-IN')}</p><div className="mt-2 flex items-center gap-3"><button type="button" onClick={() => startEditing(product)} className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-gold-400"><Pencil className="h-3 w-3" /> Edit</button><button type="button" onClick={() => void handleDeleteProduct(product)} disabled={deletingProductId === product.id} className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-red-300/70 transition-colors hover:text-red-300 disabled:opacity-50"><Trash2 className="h-3 w-3" /> {deletingProductId === product.id ? 'Deleting' : 'Delete'}</button></div></div></div>)}</div>}
                <div className="mt-6 border-t border-white/10 pt-5"><p className="mb-3 text-xs leading-relaxed text-white/55">Edit product details anytime. To replace photos, choose a new set of 5 or 6 images. Product deletion also removes uploaded catalog photos.</p><p className="flex gap-2 text-xs text-white/60"><span className="text-gold-400">01</span> Keep each photo under 5 MB.</p><p className="mt-2 flex gap-2 text-xs text-white/60"><span className="text-gold-400">02</span> Changes appear on the storefront immediately.</p></div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
