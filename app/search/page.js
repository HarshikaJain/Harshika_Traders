'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { client } from '../../sanity/lib/client';
import { urlFor } from '../../sanity/lib/image';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (!query) {
    setLoading(false);
    setProducts([]);
    return;
  }

  setLoading(true);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  const sanityQuery = `*[
    _type in ["product", "accessory", "bluetooth", "laptop", "tv", "ac", "cooler", "watch"]
  ] | order(_createdAt desc) {
    _id,
    _type,
    name,
    title,
    brand,
    category,
    type,
    slug,
    price,
    image,
    images,
    variants
  }`;

  client
    .fetch(sanityQuery, {}, { cache: 'no-store' })
    .then((data) => {
      const filtered = data.filter((item) => {
        const text = [
          item.title,
          item.name,
          item.brand,
          item.category,
          item.type,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        return words.every((w) => text.includes(w));
      });

      console.log('Total fetched:', data.length, '| Matched:', filtered.length, filtered);
      setProducts(filtered);
      setLoading(false);
    })
    .catch((err) => {
      console.error('Search error:', err);
      setLoading(false);
    });
}, [query]);

  if (loading) return <div className="p-10">Searching...</div>;

  return (
    <div className="p-10 min-h-screen">
      <h1 className="text-2xl font-black mb-6">Results for: "{query}"</h1>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => {
            const baseVariant = p.variants?.[0];
            const baseColor = baseVariant?.colors?.[0];
            const imageAsset = p.image || p.images?.[0] || baseColor?.colorImages?.[0] || null;
            const displayPrice = baseVariant?.price || baseColor?.price || p.price;
            const displayTitle = p.title || p.name || 'Unnamed Product';

            return (
              <div
                key={p._id}
                className="border p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {imageAsset ? (
                    <img
                      src={urlFor(imageAsset)}
                      alt={displayTitle}
                      className="h-40 w-full object-contain mb-4"
                    />
                  ) : (
                    <div className="h-40 w-full flex items-center justify-center text-xs text-slate-400 mb-4 bg-slate-50 rounded-lg">
                      No Image
                    </div>
                  )}
                  <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600">
                    {p.brand || (p._type === 'product' ? 'Mobile' : p._type)}
                  </span>
                  <h2 className="font-bold text-lg">{displayTitle}</h2>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-blue-600 font-bold">
                    {displayPrice
                      ? `₹${displayPrice.toLocaleString('en-IN')}`
                      : 'Contact For Price'}
                  </p>
                  {p.slug?.current && (
                    <Link
                      href={`/products/${p.slug.current}`}
                      className="bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-lg hover:bg-slate-800"
                    >
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p>No products found for "{query}".</p>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}