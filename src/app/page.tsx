import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Hammer, Layers, Paintbrush, ShieldCheck, Wrench } from 'lucide-react';
import { CRAFT_CATEGORIES, CRAFT_PRODUCTS, MAKERS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { ReviewsSection } from '@/components/ReviewsSection';
import { FounderSpotlight } from '@/components/FounderSpotlight';
import { LookbookSection } from '@/components/LookbookSection';
import { DropEventBanner } from '@/components/DropEventBanner';

export default function HomePage() {
  const featured = CRAFT_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      <DropEventBanner />
      {/* HERO: Superhero Comic-Panel Spread */}
      <section className="relative border-b-[3px] border-comic-ink bg-parchment-100 comic-halftone overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="guild-stamp">
              <Hammer className="w-3.5 h-3.5" /> Issue #01 · Engineering, Art &amp; Props
            </span>

            <h1 className="font-comic text-5xl sm:text-6xl lg:text-[68px] text-iron-900 leading-[1.0] tracking-wide">
              Raw Filament, <br />
              <span className="text-rust-600 drop-shadow-[3px_3px_0px_#FFD100]">Iron-Weathered</span> Soul.
            </h1>

            <p className="text-base sm:text-lg text-iron-800 bg-parchment-50 border-[3px] border-comic-ink p-4 shadow-[5px_5px_0px_0px_var(--comic-shadow)] leading-relaxed max-w-xl">
              Step into a working workshop. We craft ready-made collectibles, battle-scarred cosplay props,
              downloadable maker patterns, and bespoke commissions—built by our bench and partner artisans.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/shop" className="workshop-btn-primary">
                Browse the Bench <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/commissions" className="workshop-btn-secondary">
                Commission a Piece
              </Link>
            </div>

            <div className="pt-5 border-t-[3px] border-comic-ink grid grid-cols-3 gap-4 font-mono text-xs">
              <div className="bg-parchment-50 border-[2.5px] border-comic-ink p-2.5 shadow-[3px_3px_0px_0px_var(--comic-shadow)]">
                <p className="text-iron-900 font-bold text-sm sm:text-base">Physical &amp; STL</p>
                <p className="text-patina-600 font-bold uppercase tracking-wider text-[10px]">Shipped &amp; Digital</p>
              </div>
              <div className="bg-parchment-50 border-[2.5px] border-comic-ink p-2.5 shadow-[3px_3px_0px_0px_var(--comic-shadow)]">
                <p className="text-iron-900 font-bold text-sm sm:text-base">Hand-Patina</p>
                <p className="text-patina-600 font-bold uppercase tracking-wider text-[10px]">Iron, Brass &amp; Soot</p>
              </div>
              <div className="bg-parchment-50 border-[2.5px] border-comic-ink p-2.5 shadow-[3px_3px_0px_0px_var(--comic-shadow)]">
                <p className="text-iron-900 font-bold text-sm sm:text-base">Guild Makers</p>
                <p className="text-patina-600 font-bold uppercase tracking-wider text-[10px]">Multi-Bench Craft</p>
              </div>
            </div>
          </div>

          {/* 3-Panel Comic Page Spread */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 workshop-card comic-float p-2.5 relative flex flex-col justify-between">
              <div className="relative overflow-hidden border-2 border-comic-ink flex-1">
                <Image
                  src="/images/iron-man-mk1.jpg"
                  alt="Mk. I Hammered Cave-Forge Helm"
                  width={700}
                  height={700}
                  sizes="(max-width: 1024px) 58vw, 360px"
                  className="w-full h-72 sm:h-80 object-cover"
                />
                <span className="absolute top-2 left-2 bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#0D0F18]">
                  Panel 01
                </span>
              </div>
              <div className="pt-2.5 pb-1 px-1 flex justify-between items-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-iron-900">
                <span>Mk. I Iron-Oxide Helm</span>
                <span className="bg-rust-600 text-white px-2 py-0.5 border border-comic-ink">Collectibles</span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-4">
              <div className="workshop-card comic-float-delayed p-2 flex-1 flex flex-col justify-between">
                <div className="relative overflow-hidden border-2 border-comic-ink">
                  <Image
                    src="/images/batarang-kit.jpg"
                    alt="Gunmetal Batarang Armory Set"
                    width={500}
                    height={400}
                    sizes="(max-width: 1024px) 42vw, 260px"
                    className="w-full h-32 sm:h-36 object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                    Panel 02
                  </span>
                </div>
                <p className="pt-2 px-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-iron-900 truncate">
                  Armory Batarang Kit
                </p>
              </div>
              <div className="workshop-card p-2 flex-1 flex flex-col justify-between">
                <div className="relative overflow-hidden border-2 border-comic-ink">
                  <Image
                    src="/images/custom-showcase.jpg"
                    alt="Custom workshop showcase"
                    width={500}
                    height={400}
                    sizes="(max-width: 1024px) 42vw, 260px"
                    className="w-full h-32 sm:h-36 object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-[#0055CC] text-white border-2 border-[#0D0F18] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                    Panel 03
                  </span>
                </div>
                <p className="pt-2 px-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-iron-900 truncate">
                  Bespoke Forge Work
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE FIVE CRAFTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <div className="pb-5 border-b-[3px] border-comic-ink flex items-end justify-between">
          <div>
            <span className="guild-stamp">
              Five Disciplines
            </span>
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">
              Explore by Craft
            </h2>
          </div>
          <Link href="/shop" className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-rust-600 hover:underline decoration-2">
            Full Catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
          {CRAFT_CATEGORIES.map((c, idx) => (
            <Link
              key={c.name}
              href="/shop"
              className="workshop-card p-4 flex flex-col justify-between gap-2"
            >
              <span className="inline-block w-fit bg-brass-400 border-2 border-[#0D0F18] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0D0F18] uppercase tracking-[0.14em]">
                Panel 0{idx + 1}
              </span>
              <h3 className="font-comic text-2xl text-iron-900">{c.name}</h3>
              <p className="text-xs text-iron-700 leading-relaxed">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED SPECIMENS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-[3px] border-comic-ink">
          <div>
            <span className="makers-mark">
              From the Workbench
            </span>
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">Featured Pieces</h2>
          </div>
          <Link
            href="/shop"
            className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-rust-600 hover:underline decoration-2"
          >
            View All {CRAFT_PRODUCTS.length} Works →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* COMMISSION CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-[#0055CC] text-white border-[3px] border-comic-ink shadow-[8px_8px_0px_0px_var(--comic-shadow)] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-block bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-[2px_2px_0px_0px_#0D0F18]">
              Bespoke Made-to-Order Commissions
            </span>
            <h2 className="font-comic text-3xl sm:text-4xl text-white tracking-wide">
              Have a Custom Prop, Bust, or Mechanical Part in Mind?
            </h2>
            <p className="text-sm text-white/90 leading-relaxed max-w-2xl">
              Send your idea, reference photos, or .STL/.STEP file. We quote material &amp; weathering, take a
              deposit, share bench progress photos, and ship only after your approval.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/commissions"
              className="workshop-btn-secondary"
            >
              Request a Commission <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* MAKERS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between pb-6 border-b-[3px] border-comic-ink">
          <div>
            <span className="guild-stamp">
              Craftsman
            </span>
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">Founder &amp; Partner Benches</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/compound_awesome_co?evlk=MTY3Z2hwMDVqY3A5cA=="
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] shadow-[2px_2px_0px_0px_#0D0F18] hover:bg-rust-600 hover:text-white transition-colors"
            >
              @compound_awesome_co →
            </a>
            <a
              href="https://www.instagram.com/neerav_skywalker_?bqrl=MTA1aTRxNGtocm16NQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="bg-parchment-50 text-iron-900 border-2 border-comic-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] shadow-[2px_2px_0px_0px_var(--comic-shadow)] hover:bg-brass-400 hover:text-[#0D0F18] transition-colors"
            >
              Co-Founder IG →
            </a>
            <Link href="/makers" className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-rust-600 hover:underline decoration-2">
              Open Craftsman Profile →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {MAKERS.map((m) => (
            <Link key={m.id} href={`/makers/${m.slug}`} className="workshop-card p-5 flex gap-4 items-start">
              <Image
                src={m.portrait}
                alt={m.name}
                width={160}
                height={160}
                sizes="80px"
                className="w-20 h-20 object-cover border-[2.5px] border-comic-ink shrink-0 shadow-[3px_3px_0px_0px_var(--comic-shadow)]"
              />
              <div className="space-y-1">
                <span className="makers-mark">{m.craftFocus}</span>
                <h3 className="font-comic text-2xl text-iron-900">{m.name}</h3>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-patina-600">{m.location}</p>
                <p className="text-xs text-iron-700 line-clamp-2 pt-1">{m.story}</p>
              </div>
            </Link>
          ))}
        </div>

        <FounderSpotlight />
      </section>

      {/* SEPARATE COLLAPSIBLE LOOKBOOK */}
      <LookbookSection />

      {/* CRAFTSMANSHIP PROCESS */}
      <section id="craft" className="bg-parchment-200 comic-halftone border-y-[3px] border-comic-ink my-8 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="guild-stamp">
              Origin Story · 4-Panel Process
            </span>
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">
              Engineering Rigor Meets Old-World Weathering
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Layers,
                step: '01 · Structural Slice',
                title: 'Load-Bearing Geometry',
                desc: 'Tuned wall perimeters, brass heat-set inserts, and gyroid infill built for real handling.',
              },
              {
                icon: Wrench,
                step: '02 · Bench Sanding',
                title: 'Zero Layer-Line Trace',
                desc: 'Progressive wet-sanding and filler-priming until seams vanish like cast metal.',
              },
              {
                icon: Paintbrush,
                step: '03 · Oxide & Patina',
                title: 'Hand-Brushed Rust',
                desc: 'Layered iron-oxide washes, graphite rubs, and oil grime for authentic lived-in character.',
              },
              {
                icon: ShieldCheck,
                step: '04 · Sealed Dispatch',
                title: 'Crate-Grade Packing',
                desc: 'Matte UV clear-coat and custom-fitted foam bracing for safe transit.',
              },
            ].map((item) => (
              <div key={item.step} className="stitched-panel space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] bg-brass-400 border-2 border-[#0D0F18] px-2 py-0.5 text-[#0D0F18]">
                    {item.step}
                  </span>
                  <item.icon className="w-5 h-5 text-rust-600" />
                </div>
                <h3 className="font-comic text-2xl text-iron-900">{item.title}</h3>
                <p className="text-sm text-iron-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTOR REVIEWS */}
      <ReviewsSection />
    </div>
  );
}
