'use client';
import { useEffect, useState } from 'react';
import { client } from '../../../sanity/lib/client';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      // Added a check to see if we get ANY results back
      const query = `*[_type == "order"] | order(bookingDate desc)`;
      const data = await client.fetch(query);
      
      console.log("Fetched Data:", data); // Check F12 Console
      
      if (data && data.length > 0) {
        setOrders(data);
      } else {
        console.warn("Query returned empty array. Check dataset/types.");
        setOrders([]);
      }
    } catch (error) {
      console.error("Sanity Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10">Loading orders...</div>;

  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      <h1 className="text-2xl font-black mb-6">Admin Dashboard</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map(o => (
  <div key={o._id} className="bg-white p-6 rounded-2xl border flex items-center justify-between shadow-sm">
    <div>
      <p className="font-bold text-lg">{o.productName || "No Product Name"}</p>
      {/* Updated to show both Name and Phone */}
      <p className="text-sm text-slate-500">
        Customer: {o.customerName || "N/A"} | Phone: {o.customerPhone || "N/A"}
      </p>
    </div>
  </div>
))}
        </div>
      )}
    </div>
  );
}