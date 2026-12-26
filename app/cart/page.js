'use client';

import Link from 'next/link';
import { useStore } from '../../context/StoreContext';

export default function CartPage() {
  const { cart, cartTotal, updateQty, removeFromCart, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto pt-32 px-6 pb-20 text-center">
        <h1 className="text-3xl font-black mb-3">Your Cart is Empty</h1>
        <p className="text-slate-500 mb-6">Add items from any product page or your saved wishlist.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
          <Link
            href="/wishlist"
            className="px-6 py-3 bg-slate-100 text-slate-800 font-bold rounded-xl hover:bg-slate-200"
          >
            View Saved
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pt-32 px-6 pb-20">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black">Shopping Cart</h1>
        <button
          onClick={clearCart}
          className="text-sm font-bold text-red-600 hover:underline"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.key}
              className="flex flex-col sm:flex-row items-center gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm"
            >
              <img
                src={item.image || '/assets/placeholder.jpg'}
                alt={item.title}
                className="w-24 h-24 object-contain bg-slate-50 rounded-2xl p-2"
              />

              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-bold text-lg">{item.title}</h2>
                {(item.variant || item.color) && (
                  <p className="text-xs text-slate-500 uppercase mt-0.5">
                    {[item.variant, item.color].filter(Boolean).join(' • ')}
                  </p>
                )}
                <p className="text-blue-600 font-extrabold mt-1">
                  ₹{Number(item.price || 0).toLocaleString('en-IN')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.key, item.qty - 1)}
                  className="w-9 h-9 rounded-lg border border-slate-300 font-bold hover:bg-slate-100"
                >
                  -
                </button>
                <span className="w-8 text-center font-bold">{item.qty}</span>
                <button
                  onClick={() => updateQty(item.key, item.qty + 1)}
                  className="w-9 h-9 rounded-lg border border-slate-300 font-bold hover:bg-slate-100"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.key)}
                className="text-sm font-bold text-slate-400 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg h-fit">
          <h2 className="text-xl font-black mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm text-slate-600 mb-2">
            <span>Total Items</span>
            <span className="font-bold">
              {cart.reduce((sum, item) => sum + item.qty, 0)}
            </span>
          </div>
          <div className="flex justify-between text-lg font-black border-t border-slate-100 pt-4 mb-6">
            <span>Subtotal</span>
            <span className="text-blue-600">
              ₹{Number(cartTotal || 0).toLocaleString('en-IN')}
            </span>
          </div>

          <Link
            href="/checkout?from=cart"
            className="block w-full text-center py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}