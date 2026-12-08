'use client';

import Link from 'next/link';
import { Hammer, ShoppingBag, Menu, X, User, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from './CartProvider';

export function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('cac_theme') : null;
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('cac_theme', next ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-40 bg-parchment-50 border-b-[3px] border-comic-ink transition-colors">
      <div className="bg-[#0D0F18] text-brass-400 text-[11px] font-mono font-bold tracking-[0.16em] uppercase py-1.5 px-4 text-center border-b-2 border-comic-ink">
        ISSUE #01 · Handmade Engineering · Art · Craft · Collectibles · Cosplay Props — Free Shipping Over ₹1,999
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-10 h-10 bg-rust-600 text-white border-[2.5px] border-comic-ink flex items-center justify-center shadow-[3px_3px_0px_0px_var(--comic-shadow)] group-hover:bg-rust-500 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
            <Hammer className="w-5 h-5" />
          </span>
          <div>
            <span className="font-comic text-2xl sm:text-[26px] tracking-wider text-iron-900 block leading-none">
              Compound Awesome Co.
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-patina-600">
              Awesomeness Formulated
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 font-mono text-xs font-bold uppercase tracking-[0.14em] text-iron-900">
          <Link href="/shop" className="hover:text-rust-600 hover:underline decoration-[3px] underline-offset-4 transition-colors">
            Shop
          </Link>
          <Link href="/commissions" className="hover:text-rust-600 hover:underline decoration-[3px] underline-offset-4 transition-colors">
            Commissions
          </Link>
          <Link href="/makers" className="hover:text-rust-600 hover:underline decoration-[3px] underline-offset-4 transition-colors">
            Makers
          </Link>
          <Link href="/workshop" className="hover:text-rust-600 hover:underline decoration-[3px] underline-offset-4 transition-colors">
            The Workshop
          </Link>
          <Link href="/account" className="hover:text-rust-600 hover:underline decoration-[3px] underline-offset-4 transition-colors inline-flex items-center gap-1">
            <User className="w-3.5 h-3.5" /> Account
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 border-[2.5px] border-comic-ink bg-parchment-200 px-2.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-iron-900 shadow-[3px_3px_0px_0px_var(--comic-shadow)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
            aria-label={darkMode ? 'Switch to normal mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to Normal Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-brass-400" /> : <Moon className="w-4 h-4 text-iron-900" />}
            <span className="hidden sm:inline">{darkMode ? 'Normal' : 'Dark'}</span>
          </button>

          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 border-[2.5px] border-comic-ink bg-brass-400 px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D0F18] shadow-[3px_3px_0px_0px_var(--comic-shadow)] hover:bg-brass-300 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
            aria-label="Open workshop basket"
          >
            <ShoppingBag className="w-4 h-4 text-rust-600" />
            <span>Basket</span>
            <span className="bg-rust-600 text-white border border-[#0D0F18] px-1.5 py-0.5 text-[10px] font-bold">
              {totalItems}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 border-[2.5px] border-comic-ink bg-parchment-100 text-iron-900 shadow-[2px_2px_0px_0px_var(--comic-shadow)]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t-[3px] border-comic-ink bg-parchment-200 px-4 py-4 space-y-3 font-mono text-xs font-bold uppercase tracking-[0.16em]">
          <Link href="/shop" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900 hover:text-rust-600">
            Shop
          </Link>
          <Link href="/commissions" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900 hover:text-rust-600">
            Commissions
          </Link>
          <Link href="/makers" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900 hover:text-rust-600">
            Makers
          </Link>
          <Link href="/workshop" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900 hover:text-rust-600">
            The Workshop
          </Link>
          <Link href="/account" onClick={() => setMobileOpen(false)} className="block py-1.5 text-iron-900 hover:text-rust-600">
            Account
          </Link>
        </div>
      )}
    </header>
  );
}
