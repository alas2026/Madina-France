import { ArrowRight, BookOpen } from 'lucide-react';
import type { MediaItem, PageId, SiteContentSection } from '../types/cms';
import { SafeImage } from '../components/SafeImage';

interface EducationPageProps {
  siteContent: SiteContentSection[];
  mediaItems: MediaItem[];
  onNavigate: (page: PageId) => void;
}

const SCHOOL_FALLBACK = '/src/assets/images/primary_school_concept_1798020432491.jpg';

const EDUCATION_PRIORITIES = [
  {
    index: '01',
    title: 'Classroom Improvements',
    description:
      'Targeted maintenance, roof and wall durability, natural ventilation, and weather-resilient learning spaces for pupils.',
  },
  {
    index: '02',
    title: 'School Furniture',
    description:
      'Sturdy student desks, benches, teacher tables, and secure classroom storage to support daily instruction.',
  },
  {
    index: '03',
    title: 'Books and Learning Materials',
    description:
      'Reading books, foundational textbooks, exercise notebooks, writing supplies, and classroom reference materials.',
  },
  {
    index: '04',
    title: 'Educational Resources',
    description:
      'Chalkboards, visual learning charts, mathematics aids, and practical classroom equipment.',
  },
  {
    index: '05',
    title: 'Support for Teachers and Pupils',
    description:
      'Encouragement and practical resources that help educators teach effectively and pupils remain engaged in school.',
  },
  {
    index: '06',
    title: 'Opportunities for Further Education',
    description:
      'Long-term community awareness and mentorship supporting pupils as they continue beyond primary education.',
  },
];

export function EducationPage({
  siteContent,
  mediaItems,
  onNavigate,
}: EducationPageProps) {
  const overview = siteContent.find((s) => s.sectionKey === 'education_overview');
  const authenticSchoolPhoto = mediaItems.find(
    (m) => m.categorySlug === 'education' && !m.isConceptual && m.mediaType === 'photo'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#E4DDD0]">
        <div className="lg:col-span-6">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            Existing Community Facility
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
            {overview?.title || 'Primary Education in Madina France'}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3B423D]">
            {overview?.body ||
              'Madina France has a primary school serving children in the community. Formal school naming, enrolment figures, classroom counts, and academic performance indicators are intentionally omitted until verified and confirmed by the community.'}
          </p>
          <div className="mt-6 pt-5 border-t border-[#E4DDD0] text-sm text-[#5A615C] flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#8B681F] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Official status: Primary school exists in the village. Proposed improvement
              projects below have not yet started or received funding.
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('development')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors cursor-pointer"
            >
              View School Improvement Proposal
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#143326] text-[#143326] text-sm font-medium hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              Support Education
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] bg-[#EFEAE0] border border-[#E4DDD0] overflow-hidden">
            <SafeImage
              src={authenticSchoolPhoto?.mediaUrl || SCHOOL_FALLBACK}
              alt={
                authenticSchoolPhoto
                  ? authenticSchoolPhoto.title
                  : 'Conceptual illustration representing primary education in rural Senegal'
              }
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs italic text-[#5A615C]">
            {authenticSchoolPhoto
              ? `${authenticSchoolPhoto.title} — Authentic community photograph.`
              : 'Conceptual illustration — authentic photographs of Madina France’s primary school will be added when available.'}
          </p>
        </div>
      </div>

      {/* Improvement Priorities */}
      <section className="pt-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            Future Improvement Priorities
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
            Strengthening Learning Opportunities
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A524C] leading-relaxed">
            The following areas represent practical ways community partners, charities,
            and supporters can contribute once verified assessments are completed with
            school representatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EDUCATION_PRIORITIES.map((item) => (
            <article key={item.index} className="bg-white border border-[#E4DDD0] p-6">
              <p className="text-xs text-[#8B681F] font-medium tabular-nums">
                {item.index}. Priority Area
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
