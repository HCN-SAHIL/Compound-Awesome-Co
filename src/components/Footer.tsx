import Link from 'next/link';
import { Hammer, MessageCircle } from 'lucide-react';
import { createWhatsAppContactLink } from '@/lib/whatsapp';

export function Footer() {
  return (
    <footer className="bg-[#0D0F18] text-slate-100 border-t-4 border-brass-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-rust-600 text-white border-2 border-brass-400 flex items-center justify-center shadow-[3px_3px_0px_0px_#FFD100]">
              <Hammer className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-comic text-2xl tracking-wider text-white">Compound Awesome Co.</h3>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brass-400">
                Awesomeness Formulated
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            An artisanal engineering &amp; fabrication workshop crafting weathered cosplay props, collector busts,
            desk hardware, and bespoke 3D-printed commissions. Every piece is sanded, primed, and patinated by hand.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0D0F18]">
            <span className="bg-brass-400 border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#D90429]">Hand-Weathered</span>
            <span className="bg-brass-400 border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#D90429]">Small-Batch Forge</span>
            <span className="bg-brass-400 border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#D90429]">Ships Across India</span>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-brass-400">Workshop</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><Link href="/shop" className="hover:text-brass-400 transition-colors">Ready-Made Bench</Link></li>
            <li><Link href="/commissions" className="hover:text-brass-400 transition-colors">Request Custom Commission</Link></li>
            <li><Link href="/checkout" className="hover:text-brass-400 transition-colors">Order via WhatsApp</Link></li>
            <li><Link href="/admin" className="hover:text-brass-400 transition-colors">Forge Ledger (Admin)</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-brass-400">Direct Bench Line</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Scan to message the workshop directly on WhatsApp for custom sizing, prop timelines, or bulk guild orders.
          </p>
          <div className="inline-block bg-white p-2 border-[3px] border-brass-400 shadow-[4px_4px_0px_0px_#D90429]">
            <img
              src="/images/whatsapp-qr.jpg"
              alt="Compound Awesome Co. WhatsApp QR"
              className="w-24 h-24 object-cover"
            />
          </div>
          <a
            href={createWhatsAppContactLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="workshop-btn-secondary w-fit text-white border-brass-400 hover:bg-brass-400 hover:text-[#0D0F18]"
          >
            <MessageCircle className="w-4 h-4" /> Message the workshop
          </a>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 px-4 text-center font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
        © {new Date().getFullYear()} Compound Awesome Co. · Crafted with Iron, Resin &amp; Patience
      </div>
    </footer>
  );
}
