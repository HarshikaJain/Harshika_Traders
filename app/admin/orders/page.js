'use client';
import { useEffect, useState } from 'react';
import { client } from '../../../sanity/lib/client';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL, 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    // Sanity Query to get all orders, ordered by newest first
    const query = `*[_type == "order"] | order(bookingDate desc)`;
    const data = await client.fetch(query);
    if (data) setOrders(data);
  };

  const updateStatus = async (id, newStatus) => {
    // 1. Update Sanity
    await client.patch(id).set({ status: newStatus }).commit();
    
    // 2. Update local state
    setOrders(prevOrders => 
      prevOrders.map(o => o._id === id ? { ...o, status: newStatus } : o)
    );
    
    alert("Status updated successfully!");
  };

  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      <h1 className="text-2xl font-black mb-6">Admin Dashboard</h1>
      <div className="grid gap-4">
        {orders.map(o => (
          <div key={o._id} className="bg-white p-6 rounded-2xl border flex items-center justify-between shadow-sm">
            <div>
              <p className="font-bold text-lg">{o.productName || "No Product Name"}</p>
              <p className="text-sm text-slate-500">Customer: {o.customerName} ({o.customerPhone})</p>
              <p className="text-xs text-slate-400">Model: {o.model} | {o.color} | {o.storage}</p>
            </div>
            
            <select 
              onChange={(e) => updateStatus(o._id, e.target.value)} 
              value={o.status}
              className="p-2 border rounded-lg bg-slate-100 font-bold"
            >
              <option value="Confirmed">Confirmed</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}