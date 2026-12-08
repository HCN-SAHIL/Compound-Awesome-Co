'use client';

import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import { formatPaise } from '@/data/catalog';
import { createWhatsAppOrderLink } from '@/lib/whatsapp';

export default function CheckoutPage() {
  const { items, subtotalPaise } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-iron-700 hover:text-rust-600"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Workshop
      </Link>

      <h1 className="font-serif text-3xl font-bold text-iron-900 border-b-[3px] border-comic-ink pb-4">
        Order Request
      </h1>
      <p className="max-w-2xl text-sm text-iron-700">
        Review your selections, then send them to the workshop on WhatsApp. We will confirm availability, shipping,
        and payment arrangements with you directly.
      </p>

      {items.length === 0 ? (
        <div className="workshop-card p-8 text-center space-y-4">
          <p className="font-serif text-xl text-iron-900">Your satchel is empty.</p>
          <Link href="/shop" className="workshop-btn-primary">
            Browse Ready-Made Bench
          </Link>
        </div>
      ) : (
        <section className="max-w-3xl bg-parchment-50 border-[3px] border-comic-ink shadow-[5px_5px_0px_0px_var(--comic-shadow)] p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-xl font-bold text-iron-900">Your selected items</h2>
          <div className="divide-y-2 divide-comic-ink/20">
            {items.map((item) => (
              <div key={`${item.productId}-${item.finish}`} className="flex justify-between gap-4 py-4 text-sm">
                <div>
                  <p className="font-medium text-iron-900">{item.name} × {item.quantity}</p>
                  <p className="font-mono text-[10px] text-brass-600 uppercase">{item.sku} · {item.finish}</p>
                </div>
                <span className="font-mono shrink-0">{formatPaise(item.unitPricePaise * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t-2 border-comic-ink/30 pt-4 font-mono font-bold text-iron-900">
            <span>Merchandise subtotal</span>
            <span>{formatPaise(subtotalPaise)}</span>
          </div>
          <a
            href={createWhatsAppOrderLink(items)}
            target="_blank"
            rel="noopener noreferrer"
            className="workshop-btn-primary w-full"
          >
            <MessageCircle className="w-4 h-4" /> Send Order on WhatsApp
          </a>
          <p className="text-xs text-iron-700">
            WhatsApp opens with your item details ready. Tap Send there to contact the workshop; shipping and payment
            are arranged directly with the team.
          </p>
        </section>
      )}
    </div>
  );
}
