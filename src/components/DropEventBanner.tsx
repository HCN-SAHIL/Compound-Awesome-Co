'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Flame, Calendar, ArrowRight, X } from 'lucide-react';

export function DropEventBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="bg-[#0D0F18] text-white border-b-[3px] border-comic-ink px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1 bg-rust-600 text-white border border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider comic-badge-pulse">
            <Flame className="w-3 h-3" /> Batch #05 &amp; Comic Con Slots
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-brass-400 font-bold">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            Mumbai / Pune Convention Custom Builds Open · 4 Bench Slots Left This Week
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/commissions"
            className="inline-flex items-center gap-1 bg-brass-400 hover:bg-rust-600 text-[#0D0F18] hover:text-white border border-black px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
          >
            Claim a Slot <ArrowRight className="w-3 h-3" />
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss drop banner"
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
