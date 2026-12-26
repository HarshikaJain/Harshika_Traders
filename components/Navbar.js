"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const router = useRouter();
  const { cartCount, wishlist } = useStore();

  const [isCatOpen, setIsCatOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const categories = ["Mobile", "TV", "AC", "Cooler", "Bluetooth devices", "Watch", "Accessories", "Hp laptop"];
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/aboutus' },
    { name: 'Achievements', href: '/achievements' },
    { name: 'Contact Us', href: '/contactus' },
    { name: 'My Orders', href: '/my-orders' }
  ];

  const anyOpen = isCatOpen || isNavOpen || isSearchOpen;

  const closeAll = () => {
    setIsCatOpen(false);
    setIsNavOpen(false);
    setIsSearchOpen(false);
  };

  useEffect(() => {
    if (!anyOpen) return;

    const handleScroll = () => closeAll();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeAll();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, true);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll, true);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [anyOpen]);

  return (
    <>
      {anyOpen && (
        <div
          onClick={closeAll}
          className="fixed inset-0 z-[998] bg-transparent"
          aria-hidden="true"
        />
      )}

      <nav
        onClick={closeAll}
        className="sticky top-0 z-[1000] w-full bg-white border-b border-slate-200 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* LEFT: CATEGORIES (3 Lines) & LOGO */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsCatOpen((prev) => !prev);
                setIsNavOpen(false);
                setIsSearchOpen(false);
              }}
              className="p-2 text-2xl"
            >
              ☰
            </button>
            <Link href="/" onClick={closeAll} className="flex items-center">
              <img src="/assets/ht_logo.jpg" alt="HT" className="h-10 w-auto" />
              <div className="flex flex-col ml-3">
                <span className="text-lg font-black text-slate-900 leading-none tracking-tighter uppercase">Harshika Traders</span>
                <span className="text-[9px] font-bold text-blue-600 uppercase tracking-[0.2em] mt-1">Ratlam’s Premier</span>
              </div>
            </Link>
          </div>

          {/* RIGHT: SEARCH, SAVED, CART & NAVS (3 Dots) */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="relative flex items-center" onClick={(e) => e.stopPropagation()}>
              {isSearchOpen && (
                <input 
                  className="absolute right-10 w-40 md:w-56 border border-slate-300 p-2 rounded-xl text-sm shadow-lg outline-none focus:border-blue-500 bg-white"
                  placeholder="Search..."
                  value={query}
                  autoFocus
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      closeAll();
                      router.push(`/search?q=${encodeURIComponent(query)}`);
                    }
                  }}
                />
              )}
              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen((prev) => !prev);
                  setIsCatOpen(false);
                  setIsNavOpen(false);
                }}
                className="p-2 text-slate-600 hover:text-blue-600 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeAll();
                router.push('/wishlist');
              }}
              className="hidden sm:inline-block text-sm font-bold text-slate-700 hover:text-blue-600 cursor-pointer"
            >
              Saved ({wishlist.length})
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeAll();
                router.push('/cart');
              }}
              className="text-sm font-bold text-slate-700 hover:text-blue-600 cursor-pointer"
            >
              Cart ({cartCount})
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsNavOpen((prev) => !prev);
                setIsCatOpen(false);
                setIsSearchOpen(false);
              }}
              className="p-2 text-2xl font-bold"
            >
              ⋮
            </button>
          </div>
        </div>

        {/* LEFT MENU: CATEGORIES */}
        {isCatOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute left-0 top-full w-64 bg-white border border-slate-200 shadow-2xl p-6 z-[1001] rounded-b-2xl"
          >
            <p className="text-[10px] uppercase font-black text-slate-400 mb-4 border-b pb-2">Categories</p>
            {categories.map((c) => (
              <Link key={c} href={`/category/${c}`} onClick={closeAll} className="block py-2 font-bold text-slate-700 hover:text-blue-600">
                {c}
              </Link>
            ))}
          </div>
        )}

        {/* RIGHT MENU: NAVIGATIONS */}
        {isNavOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-full w-64 bg-white border border-slate-200 shadow-2xl p-6 z-[1001] rounded-b-2xl"
          >
            <p className="text-[10px] uppercase font-black text-slate-400 mb-4 border-b pb-2">Menu</p>
            {navLinks.map((l) => (
              <Link key={l.name} href={l.href} onClick={closeAll} className="block py-2 font-bold text-slate-700 hover:text-blue-600">
                {l.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}