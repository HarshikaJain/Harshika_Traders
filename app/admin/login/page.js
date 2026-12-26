'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [pass, setPass] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    // This prevents the page from refreshing when you hit Enter or click the button
    e.preventDefault(); 
    
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pass }),
    });

    if (res.ok) {
      router.push('/admin/orders');
    } else {
      alert('Wrong Password!');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      {/* Adding onSubmit here ensures the Enter key works automatically */}
      <form onSubmit={handleLogin} className="p-8 border rounded-xl shadow-lg">
        <h2 className="mb-4 font-bold text-xl">Admin Access</h2>
        <input 
          type="password" 
          value={pass} 
          onChange={(e) => setPass(e.target.value)} 
          className="border p-2 mb-4 w-full rounded" 
          placeholder="Enter Password" 
          required
        />
        {/* Using type="submit" ensures this button triggers the form's onSubmit */}
        <button type="submit" className="bg-blue-600 text-white p-2 w-full rounded">
          Login
        </button>
      </form>
    </div>
  );
}