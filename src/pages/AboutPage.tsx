import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import type { PageId, SiteContentSection } from '../types/cms';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  siteContent: SiteContentSection[];
  onNavigate: (page: PageId) => void;
}

const HERITAGE_IMG = '/assets/aistudio/1001415179_39d6ec0e.jpg';

const ABOUT_KEYS = [
  'about_intro',
  'about_history',
  'about_geography',
  'about_identity',
  'about_environment',
  'about_traditions',
  'about_vision',
];

export function AboutPage({ siteContent, onNavigate }: AboutPageProps) {
  const orderedSections = ABOUT_KEYS.map((key) =>
    siteContent.find((s) => s.sectionKey === key)
  ).filter((s): s is SiteContentSection => Boolean(s));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-14 border-b border-[#E4DDD0]">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            About Madina France
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
            Our Village. Our Heritage. Our Future.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3B423D] max-w-2xl">
            This profile presents verified facts about Madina France alongside clearly
            marked sections where community history, population figures, leadership, and
            cultural details await formal confirmation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors cursor-pointer"
            >
              Explore Our Village
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[16/10] bg-[#143326] border border-[#E4DDD0] overflow-hidden">
            <SafeImage
              src={HERITAGE_IMG}
              alt="Sunlit sandy street, painted compound wall, and shade tree in Madina France, Sédhiou Region, Senegal"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs italic text-[#5A615C]">
            Authentic photograph of a village street in Madina France, Sédhiou Region.
          </p>
        </div>
      </div>

      {/* Editorial Sections */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-3 lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs tracking-[0.14em] uppercase text-[#5A615C] font-medium mb-4">
            Sections
          </p>
          <ul className="space-y-2.5 text-sm border-t border-[#E4DDD0] pt-4">
            {orderedSections.map((section, idx) => (
              <li key={section.sectionKey}>
                <a
                  href={`#${section.sectionKey}`}
                  className="flex items-baseline gap-2.5 text-[#4A524C] hover:text-[#143326] transition-colors"
                >
                  <span className="text-xs text-[#8B681F] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="lg:col-span-9 divide-y divide-[#E4DDD0]">
          {orderedSections.map((section, idx) => (
            <article
              key={section.sectionKey}
              id={section.sectionKey}
              className="py-10 first:pt-0 scroll-mt-24"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5A615C]">
                <span className="font-medium text-[#8B681F] tabular-nums">
                  0{idx + 1}. {section.subtitle || 'Community Record'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  {section.isVerified ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4635]" aria-hidden="true" />
                      Verified Statement
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5 text-[#8B681F]" aria-hidden="true" />
                      Awaiting Verified Community Records
                    </>
                  )}
                </span>
              </div>

              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#143326]">
                {section.title}
              </h2>
              <p className="mt-4 text-base leading-[1.8] text-[#333A35] max-w-prose">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Integrity Note */}
      <div className="mt-14 bg-[#EFEAE0] border border-[#E4DDD0] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h3 className="font-serif text-2xl font-semibold text-[#143326]">
            Commitment to Verified Information
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4A524C]">
            We intentionally do not invent population counts, founding legends, village
            leaders, completed projects, or unverified traditions. Every section above
            will be updated as confirmed records are gathered by the community.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-5 py-3 bg-[#143326] text-[#F8F5EE] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#1D4635] transition-colors cursor-pointer"
        >
          Share Verified Info
        </button>
      </div>
    </div>
  );
}
