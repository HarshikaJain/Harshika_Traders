'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import OrderButton from '../../components/OrderButton';
import { useStore } from '../../context/StoreContext';

export default function CheckoutPage({ searchParams }) {
  const { cart, cartTotal, clearCart } = useStore();

  const [isCartCheckout, setIsCartCheckout] = useState(false);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const resolveParams = async () => {
      const params = await searchParams;
      const fromCart = params?.from === 'cart';
      setIsCartCheckout(fromCart);

      if (!fromCart) {
        setProductName(params?.product || 'Selected Item');
        setProductPrice(params?.price || 'Contact for Price');
      }
    };
    resolveParams();

    setName(localStorage.getItem('user_name') || '');
    setPhone(localStorage.getItem('user_phone') || '');
  }, [searchParams]);

  const handleNameChange = (e) => {
    const newName = e.target.value;
    setName(newName);
    localStorage.setItem('user_name', newName);
  };

  const handlePhoneChange = (e) => {
    const newPhone = e.target.value;
    setPhone(newPhone);
    localStorage.setItem('user_phone', newPhone);
  };

  const summaryTitle = isCartCheckout
    ? cart.map((i) => `${i.title} (x${i.qty})`).join(', ') || 'Empty Cart'
    : productName;

  const summaryPrice = isCartCheckout ? cartTotal : productPrice;

  const handleOrderSuccess = () => {
    if (isCartCheckout) clearCart();
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto pt-32 px-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg text-center">
          <h2 className="text-2xl font-black text-green-600 mb-2">Order Confirmed!</h2>
          <p className="text-slate-600 mb-6">Your payment was successful.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/my-orders"
              className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700"
            >
              My Orders
            </Link>
            <Link
              href="/"
              className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pt-32 px-6 pb-20">
      <h1 className="text-3xl font-black mb-8">Checkout Summary</h1>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg">
        {isCartCheckout && cart.length > 0 ? (
          <div className="space-y-3 mb-6">
            {cart.map((item) => (
              <div key={item.key} className="flex justify-between text-sm border-b border-slate-100 pb-2">
                <span className="font-bold">
                  {item.title} {item.variant ? `(${item.variant})` : ''} × {item.qty}
                </span>
                <span className="font-extrabold">
                  ₹{(Number(item.price || 0) * item.qty).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <h2 className="text-xl font-bold mb-2">{summaryTitle}</h2>
        )}

        <p className="text-2xl font-extrabold text-blue-600 mb-6">
          {summaryPrice !== '' && !isNaN(Number(summaryPrice))
            ? `₹${Number(summaryPrice).toLocaleString('en-IN')}`
            : summaryPrice}
        </p>

        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={handleNameChange}
            className="w-full p-3 border border-slate-300 rounded-xl"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold mb-2">Your Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={handlePhoneChange}
            className="w-full p-3 border border-slate-300 rounded-xl"
            required
          />
        </div>

        <OrderButton
          productName={summaryTitle}
          productPrice={summaryPrice}
          items={isCartCheckout ? cart : undefined}
          customerDetails={{ customerName: name, customerPhone: phone }}
          onSuccess={handleOrderSuccess}
        />
      </div>
    </div>
  );
}