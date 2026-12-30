import { ArrowRight, BookOpen } from 'lucide-react';
import type { MediaItem, PageId, SiteContentSection } from '../types/cms';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../i18n/ui';
import { SafeImage } from '../components/SafeImage';

interface EducationPageProps {
  siteContent: SiteContentSection[];
  mediaItems: MediaItem[];
  onNavigate: (page: PageId) => void;
}

const SCHOOL_FALLBACK = '/assets/aistudio/1001415148_660624c1.jpg';

export function EducationPage({
  siteContent,
  mediaItems,
  onNavigate,
}: EducationPageProps) {
  const { lang } = useLanguage();
  const ed = UI_COPY[lang].education;

  const overview = siteContent.find((s) => s.sectionKey === 'education_overview');
  const authenticSchoolPhoto = mediaItems.find(
    (m) => m.categorySlug === 'education' && !m.isConceptual && m.mediaType === 'photo'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#E4DDD0]">
        <div className="lg:col-span-6">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            {ed.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
            {overview?.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3B423D]">
            {overview?.body}
          </p>
          <div className="mt-6 pt-5 border-t border-[#E4DDD0] text-sm text-[#5A615C] flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#8B681F] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{ed.statusNote}</span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('development')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors cursor-pointer"
            >
              {ed.viewProposal}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#143326] text-[#143326] text-sm font-medium hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              {ed.supportEdu}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] bg-[#EFEAE0] border border-[#E4DDD0] overflow-hidden">
            <SafeImage
              src={authenticSchoolPhoto?.mediaUrl || SCHOOL_FALLBACK}
              alt={authenticSchoolPhoto ? authenticSchoolPhoto.title : ed.photoCaption}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs italic text-[#5A615C]">
            {authenticSchoolPhoto ? authenticSchoolPhoto.title : ed.photoCaption}
          </p>
        </div>
      </div>

      {/* Improvement Priorities */}
      <section className="pt-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            {ed.prioritiesEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
            {ed.prioritiesHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A524C] leading-relaxed">
            {ed.prioritiesDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ed.priorities.map((item) => (
            <article key={item.index} className="bg-white border border-[#E4DDD0] p-6">
              <p className="text-xs text-[#8B681F] font-medium tabular-nums">
                {item.index}. {ed.priorityArea}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#143326]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
