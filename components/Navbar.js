"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { client } from '../sanity/lib/client';

export default function Navbar() {
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const categories = ["Mobile", "TV", "AC", "Cooler", "Bluetooth devices", "Watch", "Hp laptop"];
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/aboutus' },
    { name: 'Achievements', href: '/achievements' },
    { name: 'Contact Us', href: '/contactus' },
    { name: 'My Orders', href: '/my-orders' }
  ];

  return (
    <nav className="sticky top-0 z-[1000] w-full bg-white border-b border-slate-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LEFT: CATEGORIES (3 Lines) & LOGO */}
        <div className="flex items-center gap-4">
          <button onClick={() => setIsCatOpen(!isCatOpen)} className="p-2 text-2xl">☰</button>
          <Link href="/" className="flex items-center">
            <img src="/assets/ht_logo.jpg" alt="HT" className="h-10 w-auto" />
            <div className="flex flex-col ml-3">
              <span className="text-lg font-black text-slate-900 leading-none tracking-tighter uppercase">Harshika Traders</span>
              <span className="text-[9px] font-bold text-blue-600 uppercase tracking-[0.2em] mt-1">Ratlam’s Premier</span>
            </div>
          </Link>
        </div>

        {/* RIGHT: SEARCH ICON & NAVS (3 Dots) */}
        <div className="flex items-center gap-4">
          <div className="relative flex items-center">
            {isSearchOpen && (
              <input 
                className="absolute right-10 w-40 md:w-56 border border-slate-300 p-2 rounded-xl text-sm shadow-lg outline-none focus:border-blue-500"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (window.location.href = `/search?q=${encodeURIComponent(query)}`)}
              />
            )}
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-2 text-slate-600 hover:text-blue-600 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
          </div>
          <button onClick={() => setIsNavOpen(!isNavOpen)} className="p-2 text-2xl font-bold">⋮</button>
        </div>
      </div>

      {/* LEFT MENU: CATEGORIES */}
      {isCatOpen && (
        <div className="absolute left-0 top-full w-64 bg-white border border-slate-200 shadow-2xl p-6 z-[999] rounded-b-2xl">
          <p className="text-[10px] uppercase font-black text-slate-400 mb-4 border-b pb-2">Categories</p>
          {categories.map(c => <Link key={c} href={`/category/${c}`} onClick={() => setIsCatOpen(false)} className="block py-2 font-bold text-slate-700 hover:text-blue-600">{c}</Link>)}
        </div>
      )}

      {/* RIGHT MENU: NAVIGATIONS */}
      {isNavOpen && (
        <div className="absolute right-0 top-full w-64 bg-white border border-slate-200 shadow-2xl p-6 z-[999] rounded-b-2xl">
          <p className="text-[10px] uppercase font-black text-slate-400 mb-4 border-b pb-2">Menu</p>
          {navLinks.map(l => <Link key={l.name} href={l.href} onClick={() => setIsNavOpen(false)} className="block py-2 font-bold text-slate-700 hover:text-blue-600">{l.name}</Link>)}
        </div>
      )}
    </nav>
  );
}