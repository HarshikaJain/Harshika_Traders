import React from 'react';
import { client } from '../sanity/lib/client';
import { urlFor } from '../sanity/lib/image';
import Link from 'next/link';

// Fetch both targets safely in parallel
async function getHomeData() {
  const query = `*[ _type in ["product", "accessory", "bluetooth", "laptop", "tv", "ac", "cooler", "watch"] ] | order(_createdAt desc) {
    _id, 
    "title": coalesce(title, name), 
    brand, 
    category, 
    slug, 
    price,
    image,
    images, 
    variants,
    "type": _type
  }`;

  const bannerQuery = `*[_type == "banner" && isActive == true] {
    _id,
    title,
    image,
    "slugPath": link->slug.current
  }`;

  const [products, banners] = await Promise.all([
    client.fetch(query, {}, { cache: 'no-store' }),
    client.fetch(bannerQuery, {}, { cache: 'no-store' })
  ]);

  return { products, banners };
}

export default async function HomePage() {
  const { products, banners } = await getHomeData();

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 pt-32 px-6 max-w-7xl mx-auto">
      
      {/* Dynamic Banner Stack Area */}
      {banners && banners.length > 0 && (
        <div className="mb-12 w-full flex flex-col gap-4">
          {banners.map((banner) => {
            const bannerContent = (
              <div className="w-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 relative transition-transform duration-200 hover:scale-[1.01] shadow-sm">
                <img 
                  src={urlFor(banner.image)} 
                  alt={banner.title || "Promo Banner"} 
                  className="w-full h-auto object-contain block mx-auto max-h-[400px]"
                />
              </div>
            );

            return banner.slugPath ? (
              <Link key={banner._id} href={`/products/${banner.slugPath}`}>
                {bannerContent}
              </Link>
            ) : (
              <div key={banner._id}>{bannerContent}</div>
            );
          })}
        </div>
      )}

      {/* Main Grid Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Latest Premium Devices
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Authorized tech configurations synced live with Harshika Traders database.
        </p>
      </div>

      {/* Product Map Stack */}
      {!products || products.length === 0 ? (
        <div className="text-center py-12 text-slate-500">No products found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            // Safely resolve nested fields from variants array -> colors array
            const baseVariant = product.variants && product.variants[0];
            const baseColor = baseVariant?.colors && baseVariant.colors[0];

            // 1. Resolve fallback image: single image -> images array -> variant color image
            const imageAsset =
              product.image ||
              product.images?.[0] ||
              baseColor?.colorImages?.[0] ||
              null;

            // 2. Resolve fallback price: root price -> variant price -> color price
            const displayPrice =
              product.price ??
              baseVariant?.price ??
              baseColor?.price ??
              null;

            return (
              <div key={product._id} className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
                <div className="bg-white dark:bg-slate-900 rounded-xl aspect-square flex items-center justify-center p-6 mb-4 overflow-hidden relative">
                  {imageAsset ? (
                    <img src={urlFor(imageAsset)} alt={product.title} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <div className="text-xs text-slate-400">No Image Provided</div>
                  )}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 dark:text-blue-400">
                    {product.brand || (product.type === 'product' ? 'Mobile' : product.type)}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mt-0.5 line-clamp-1">{product.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5 capitalize">
                    {product.type === 'product' ? 'Product' : product.type}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <span className="text-base font-bold text-slate-900 dark:text-white">
                    {displayPrice != null ? `₹${Number(displayPrice).toLocaleString('en-IN')}` : 'TBD'}
                  </span>
                  {product.slug?.current && (
                    <Link href={`/products/${product.slug.current}`} className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-xs px-3 py-2 rounded-xl">
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}