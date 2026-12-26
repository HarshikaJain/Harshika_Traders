'use client';
import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

const STAGES = ['Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

function TrackingContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('payment_id')?.trim() || '';

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;

    async function loadOrder() {
      if (!paymentId) {
        setErrorMsg('Missing payment ID.');
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/get-orders?payment_id=${encodeURIComponent(paymentId)}`,
          { cache: 'no-store' }
        );
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data?.error || `Request failed (${res.status})`);
        }

        const matched =
          data.order ||
          (Array.isArray(data.orders)
            ? data.orders.find((o) => o.razorpay_payment_id === paymentId) || data.orders[0]
            : null);

        if (active) {
          setOrder(matched || null);
          if (!matched) setErrorMsg('Order not found for this payment ID.');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : JSON.stringify(err) || 'Failed to load order';
        console.error('Order tracking fetch error:', msg);
        if (active) setErrorMsg(msg);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadOrder();
    return () => {
      active = false;
    };
  }, [paymentId]);

  if (loading) {
    return <div className="pt-32 text-center font-bold text-slate-400">LOADING TRACKING...</div>;
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto pt-32 px-6 text-center">
        <p className="font-bold text-slate-700">{errorMsg || 'Order not found.'}</p>
      </div>
    );
  }

  const currentIdx = Math.max(0, STAGES.indexOf(order.status || 'Confirmed'));

  return (
    <div className="max-w-3xl mx-auto pt-32 px-6 pb-20">
      <h1 className="text-3xl font-black text-slate-900 mb-2">Order Tracking</h1>
      <p className="text-sm font-mono text-slate-500 mb-8">Payment ID: {order.razorpay_payment_id}</p>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{order.product_name}</h2>
            <p className="text-sm text-slate-500 mt-1">
              {order.customer_name} • {order.customer_phone}
            </p>
          </div>
          <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-black uppercase border border-blue-200">
            {order.status || 'Confirmed'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
          {STAGES.map((stage, idx) => (
            <div
              key={stage}
              className={`p-3 rounded-2xl border text-xs font-bold ${
                idx <= currentIdx
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}
            >
              {stage}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center font-bold text-slate-400">LOADING...</div>}>
      <TrackingContent />
    </Suspense>
  );
}