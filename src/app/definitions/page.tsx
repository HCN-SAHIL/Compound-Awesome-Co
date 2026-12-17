import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Cpu,
  ExternalLink,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { createWhatsAppContactLink } from '@/lib/whatsapp';

const INDEX_GROUPS = [
  {
    group: 'Overview',
    items: [{ id: 'how-it-works', label: 'How 3D Printing Works' }],
  },
  {
    group: 'Build & Finish Stages',
    items: [
      { id: 'raw-print', label: 'Raw Print' },
      { id: 'half-finished', label: 'Half-Finished' },
      { id: 'finished', label: 'Finished / Weathered' },
    ],
  },
  {
    group: '3D Printing Materials',
    items: [
      { id: 'pla', label: 'PLA / PLA+' },
      { id: 'petg', label: 'PETG' },
      { id: 'resin', label: 'Resin (SLA/MSLA)' },
      { id: 'tpu', label: 'TPU (Flexible)' },
      { id: 'material-comparison', label: 'Comparison Table' },
    ],
  },
  {
    group: 'Workshop Glossary',
    items: [{ id: 'workshop-terms', label: 'Common Workshop Terms' }],
  },
];

const FINISH_STAGES = [
  {
    id: 'raw-print',
    stage: 'Stage 01 · Raw',
    title: 'Raw Print',
    summary:
      'Fresh off the printer with supports removed — no sanding, priming, or painting.',
    expect: [
      'Visible layer lines and seam joins',
      'Supports snapped off cleanly',
      'Full structural strength intact',
    ],
    bestFor:
      'DIY makers and cosplayers who want to sand, prime, and paint the prop themselves on a lower budget.',
    details:
      'In additive manufacturing, parts are built layer by layer directly from a sliced 3D mesh (such as an STL or 3MF file). A raw print preserves the exact geometry straight from the build plate, keeping the natural filament or cured resin surface ready for your own sandpaper, spot putty, and primer.',
    referenceLabel: 'Wikipedia: 3D Printing',
    referenceHref: 'https://en.wikipedia.org/wiki/3D_printing',
  },
  {
    id: 'half-finished',
    stage: 'Stage 02 · Prepped',
    title: 'Half-Finished Product',
    summary:
      'Sanded, seam-filled, and filler-primed — smooth surface ready for your own paint job.',
    expect: [
      'Layer lines mostly removed',
      'Gaps filled and wet-sanded',
      'Coated in neutral primer',
    ],
    bestFor:
      'Collectors or artists who want the hard prep work done at the bench and prefer doing custom colors themselves.',
    details:
      'Multi-part props are bonded, seams are filled with automotive-grade body filler or putty, and the surface is progressively wet-sanded through fine grits before receiving a high-build primer coat. Priming seals the surface, reveals any micro-imperfections, and gives acrylics or lacquers strong adhesion.',
    referenceLabel: 'Wikipedia: Primer (Paint)',
    referenceHref: 'https://en.wikipedia.org/wiki/Primer_(paint)',
  },
  {
    id: 'finished',
    stage: 'Stage 03 · Display-Ready',
    title: 'Finished / Hand-Weathered Product',
    summary:
      'Complete, display-ready or convention-ready piece crafted to final look.',
    expect: [
      'Multi-stage sanding and surface smoothing',
      'Layered paint, iron-oxide patina washes, and dry-brushed highlights',
      'Optional hardware/straps and protective UV matte clear-coat',
    ],
    bestFor:
      'Buyers who want a shelf-ready collectible or camera-ready cosplay prop straight out of the box.',
    details:
      'After base coats and metallic finishes, each piece is hand-weathered using dark washes, soot shading, and dry-brushing to mimic real metal wear, battle damage, or aged patina. A final matte or satin UV clear-coat locks in the finish against handling and convention wear.',
    referenceLabel: 'Wikipedia: Patina & Surface Finishing',
    referenceHref: 'https://en.wikipedia.org/wiki/Patina',
  },
];

const MATERIALS = [
  {
    id: 'pla',
    name: 'PLA / PLA+',
    badge: 'Rigid Bio-Polymer',
    characteristics:
      'Polylactic acid is a biodegradable thermoplastic polyester derived from renewable plant starches (like corn or sugarcane), offering crisp surface detail and rigid structure.',
    pros: 'Sharp edges, minimal warping during printing, clean layer adhesion, lightweight, and ideal for intricate display geometry.',
    care: 'Low heat deflection (~55°C): avoid leaving PLA props in high heat such as parked cars in direct summer sun.',
    useCases: 'Indoor busts, shelf collectibles, and static display props.',
    details:
      'PLA+ is an impact-modified formulation of standard PLA with improved toughness and reduced brittleness, making it our go-to filament for detailed busts, helmets, and display replicas.',
    wikiLabel: 'Wikipedia: Polylactic acid (PLA)',
    wikiHref: 'https://en.wikipedia.org/wiki/Polylactic_acid',
  },
  {
    id: 'petg',
    name: 'PETG',
    badge: 'Impact & Heat Resistant',
    characteristics:
      'Glycol-modified Polyethylene Terephthalate is a durable thermoplastic polyester that balances strength, slight flexibility, and higher temperature tolerance.',
    pros: 'Tougher under mechanical stress, resists cracking on impact, and handles warmer environments (~75°C) better than PLA.',
    care: 'Keep away from harsh chemical solvents; clean gently with mild soap and water.',
    useCases: 'Functional desk mounts, clamps, mechanical brackets, and wearable cosplay rigs or armor.',
    details:
      'Unlike rigid PLA, PETG bends slightly before breaking, which makes it ideal for functional hardware, snap-fit joints, and convention armor that needs to survive real movement.',
    wikiLabel: 'Wikipedia: PETG (Polyethylene terephthalate)',
    wikiHref: 'https://en.wikipedia.org/wiki/Polyethylene_terephthalate',
  },
  {
    id: 'resin',
    name: 'Photopolymer Resin (SLA/MSLA)',
    badge: 'Ultra-Fine Detail',
    characteristics:
      'Liquid photosensitive resin cured layer by layer with UV light (vat photopolymerization) to achieve microscopic surface precision.',
    pros: 'Virtually invisible layer lines, razor-sharp edges, and smooth micro-textures for crests, emblems, and fine sculpts.',
    care: 'Standard cured resin is stiffer and more brittle than PETG—avoid hard drops onto tile or concrete.',
    useCases: 'Rings, crests, emblems, faceplates, and high-detail miniature sculpts.',
    details:
      'After printing, resin parts are washed in isopropyl alcohol to remove uncured monomer and post-cured under UV light to reach full hardness and dimensional stability.',
    wikiLabel: 'Wikipedia: Stereolithography (SLA)',
    wikiHref: 'https://en.wikipedia.org/wiki/Stereolithography',
  },
  {
    id: 'tpu',
    name: 'TPU (Flexible)',
    badge: 'Flexible Elastomer',
    characteristics:
      'Thermoplastic polyurethane is a rubber-like, elastic polymer with high abrasion, oil, and tear resistance.',
    pros: 'Bendable and shock-absorbing without snapping, comfortable against skin or under rigid armor plates.',
    care: 'Store flat or hung naturally so flexible straps and gaskets do not develop long-term creases.',
    useCases: 'Gauntlet straps, grips, gaskets, and wearable padding.',
    details:
      'Printed via direct-drive extrusion to prevent buckling, TPU bridges the gap between hard 3D-printed shells and soft wearable gear.',
    wikiLabel: 'Wikipedia: Thermoplastic polyurethane (TPU)',
    wikiHref: 'https://en.wikipedia.org/wiki/Thermoplastic_polyurethane',
  },
];

const COMPARISON_ROWS = [
  {
    material: 'PLA / PLA+',
    detail: 'High',
    durability: 'Moderate (Rigid)',
    heat: 'Low (~55°C)',
    bestUse: 'Indoor busts, shelf collectibles, display props',
  },
  {
    material: 'PETG',
    detail: 'Good',
    durability: 'High (Impact-resistant)',
    heat: 'Moderate (~75°C)',
    bestUse: 'Desk mounts, clamps, wearable armor & rigs',
  },
  {
    material: 'Photopolymer Resin',
    detail: 'Ultra-Fine',
    durability: 'Moderate (Brittle on drop)',
    heat: 'Moderate (~60–70°C)',
    bestUse: 'Rings, crests, emblems, faceplates, miniatures',
  },
  {
    material: 'TPU (Flexible)',
    detail: 'Good',
    durability: 'Very High (Bendable)',
    heat: 'Moderate (~80°C)',
    bestUse: 'Gauntlet straps, grips, gaskets, wearable padding',
  },
];

const WORKSHOP_TERMS = [
  {
    term: 'Infill Density',
    summary: 'How solid vs. hollow a 3D print is inside its outer walls.',
    explanation:
      'Slicers generate an internal lattice (such as gyroid or grid infill) between the outer shell walls. Higher infill (40–100%) adds weight and load-bearing strength; lower infill (10–20%) keeps large cosplay helmets light for long wear.',
  },
  {
    term: 'Layer Height',
    summary: 'Vertical slice thickness — controls surface smoothness vs. print time.',
    explanation:
      'Measured in millimeters or microns (typically 0.12 mm–0.24 mm for FDM filaments and 0.03 mm–0.05 mm for SLA resin). Finer layer heights capture sharper sculpt details and minimize visible stepping.',
  },
  {
    term: 'Clear-Coat / Sealing',
    summary: 'Matte or satin protective finish guarding against UV rays and scratches.',
    explanation:
      'A final clear acrylic or urethane lacquer sprayed over painted and weathered pieces to seal pigments, unify sheen, and protect against fingerprints, moisture, and sunlight.',
  },
  {
    term: 'Heat-Set Inserts',
    summary: 'Brass metal threads melted into prints for sturdy, repeatable screw assembly.',
    explanation:
      'Knurled brass threaded inserts are pressed into printed bosses with a heated tip so screws bite into solid metal instead of stripping plastic—essential for serviceable gauntlets, mounts, and props.',
  },
];

export default function DefinitionsPage() {
  const whatsappUrl = createWhatsAppContactLink();

  return (
    <div className="bg-parchment-100">
      {/* HERO HEADER */}
      <section className="border-b-[3px] border-comic-ink bg-parchment-100 comic-halftone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-rust-600 hover:underline decoration-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>

            <span className="inline-flex items-center gap-2 bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] shadow-[2px_2px_0px_0px_#0D0F18]">
              Workshop Reference · English Edition
            </span>
          </div>

          <div className="space-y-3 max-w-3xl">
            <span className="guild-stamp">
              <BookOpen className="w-3.5 h-3.5" /> CACo. Workshop Reference
            </span>
            <h1 className="font-comic text-4xl sm:text-5xl lg:text-6xl text-iron-900 leading-none tracking-wide">
              Definitions, Finishes &amp; Materials Index
            </h1>
            <p className="text-base sm:text-lg text-iron-800 bg-parchment-50 border-[3px] border-comic-ink p-4 shadow-[5px_5px_0px_0px_var(--comic-shadow)] leading-relaxed">
              Not sure what a Raw Print vs. a Finished build means, or which material suits your prop? Use this quick index before requesting a quote.
            </p>
          </div>
        </div>
      </section>

      {/* JUMP-LINK TABLE OF CONTENTS (INDEX BAR) */}
      <nav
        id="index-top"
        aria-label="Definitions and Materials Index"
        className="border-b-[3px] border-comic-ink bg-parchment-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          {INDEX_GROUPS.map((group) => (
            <div key={group.group} className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-patina-600">
                {group.group}:
              </span>
              {group.items.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="bg-parchment-50 border-2 border-comic-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-iron-900 shadow-[2px_2px_0px_0px_var(--comic-shadow)] hover:bg-brass-400 hover:text-[#0D0F18] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* HOW 3D PRINTING WORKS */}
        <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-36 space-y-6">
          <div className="border-b-[3px] border-comic-ink pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="guild-stamp">
                <Cpu className="w-3.5 h-3.5" /> Additive Manufacturing Basics
              </span>
              <h2 id="how-it-works-heading" className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">
                How 3D Printing Works at Our Bench
              </h2>
            </div>
            <p className="font-mono text-xs text-iron-700">
              From digital CAD/STL mesh to physical prop.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="stitched-panel space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="makers-mark">Material Extrusion</span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-patina-600">
                  FDM / FFF
                </span>
              </div>
              <h3 className="font-comic text-2xl text-iron-900">
                Fused Filament Fabrication (FDM / FFF)
              </h3>
              <p className="text-sm text-iron-700 leading-relaxed">
                A continuous spool of solid thermoplastic filament (such as PLA+, PETG, or TPU) is fed into a heated nozzle (hotend), melted, and deposited layer by layer onto a build plate following a computer-generated toolpath. This method excels at large structural props, helmets, armor plates, and functional mounts.
              </p>
              <a
                href="https://en.wikipedia.org/wiki/Fused_filament_fabrication"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-patina-600 hover:underline pt-1"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Wikipedia: Fused Filament Fabrication
              </a>
            </article>

            <article className="stitched-panel space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="makers-mark">Vat Photopolymerization</span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-patina-600">
                  SLA / MSLA
                </span>
              </div>
              <h3 className="font-comic text-2xl text-iron-900">
                Stereolithography &amp; Resin Printing (SLA / MSLA)
              </h3>
              <p className="text-sm text-iron-700 leading-relaxed">
                Instead of melting plastic filament, resin printers use a targeted UV light source (laser or masked LCD screen) to selectively cure liquid photopolymer resin inside a vat, hardening one ultra-thin layer at a time. Parts are then washed in isopropyl alcohol and UV-cured for razor-sharp detail.
              </p>
              <a
                href="https://en.wikipedia.org/wiki/Stereolithography"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-patina-600 hover:underline pt-1"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Wikipedia: Stereolithography
              </a>
            </article>
          </div>
        </section>

        {/* SECTION A: BUILD & FINISH STAGES */}
        <section aria-labelledby="finish-stages-heading" className="space-y-6">
          <div className="border-b-[3px] border-comic-ink pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="guild-stamp">
                <Layers className="w-3.5 h-3.5" /> Section A · Bench Progression
              </span>
              <h2 id="finish-stages-heading" className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">
                Build &amp; Finish Stages
              </h2>
            </div>
            <p className="font-mono text-xs text-iron-700">
              Choose how much bench work you want us to complete.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FINISH_STAGES.map((stage) => (
              <article
                key={stage.id}
                id={stage.id}
                className="scroll-mt-36 workshop-card p-6 flex flex-col justify-between gap-5 bg-parchment-50"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] shadow-[2px_2px_0px_0px_#0D0F18]">
                      {stage.stage}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-patina-600">
                      #{stage.id}
                    </span>
                  </div>

                  <h3 className="font-comic text-3xl text-iron-900">{stage.title}</h3>

                  <p className="text-sm font-medium text-iron-800 leading-relaxed bg-parchment-200 border-2 border-comic-ink p-3">
                    {stage.summary}
                  </p>

                  <div>
                    <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-rust-600 mb-2">
                      What to Expect
                    </h4>
                    <ul className="space-y-1.5 text-sm text-iron-700 list-disc pl-5">
                      {stage.expect.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t-2 border-dashed border-comic-ink/25 pt-3">
                    <p className="text-xs text-iron-800 leading-relaxed">
                      <span className="font-mono font-bold uppercase tracking-wider text-patina-600">Best for: </span>
                      {stage.bestFor}
                    </p>
                  </div>

                  <p className="text-xs text-iron-700 leading-relaxed bg-parchment-100 border border-comic-ink/30 p-3">
                    {stage.details}
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-comic-ink/20">
                  <a
                    href={stage.referenceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-patina-600 hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> {stage.referenceLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION B: 3D PRINTING MATERIALS & CHARACTERISTICS */}
        <section aria-labelledby="materials-heading" className="space-y-8">
          <div className="border-b-[3px] border-comic-ink pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="makers-mark">
                <ShieldCheck className="w-3.5 h-3.5 inline mr-1" /> Section B · Material Specs
              </span>
              <h2 id="materials-heading" className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">
                3D Printing Materials &amp; Characteristics
              </h2>
            </div>
            <p className="font-mono text-xs text-iron-700">
              Matched to strength, detail, and wearability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MATERIALS.map((mat) => (
              <article
                key={mat.id}
                id={mat.id}
                className="scroll-mt-36 stitched-panel flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="makers-mark">{mat.badge}</span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-patina-600">
                      #{mat.id}
                    </span>
                  </div>

                  <h3 className="font-comic text-3xl text-iron-900">{mat.name}</h3>

                  <dl className="space-y-2 text-sm text-iron-700">
                    <div>
                      <dt className="inline font-mono text-xs font-bold uppercase tracking-wider text-iron-900">
                        Characteristics:{' '}
                      </dt>
                      <dd className="inline">{mat.characteristics}</dd>
                    </div>
                    <div>
                      <dt className="inline font-mono text-xs font-bold uppercase tracking-wider text-iron-900">
                        Pros:{' '}
                      </dt>
                      <dd className="inline">{mat.pros}</dd>
                    </div>
                    <div>
                      <dt className="inline font-mono text-xs font-bold uppercase tracking-wider text-rust-600">
                        Limitations / Care:{' '}
                      </dt>
                      <dd className="inline">{mat.care}</dd>
                    </div>
                    <div>
                      <dt className="inline font-mono text-xs font-bold uppercase tracking-wider text-patina-600">
                        Typical Use Cases:{' '}
                      </dt>
                      <dd className="inline">{mat.useCases}</dd>
                    </div>
                  </dl>

                  <p className="text-xs text-iron-700 leading-relaxed bg-parchment-100 border border-comic-ink/30 p-3">
                    {mat.details}
                  </p>
                </div>

                <div className="pt-2 border-t-2 border-dashed border-comic-ink/25">
                  <a
                    href={mat.wikiHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-patina-600 hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> {mat.wikiLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Quick Comparison Table */}
          <div id="material-comparison" className="scroll-mt-36 space-y-3">
            <h3 className="font-comic text-2xl sm:text-3xl text-iron-900">
              Quick Material Comparison
            </h3>
            <div className="overflow-x-auto border-[3px] border-comic-ink bg-parchment-50 shadow-[5px_5px_0px_0px_var(--comic-shadow)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0D0F18] text-brass-400 font-mono text-xs uppercase tracking-[0.14em] border-b-[3px] border-comic-ink">
                    <th className="py-3 px-4">Material</th>
                    <th className="py-3 px-4">Surface Detail</th>
                    <th className="py-3 px-4">Durability</th>
                    <th className="py-3 px-4">Heat Resistance</th>
                    <th className="py-3 px-4">Best Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-comic-ink/20 text-sm text-iron-800">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.material} className="hover:bg-parchment-200/70 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-iron-900 whitespace-nowrap">
                        {row.material}
                      </td>
                      <td className="py-3 px-4">{row.detail}</td>
                      <td className="py-3 px-4">{row.durability}</td>
                      <td className="py-3 px-4">{row.heat}</td>
                      <td className="py-3 px-4">{row.bestUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION C: EXTRA GLOSSARY TERMS */}
        <section id="workshop-terms" aria-labelledby="glossary-heading" className="scroll-mt-36 space-y-6">
          <div className="border-b-[3px] border-comic-ink pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="guild-stamp">
                <Wrench className="w-3.5 h-3.5" /> Section C · Glossary
              </span>
              <h2 id="glossary-heading" className="font-comic text-3xl sm:text-4xl text-iron-900 mt-2">
                Common Workshop Terms
              </h2>
            </div>
            <p className="font-mono text-xs text-iron-700">
              Key build terms used in our quotes and spec sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKSHOP_TERMS.map((item) => (
              <div key={item.term} className="stitched-panel space-y-2.5">
                <span className="inline-flex items-center gap-1 bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> Term
                </span>
                <h3 className="font-comic text-2xl text-iron-900">{item.term}</h3>
                <p className="text-sm font-medium text-iron-800 leading-relaxed">{item.summary}</p>
                <p className="text-xs text-iron-700 leading-relaxed">{item.explanation}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D: BOTTOM CTA BANNER */}
        <section aria-label="Commission guidance">
          <div className="bg-[#0055CC] text-white border-[3px] border-comic-ink shadow-[8px_8px_0px_0px_var(--comic-shadow)] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <span className="inline-block bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-[2px_2px_0px_0px_#0D0F18]">
                Need Bench Advice?
              </span>
              <h2 className="font-comic text-3xl sm:text-4xl text-white tracking-wide">
                Still unsure which finish or material to pick?
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Send your reference photo or 3D file and we&apos;ll recommend the best option for your budget.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link href="/commissions" className="workshop-btn-secondary">
                Request a Commission <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-[3px] border-[#0D0F18] bg-emerald-400 text-[#0D0F18] px-5 py-3 font-comic text-lg tracking-wider uppercase shadow-[4px_4px_0px_0px_#0D0F18] hover:bg-emerald-300 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp +91 77382 60440
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
