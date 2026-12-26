"use client";
import React, { useState, useEffect } from 'react';
import { client } from '../../../sanity/lib/client';
import { urlFor } from '../../../sanity/lib/image';
import { useRouter } from 'next/navigation';
import { useStore } from '../../../context/StoreContext';

export default function ProductPage({ params }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [addedToast, setAddedToast] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const p = await params;
      const query = `*[
        _type in ["product", "accessory", "bluetooth", "laptop", "tv", "ac", "cooler", "watch"]
        && (slug.current == $slug || _id == $slug)
      ][0]{
        _id,
        _type,
        "title": coalesce(title, name),
        brand,
        category,
        price,
        image,
        images,
        variants[]{
          configuration,
          price,
          originalPrice,
          variantHighlights,
          colors[]{ colorName, price, originalPrice, colorImages }
        }
      }`;
      const data = await client.fetch(query, { slug: p.slug });
      setProduct(data || null);
      setLoading(false);
    }
    fetchData();
  }, [params]);

  if (loading) return <div className="pt-32 text-center">Loading...</div>;
  if (!product) return <div className="pt-32 text-center font-bold text-slate-500">Product not found.</div>;

  const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
  const v = hasVariants ? product.variants[selectedVariantIdx] : null;
  const hasColors = Array.isArray(v?.colors) && v.colors.length > 0;
  const c = hasColors ? (v.colors[selectedColorIdx] || v.colors[0]) : null;

  const displayBrand = product.brand || product.category || product._type;
  const displayPrice = c?.price ?? v?.price ?? product.price ?? null;
  const displayOriginalPrice = c?.originalPrice ?? v?.originalPrice ?? null;

  const imageAsset =
    c?.colorImages?.[0] ||
    product.image ||
    product.images?.[0] ||
    null;

  const itemKey = `${product._id}-${v?.configuration || 'std'}-${c?.colorName || 'default'}`;
  const isSaved = isWishlisted(itemKey);

  const buildItemPayload = () => ({
    key: itemKey,
    id: product._id,
    title: product.title,
    variant: v?.configuration || '',
    color: c?.colorName || '',
    price: displayPrice,
    image: imageAsset ? urlFor(imageAsset) : '/assets/placeholder.jpg',
  });

  const handleAddToCart = () => {
    if (displayPrice == null) return;
    addToCart(buildItemPayload());
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 1800);
  };

  const handleToggleSave = () => {
    toggleWishlist(buildItemPayload());
  };

  const handleBuyNow = () => {
    if (displayPrice == null) return;
    const labelParts = [product.title];
    if (v?.configuration) labelParts.push(v.configuration);
    const label = c?.colorName
      ? `${labelParts.join(' - ')} (${c.colorName})`
      : labelParts.join(' - ');

    const pName = encodeURIComponent(label);
    const pPrice = encodeURIComponent(displayPrice);
    router.push(`/checkout?product=${pName}&price=${pPrice}`);
  };

  return (
    <div className="max-w-7xl mx-auto pt-32 px-6 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side: Product Image */}
        <div className="bg-slate-50 p-8 rounded-3xl aspect-square flex items-center justify-center">
          {imageAsset ? (
            <img
              src={urlFor(imageAsset)}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="text-slate-400 text-sm">No Image Available</span>
          )}
        </div>

        {/* Right Side: Details Hierarchy */}
        <div>
          {/* 1. Company / Category Name */}
          <h2 className="text-sm font-bold text-slate-500 uppercase">{displayBrand}</h2>

          {/* 2. Product Name */}
          <h1 className="text-4xl font-black mt-1 mb-4">{product.title}</h1>

          {/* 3. Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-extrabold">
              {displayPrice != null
                ? `₹${Number(displayPrice).toLocaleString('en-IN')}`
                : 'Contact For Price'}
            </span>
            {displayOriginalPrice != null && (
              <span className="text-slate-400 line-through">
                ₹{Number(displayOriginalPrice).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* 4. Variant Options (only shown when variants exist) */}
          {hasVariants && (
            <div className="mb-6">
              <p className="font-bold text-sm mb-2">Select Variant:</p>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((varnt, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedVariantIdx(i); setSelectedColorIdx(0); }}
                    className={`px-6 py-3 rounded-lg border-2 text-sm font-bold transition-all ${
                      selectedVariantIdx === i ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white'
                    }`}
                  >
                    {varnt.configuration}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5. Selected Color (only shown when colors exist) */}
          {hasColors && (
            <div className="mb-8">
              <p className="font-bold text-sm mb-2">
                Select Color: <span className="font-normal text-slate-500 uppercase">{c?.colorName}</span>
              </p>
              <div className="flex flex-wrap gap-4">
                {v.colors.map((col, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColorIdx(i)}
                    className={`p-1 rounded-2xl border-2 transition-all ${
                      selectedColorIdx === i ? 'border-blue-600' : 'border-transparent'
                    }`}
                  >
                    {col.colorImages?.[0] && (
                      <img src={urlFor(col.colorImages[0])} alt={col.colorName} className="w-16 h-16 object-cover rounded-xl" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 6. Product Highlights (only shown when highlights exist) */}
          {v?.variantHighlights?.length > 0 && (
            <div className="mb-8">
              <p className="font-bold text-sm mb-2">Product Highlights ({v.configuration}):</p>
              <ul className="space-y-1 text-sm text-slate-600">
                {v.variantHighlights.map((h, i) => <li key={i}>• {h}</li>)}
              </ul>
            </div>
          )}

          {/* 7. Add to Cart & Save Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={displayPrice == null}
              className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black text-base hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              {addedToast ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>

            <button
              type="button"
              onClick={handleToggleSave}
              className={`px-6 py-4 rounded-2xl font-black text-base border-2 transition-all active:scale-95 ${
                isSaved
                  ? 'border-red-500 bg-red-50 text-red-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
              }`}
            >
              {isSaved ? 'Saved ♥' : 'Save ♡'}
            </button>
          </div>

          {/* 8. Buy Now Button */}
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={displayPrice == null}
            className="w-full py-4 mt-3 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95"
          >
            {displayPrice != null ? 'Buy Now' : 'Contact For Price'}
          </button>
        </div>
      </div>
    </div>
  );
}