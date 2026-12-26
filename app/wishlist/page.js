'use client';

import Link from 'next/link';
import { useStore } from '../../context/StoreContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const handleMoveToCart = (item) => {
    addToCart(item);
    toggleWishlist(item);
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto pt-32 px-6 pb-20 text-center">
        <h1 className="text-3xl font-black mb-3">No Saved Items</h1>
        <p className="text-slate-500 mb-6">Tap Save on any product to keep it here for later.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
          <Link
            href="/cart"
            className="px-6 py-3 bg-slate-100 text-slate-800 font-bold rounded-xl hover:bg-slate-200"
          >
            Go to Cart
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pt-32 px-6 pb-20">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black">Saved Wishlist</h1>
        <Link
          href="/cart"
          className="text-sm font-bold text-blue-600 hover:underline"
        >
          View Cart →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div
            key={item.key}
            className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="bg-slate-50 rounded-2xl p-4 h-44 flex items-center justify-center mb-4">
                <img
                  src={item.image || '/assets/placeholder.jpg'}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <h2 className="font-bold text-lg">{item.title}</h2>
              {(item.variant || item.color) && (
                <p className="text-xs text-slate-500 uppercase mt-0.5">
                  {[item.variant, item.color].filter(Boolean).join(' • ')}
                </p>
              )}
              <p className="text-blue-600 font-extrabold text-lg mt-2">
                {item.price != null
                  ? `₹${Number(item.price).toLocaleString('en-IN')}`
                  : 'Contact For Price'}
              </p>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                onClick={() => handleMoveToCart(item)}
                disabled={item.price == null}
                className="flex-1 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 disabled:bg-slate-300"
              >
                Move to Cart
              </button>
              <button
                onClick={() => toggleWishlist(item)}
                className="px-4 py-2.5 border border-slate-200 text-slate-600 text-sm font-bold rounded-xl hover:border-red-300 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}