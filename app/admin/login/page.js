'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [pass, setPass] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ password: pass }),
    });
    if (res.ok) router.push('/admin/orders');
    else alert('Wrong Password!');
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleLogin} className="p-8 border rounded-xl">
        <h2 className="mb-4 font-bold">Admin Access</h2>
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} className="border p-2 mb-4 w-full" placeholder="Enter Password" />
        <button type="submit" className="bg-blue-600 text-white p-2 w-full">Login</button>
      </form>
    </div>
  );
}