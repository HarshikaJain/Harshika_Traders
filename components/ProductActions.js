'use client';

import { useStore } from '../context/StoreContext';

export default function ProductActions({ item }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(item.key);

  return (
    <div className="flex gap-3 mt-4">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          addToCart(item);
        }}
        disabled={item.price == null}
        className="flex-1 py-3 px-4 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 disabled:bg-slate-300 transition-colors"
      >
        Add to Cart
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(item);
        }}
        className={`py-3 px-5 rounded-xl font-bold text-sm border-2 transition-colors ${
          saved
            ? 'border-red-500 bg-red-50 text-red-600'
            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
        }`}
      >
        {saved ? 'Saved' : 'Save'}
      </button>
    </div>
  );
}