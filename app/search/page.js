'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
// Go up two levels to reach 'sanity' folder from 'app/search'
import { client } from '../../sanity/lib/client'; 

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (query) {
      client.fetch(`*[_type == "product" && name match "${query}*"]`)
        .then(data => setProducts(data));
    }
  }, [query]);

  return (
    <div className="p-10 min-h-screen">
      <h1 className="text-2xl font-black mb-6">Results for: "{query}"</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p._id} className="border p-6 rounded-xl shadow-sm">
            <h2 className="font-bold text-lg">{p.name}</h2>
          </div>
        ))}
      </div>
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