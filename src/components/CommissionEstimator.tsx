'use client';

import { useState } from 'react';
import { Calculator, ArrowRight, Sparkles } from 'lucide-react';
import { createWhatsAppContactLink } from '@/lib/whatsapp';

type BuildType = 'helm' | 'bust' | 'prop' | 'part';
type ScaleType = 'desk' | 'wearable';
type FinishType = 'raw' | 'primed' | 'weathered';

const BUILD_OPTIONS: { id: BuildType; label: string; base: number; formCategory: string }[] = [
  { id: 'helm', label: 'Helmet / Cowl', base: 3400, formCategory: 'Cosplay Prop / Armor' },
  { id: 'prop', label: 'Prop / Gauntlets', base: 1900, formCategory: 'Cosplay Prop / Armor' },
  { id: 'bust', label: 'Bust / Collectible', base: 1800, formCategory: 'Sculptural Bust / Art' },
  { id: 'part', label: 'Engineering Part', base: 1100, formCategory: 'Engineering / Functional Part' },
];

const SCALE_OPTIONS: { id: ScaleType; label: string; mult: number; daysAdd: number }[] = [
  { id: 'desk', label: 'Desktop / Shelf Scale', mult: 1.0, daysAdd: 0 },
  { id: 'wearable', label: 'Full 1:1 Wearable', mult: 1.45, daysAdd: 3 },
];

const FINISH_OPTIONS: { id: FinishType; label: string; mult: number; daysAdd: number; formFinish: string }[] = [
  { id: 'raw', label: 'Raw Print (DIY Sand)', mult: 0.75, daysAdd: 2, formFinish: 'Raw Print (DIY Sand & Paint)' },
  { id: 'primed', label: 'Sanded & Primed', mult: 1.0, daysAdd: 4, formFinish: 'Filler-Primed Matte Grey' },
  { id: 'weathered', label: 'Studio Iron-Oxide', mult: 1.35, daysAdd: 6, formFinish: 'Weathered Rust & Oil Wash' },
];

export function CommissionEstimator({
  onApply,
}: {
  onApply?: (selection: { category: string; finish: string; summary: string }) => void;
}) {
  const [build, setBuild] = useState<BuildType>('helm');
  const [scale, setScale] = useState<ScaleType>('wearable');
  const [finish, setFinish] = useState<FinishType>('weathered');

  const b = BUILD_OPTIONS.find((x) => x.id === build)!;
  const s = SCALE_OPTIONS.find((x) => x.id === scale)!;
  const f = FINISH_OPTIONS.find((x) => x.id === finish)!;

  const mid = Math.round((b.base * s.mult * f.mult) / 100) * 100;
  const low = Math.max(800, Math.round((mid * 0.88) / 100) * 100);
  const high = Math.round((mid * 1.15) / 100) * 100;
  const minDays = 2 + s.daysAdd + f.daysAdd;
  const maxDays = minDays + 3;

  const summaryText = `Estimate: ${b.label} · ${s.label} · ${f.label} (Est. ₹${low.toLocaleString('en-IN')}–₹${high.toLocaleString('en-IN')}, ${minDays}–${maxDays} days)`;
  const waHref = createWhatsAppContactLink(
    `Hi Compound Awesome Co.! I used the Commission Estimator:\n• Type: ${b.label}\n• Scale: ${s.label}\n• Finish: ${f.label}\n• Est. Range: ₹${low.toLocaleString('en-IN')}–₹${high.toLocaleString('en-IN')} (${minDays}–${maxDays} days)\nCan we lock a bench slot?`
  );

  return (
    <div className="bg-parchment-50 border-[3px] border-comic-ink shadow-[6px_6px_0px_0px_var(--comic-shadow)] overflow-hidden">
      <div className="bg-[#0D0F18] text-white px-5 py-3.5 border-b-[3px] border-comic-ink flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-brass-400 text-[#0D0F18] px-2 py-0.5 font-mono text-[10px] font-bold uppercase border border-black">
            <Calculator className="w-3 h-3 inline mr-1" /> Instant Estimator
          </span>
          <h2 className="font-comic text-xl sm:text-2xl text-brass-400 tracking-wide">
            3-Click Commission Ballpark Calculator
          </h2>
        </div>
        <span className="font-mono text-[10px] uppercase text-slate-300">
          No waiting — see ₹ range before messaging
        </span>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-4">
          {/* Step 1: Build Type */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-iron-900">
              1. What are we forging?
            </p>
            <div className="flex flex-wrap gap-2">
              {BUILD_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBuild(opt.id)}
                  className={`px-3 py-1.5 border-2 border-comic-ink font-mono text-xs font-bold transition-all ${
                    build === opt.id
                      ? 'bg-brass-400 text-[#0D0F18] shadow-[2px_2px_0px_0px_var(--comic-shadow)]'
                      : 'bg-parchment-100 text-iron-900 hover:bg-parchment-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Scale */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-iron-900">
              2. Size / Scale
            </p>
            <div className="flex flex-wrap gap-2">
              {SCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScale(opt.id)}
                  className={`px-3 py-1.5 border-2 border-comic-ink font-mono text-xs font-bold transition-all ${
                    scale === opt.id
                      ? 'bg-brass-400 text-[#0D0F18] shadow-[2px_2px_0px_0px_var(--comic-shadow)]'
                      : 'bg-parchment-100 text-iron-900 hover:bg-parchment-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Finish */}
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-iron-900">
              3. Finishing Level
            </p>
            <div className="flex flex-wrap gap-2">
              {FINISH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFinish(opt.id)}
                  className={`px-3 py-1.5 border-2 border-comic-ink font-mono text-xs font-bold transition-all ${
                    finish === opt.id
                      ? 'bg-brass-400 text-[#0D0F18] shadow-[2px_2px_0px_0px_var(--comic-shadow)]'
                      : 'bg-parchment-100 text-iron-900 hover:bg-parchment-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output Card */}
        <div className="lg:col-span-4 bg-[#0D0F18] text-white border-[3px] border-comic-ink p-5 shadow-[5px_5px_0px_0px_#D90429] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-brass-400 font-bold">
              Estimated Quote
            </span>
            <Sparkles className="w-4 h-4 text-brass-400" />
          </div>
          <p className="font-comic text-3xl sm:text-4xl text-brass-400 tracking-wide">
            ₹{low.toLocaleString('en-IN')} – ₹{high.toLocaleString('en-IN')}
          </p>
          <p className="font-mono text-xs text-slate-300">
            Bench Lead Time: <span className="text-white font-bold">{minDays}–{maxDays} days</span>
          </p>
          <div className="pt-2 flex flex-col gap-2">
            {onApply && (
              <button
                type="button"
                onClick={() =>
                  onApply({
                    category: b.formCategory,
                    finish: f.formFinish,
                    summary: summaryText,
                  })
                }
                className="w-full bg-brass-400 hover:bg-white text-[#0D0F18] border border-black px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
              >
                Fill Form Below ↓
              </button>
            )}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-rust-600 hover:bg-rust-500 text-white border border-black px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
            >
              Quote on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
