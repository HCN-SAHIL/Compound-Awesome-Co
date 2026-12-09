import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Award, Briefcase, Sparkles, Wrench } from 'lucide-react';
import { CRAFT_PRODUCTS, MAKERS } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { FounderSpotlight } from '@/components/FounderSpotlight';

export default async function MakerProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const maker = MAKERS.find((m) => m.slug === slug);
  if (!maker) notFound();

  const pieces = CRAFT_PRODUCTS.filter((p) => p.makerSlug === maker.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-iron-700">
        <Link href="/makers" className="hover:text-rust-600">
          Craftsman
        </Link>{' '}
        / <span className="text-iron-900">{maker.name}</span>
      </div>

      {/* Profile Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-parchment-50 border-[3px] border-comic-ink shadow-[6px_6px_0px_0px_var(--comic-shadow)] p-6 sm:p-8">
        <div className="lg:col-span-4">
          <Image
            src={maker.portrait}
            alt={maker.name}
            width={700}
            height={700}
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="w-full aspect-square object-cover border-[3px] border-comic-ink shadow-[4px_4px_0px_0px_var(--comic-shadow)]"
          />
        </div>
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            {maker.isOwner && <span className="guild-stamp">Founder &amp; Craftsman at CACo.</span>}
            <span className="makers-mark">{maker.craftFocus}</span>
            <span className="makers-mark">{maker.location}</span>
          </div>
          <h1 className="font-comic text-4xl sm:text-5xl text-iron-900">{maker.name}</h1>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-rust-600">{maker.title}</p>
          <p className="text-base text-iron-800 leading-relaxed max-w-2xl">{maker.story}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/commissions" className="workshop-btn-primary">
              Request a Commission with {maker.name}
            </Link>
            <Link href="/shop" className="workshop-btn-secondary">
              Browse Catalogue
            </Link>
            {maker.externalProfileUrl && (
              <a
                href={maker.externalProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="workshop-btn-secondary"
              >
                Open Co-Founder Profile (@neerav_skywalker_) →
              </a>
            )}
            {maker.companyInstagramUrl && (
              <a
                href={maker.companyInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="workshop-btn-secondary"
              >
                CACo. Instagram (@compound_awesome_co) →
              </a>
            )}
          </div>
        </div>
      </div>

      {maker.isOwner && <FounderSpotlight />}

      {/* Resume-Like Craftsman Dossier */}
      {maker.resume && (
        <section className="space-y-6">
          <div className="border-b-[3px] border-comic-ink pb-3 flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-rust-600" />
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900">Craftsman Resume &amp; Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-5">
              <div className="stitched-panel space-y-2">
                <span className="makers-mark">Profile Summary</span>
                <p className="text-sm sm:text-base text-iron-800 leading-relaxed pt-1">{maker.resume.summary}</p>
              </div>

              <div className="space-y-4">
                {maker.resume.experience.map((exp) => (
                  <div key={exp.role} className="stitched-panel space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-dashed border-comic-ink/25 pb-2">
                      <div>
                        <h3 className="font-comic text-2xl text-iron-900">{exp.role}</h3>
                        <p className="font-mono text-xs font-bold text-patina-600">{exp.org}</p>
                      </div>
                      <span className="bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-iron-800 list-disc pl-5">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="stitched-panel space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-rust-600">
                  <Wrench className="w-4 h-4" /> Core Skills
                </div>
                <div className="flex flex-wrap gap-2">
                  {maker.resume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-parchment-200 border-2 border-comic-ink px-2.5 py-1 font-mono text-[11px] font-bold text-iron-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="stitched-panel space-y-3">
                <span className="makers-mark">Bench Stack &amp; Tools</span>
                <ul className="space-y-1.5 font-mono text-xs text-iron-800 pt-1">
                  {maker.resume.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2">
                      <span className="text-rust-600 font-bold">▸</span> {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cosplay Showcase */}
      {maker.cosplayShowcase && maker.cosplayShowcase.length > 0 && (
        <section className="space-y-6">
          <div className="border-b-[3px] border-comic-ink pb-3 flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-rust-600" />
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900">Cosplay Showcase</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {maker.cosplayShowcase.map((item) => (
              <div key={item.title} className="workshop-card overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-parchment-200 border-b-[3px] border-comic-ink">
                  <Image src={item.image} alt={item.title} width={500} height={375} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="w-full h-full object-cover" />
                </div>
                <div className="p-4 space-y-1.5 bg-parchment-50 flex-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-patina-600">
                    {item.role}
                  </span>
                  <h3 className="font-comic text-xl text-iron-900">{item.title}</h3>
                  <p className="text-xs text-iron-700 leading-relaxed">{item.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Wins & Credibility */}
      {maker.wins && maker.wins.length > 0 && (
        <section className="space-y-6">
          <div className="border-b-[3px] border-comic-ink pb-3 flex items-center gap-3">
            <Award className="w-6 h-6 text-rust-600" />
            <h2 className="font-comic text-3xl sm:text-4xl text-iron-900">Wins &amp; Credibility</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {maker.wins.map((win) => (
              <div key={win.title} className="stitched-panel space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-brass-400 text-[#0D0F18] border-2 border-[#0D0F18] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                    {win.year}
                  </span>
                  <Award className="w-5 h-5 text-rust-600" />
                </div>
                <h3 className="font-comic text-2xl text-iron-900">{win.title}</h3>
                <p className="font-mono text-[11px] font-bold text-patina-600 uppercase">{win.event}</p>
                <p className="text-xs text-iron-800 leading-relaxed">{win.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bench Pieces */}
      <div className="space-y-6">
        <h2 className="font-comic text-3xl text-iron-900 border-b-[3px] border-comic-ink pb-3">
          Pieces by {maker.name} ({pieces.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pieces.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
