'use client';
import { useEffect, useState } from 'react';

const STATUS_OPTIONS = [
  'Pending',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Processing: 'bg-indigo-100 text-indigo-800',
  Packed: 'bg-purple-100 text-purple-800',
  Shipped: 'bg-cyan-100 text-cyan-800',
  'Out for Delivery': 'bg-orange-100 text-orange-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

const PAYMENT_COLORS = {
  Paid: 'bg-green-100 text-green-800',
  Pending: 'bg-yellow-100 text-yellow-800',
  Failed: 'bg-red-100 text-red-800',
  Refunded: 'bg-slate-200 text-slate-800',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const res = await fetch('/api/admin/orders', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not load orders');
        return;
      }
      setOrders(data.orders || []);
    } catch (err) {
      console.error('Fetch Error:', err);
      setError('Network error while loading orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const result = await res.json();
      if (!res.ok) {
        alert(result.error || 'Could not update status');
        return;
      }

      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error('Update error:', err);
      alert('Network error while updating status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="p-10">Loading orders...</div>;
  if (error) return <div className="p-10 text-red-600 font-semibold">{error}</div>;

  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      <h1 className="text-2xl font-black mb-6">Admin Dashboard</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((o) => {
            const currentStatus = o.status || 'Pending';
            const paymentStatus = o.paymentStatus || 'Pending';
            const amountRs =
              typeof o.expectedAmountPaise === 'number'
                ? `₹${(o.expectedAmountPaise / 100).toLocaleString('en-IN')}`
                : null;

            return (
              <div
                key={o._id}
                className="bg-white p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <p className="font-bold text-lg">{o.productName || 'No Product Name'}</p>
                  <p className="text-sm text-slate-500">
                    Customer: {o.customerName || 'N/A'} | Phone: {o.customerPhone || 'N/A'}
                    {amountRs ? ` | Amount: ${amountRs}` : ''}
                  </p>
                  {o.paymentId && (
                    <p className="text-xs text-slate-400 mt-1">
                      Payment ID: {o.paymentId}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      PAYMENT_COLORS[paymentStatus] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Payment: {paymentStatus}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      STATUS_COLORS[currentStatus] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {currentStatus}
                  </span>

                  <select
                    value={currentStatus}
                    disabled={updatingId === o._id}
                    onChange={(e) => handleStatusChange(o._id, e.target.value)}
                    className="border rounded-lg px-3 py-2 text-sm bg-white disabled:opacity-50"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}