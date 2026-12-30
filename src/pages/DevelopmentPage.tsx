import { useState } from 'react';
import {
  Droplets,
  GraduationCap,
  HeartPulse,
  Home,
  Sprout,
  ChevronDown,
  ChevronUp,
  Info,
  Handshake,
} from 'lucide-react';
import type { DevelopmentProject, SiteContentSection } from '../types/cms';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../i18n/ui';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import cleanWaterConceptImg from '../assets/images/clean_water_borehole_concept_1798649261667.jpg';

interface DevelopmentPageProps {
  siteContent: SiteContentSection[];
  projects: DevelopmentProject[];
}

const WELL_IMG = '/assets/aistudio/1001415146_37143612.jpg';
const CLEAN_WATER_IMG = cleanWaterConceptImg;

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function DevelopmentPage({ siteContent, projects }: DevelopmentPageProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];
  const d = copy.development;

  const [expandedProjectId, setExpandedProjectId] = useState<number | null>(null);

  const waterSit = siteContent.find((s) => s.sectionKey === 'water_situation');
  const infraSit = siteContent.find((s) => s.sectionKey === 'infrastructure_situation');
  const healthSit = siteContent.find((s) => s.sectionKey === 'healthcare_situation');
  const agriSit = siteContent.find((s) => s.sectionKey === 'agriculture_situation');
  const eduSit = siteContent.find((s) => s.sectionKey === 'education_overview');

  const cleanWaterHighlight =
    projects.find((p) => p.isFeaturedHighlight) || projects[0] || null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      {/* Page Header */}
      <div className="max-w-3xl pb-12 border-b border-[#E4DDD0]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
          {d.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
          {d.heading}
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3B423D]">
          {d.desc}
        </p>

        <div className="mt-6 p-4 bg-[#EFEAE0] border border-[#D7CFC0] flex items-start gap-3 text-sm text-[#333A35]">
          <Info className="w-4 h-4 text-[#8B681F] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {d.noticePrefix}
            <strong>{d.noticeStrong}</strong>
            {d.noticeSuffix}
          </p>
        </div>
      </div>

      {/* A. Current Community Situation */}
      <section className="py-16 border-b border-[#E4DDD0]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
          {d.partA}
        </p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
          {d.currentSituationHeading}
        </h2>

        {/* Water Highlight Row */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E4DDD0] overflow-hidden">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-[#EFEAE0] overflow-hidden">
              <SafeImage
                src={WELL_IMG}
                alt={d.compoundPhotoCaption}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="px-4 py-2 text-[11px] italic text-[#5A615C] border-t border-[#EFEAE0]">
              {d.compoundPhotoCaption}
            </p>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-[#8B681F] font-medium uppercase tracking-wider">
              <Droplets className="w-4 h-4" aria-hidden="true" />
              {d.waterLabel}
            </div>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#143326]">
              {waterSit?.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3B423D]">
              {waterSit?.body}
            </p>

            <div className="mt-6 pt-5 border-t border-[#EFEAE0]">
              <p className="text-xs font-medium uppercase tracking-wider text-[#5A615C] mb-3">
                {d.waterFutureNeedsLabel}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#333A35]">
                {d.waterFutureNeeds.map((need) => (
                  <li key={need} className="flex items-start gap-2">
                    <span className="text-[#C49A45] font-bold" aria-hidden="true">
                      –
                    </span>
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Other Situation Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white border border-[#E4DDD0] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#8B681F] font-medium uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              {d.eduCardLabel}
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#143326]">
              {d.eduCardTitle}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C]">
              {eduSit?.body}
            </p>
          </article>

          <article className="bg-white border border-[#E4DDD0] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#8B681F] font-medium uppercase tracking-wider">
              <Home className="w-4 h-4" aria-hidden="true" />
              {d.infraCardLabel}
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#143326]">
              {infraSit?.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C]">
              {infraSit?.body}
            </p>
          </article>

          <article className="bg-white border border-[#E4DDD0] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#8B681F] font-medium uppercase tracking-wider">
              <HeartPulse className="w-4 h-4" aria-hidden="true" />
              {d.healthCardLabel}
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#143326]">
              {healthSit?.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C]">
              {healthSit?.body}
            </p>
          </article>

          <article className="bg-white border border-[#E4DDD0] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#8B681F] font-medium uppercase tracking-wider">
              <Sprout className="w-4 h-4" aria-hidden="true" />
              {d.agriCardLabel}
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#143326]">
              {agriSit?.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C]">
              {agriSit?.body}
            </p>
          </article>
        </div>
      </section>

      {/* B. OUR DEVELOPMENT PRIORITIES */}
      <section id="priorities" className="py-16 border-b border-[#E4DDD0] scroll-mt-20">
        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            {d.partB}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
            {d.prioritiesHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A524C] leading-relaxed">
            {d.prioritiesDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => {
            const isOpen = expandedProjectId === project.id;
            return (
              <article
                key={project.id}
                className="bg-white border border-[#E4DDD0] flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs text-[#5A615C] tabular-nums">
                      0{idx + 1}. {project.category}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.12em] uppercase border border-[#C49A45]/70 bg-[#FBF6EA] text-[#7A5915] px-2.5 py-1">
                      {d.proposedProjectBadge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#143326] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C]">
                    {project.summary}
                  </p>

                  {isOpen ? (
                    <div className="mt-5 pt-5 border-t border-[#EFEAE0] space-y-4 text-sm text-[#333A35]">
                      {project.objectives ? (
                        <div>
                          <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#143326]">
                            {d.objectives}
                          </h4>
                          <p className="mt-1 leading-relaxed">{project.objectives}</p>
                        </div>
                      ) : null}
                      {project.proposedInfrastructure ? (
                        <div>
                          <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#143326]">
                            {d.proposedScope}
                          </h4>
                          <ul className="mt-1 space-y-1">
                            {splitLines(project.proposedInfrastructure).map((line) => (
                              <li key={line}>– {line}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {project.expectedBenefits ? (
                        <div>
                          <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#143326]">
                            {d.expectedBenefits}
                          </h4>
                          <ul className="mt-1 space-y-1">
                            {splitLines(project.expectedBenefits).map((line) => (
                              <li key={line}>– {line}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                <div className="mt-5 pt-4 border-t border-[#EFEAE0] flex items-center justify-between">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedProjectId(isOpen ? null : project.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#143326] hover:text-[#8B681F] transition-colors cursor-pointer"
                  >
                    {isOpen ? d.hideDetails : d.viewScope}
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                  <a
                    href="#partnerships"
                    className="text-xs font-medium text-[#8B681F] underline underline-offset-4 hover:text-[#143326]"
                  >
                    {d.enquire}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* C. Clean Water Project Highlight */}
      <section id="clean-water" className="py-16 border-b border-[#E4DDD0] scroll-mt-20">
        <div className="bg-[#143326] text-[#F8F5EE] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.14em] uppercase">
                <span className="text-[#E5C989]">{d.partC}</span>
                <span className="border border-[#C49A45]/70 px-2.5 py-0.5 text-[#F2E6C8]">
                  {d.proposedProjectBadge}
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                {copy.cleanWaterTitle.toUpperCase()}
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#DCD6C8]">
                {copy.cleanWaterDesc}
              </p>
            </div>
            <div className="lg:col-span-6 relative min-h-[280px]">
              <SafeImage
                src={cleanWaterHighlight?.imageUrl || CLEAN_WATER_IMG}
                alt={copy.cleanWaterTitle}
                className="w-full h-full object-cover"
              />
              <p className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#0E241B]/90 px-3 py-1.5 text-[11px] text-[#E5C989]">
                {copy.conceptualBadgeDev}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-8 sm:p-10 lg:p-12 border-t border-white/15 bg-[#102A1F]">
            <div>
              <h3 className="font-serif text-xl font-medium text-[#E5C989]">
                {d.projectObjectives}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D7D2C6]">
                {cleanWaterHighlight?.objectives}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#E5C989]">
                {d.currentChallenges}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D7D2C6]">
                {cleanWaterHighlight?.currentChallenges}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#E5C989]">
                {d.proposedInfrastructure}
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#D7D2C6]">
                {splitLines(cleanWaterHighlight?.proposedInfrastructure || '').map((item) => (
                  <li key={item}>– {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#E5C989]">
                {d.expectedBenefits}
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#D7D2C6]">
                {splitLines(cleanWaterHighlight?.expectedBenefits || '').map((item) => (
                  <li key={item}>– {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-3xl font-semibold text-[#143326]">
              {d.cleanWaterPartnersTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[#4A524C]">
              {cleanWaterHighlight?.partnershipOpportunities}
            </p>
            <p className="text-xs text-[#5A615C]">{d.cleanWaterPartnersNote}</p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              key={`water-${lang}`}
              enquiryType="clean_water"
              defaultSubject={d.waterDefaultSubject}
              heading={d.waterFormHeading}
              description={d.waterFormDesc}
              showOrganization
              submitLabel={d.waterFormSubmit}
            />
          </div>
        </div>
      </section>

      {/* D. Partnerships and Community Support */}
      <section id="partnerships" className="pt-16 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
              <Handshake className="w-4 h-4" aria-hidden="true" />
              {d.partD}
            </div>
            <h2 className="font-serif text-4xl font-semibold text-[#143326] leading-tight">
              {d.partnershipsHeading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3B423D]">
              {d.partnershipsDesc}
            </p>
            <ul className="space-y-2 text-sm text-[#333A35] border-t border-[#E4DDD0] pt-5">
              {d.partnerTypes.map((type) => (
                <li key={type}>– {type}</li>
              ))}
            </ul>
            <p className="text-xs text-[#5A615C] pt-2">{d.partnershipsHonesty}</p>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              key={`partner-${lang}`}
              enquiryType="partnership"
              defaultSubject={d.partnerDefaultSubject}
              heading={d.partnerFormHeading}
              description={d.partnerFormDesc}
              showOrganization
              submitLabel={d.partnerFormSubmit}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
