import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import type { PageId, SiteBootstrapData } from '../types/cms';
import { useLanguage } from '../i18n/LanguageContext';
import { PREVIEW_META_BY_LANG, UI_COPY } from '../i18n/ui';
import {
  GOOGLE_MAPS_SHORT_URL,
  GOOGLE_MAPS_VISITOR_URL,
} from '../utils/siteLogic';
import { SafeImage } from './SafeImage';

interface NavPreviewPanelProps {
  page: PageId;
  siteData: SiteBootstrapData;
  onNavigate: (page: PageId) => void;
  onClose: () => void;
}

export function NavPreviewPanel({
  page,
  siteData,
  onNavigate,
  onClose,
}: NavPreviewPanelProps) {
  const { lang } = useLanguage();
  const meta = PREVIEW_META_BY_LANG[lang][page];
  const copy = UI_COPY[lang];
  const pv = copy.preview;

  const mapsUrl = siteData.settings?.googleMapsUrl || GOOGLE_MAPS_SHORT_URL;
  const heroSlogan =
    siteData.settings?.heroSlogan ||
    (lang === 'fr'
      ? 'Notre Village. Notre Patrimoine. Notre Avenir.'
      : 'Our Village. Our Heritage. Our Future.');
  const addressLabel =
    siteData.settings?.addressLabel ||
    (lang === 'fr' ? 'Région de Sédhiou, Sénégal' : 'Sédhiou Region, Senegal');

  const go = (target: PageId) => {
    onClose();
    onNavigate(target);
  };

  const heroPhoto =
    siteData.mediaItems.find((m) => m.isFeaturedHero) || siteData.mediaItems[0];
  const communityPhoto =
    siteData.mediaItems.find((m) => m.categorySlug === 'community-events') ||
    siteData.mediaItems[2];
  const educationPhoto =
    siteData.mediaItems.find((m) => m.categorySlug === 'community-facilities') ||
    siteData.mediaItems[5];

  const aboutSections = siteData.siteContent.filter((s) => s.page === 'about');
  const devSituations = siteData.siteContent.filter((s) => s.page === 'development');
  const educationOverview = siteData.siteContent.find(
    (s) => s.sectionKey === 'education_overview'
  );

  const exploreSamples = [
    siteData.mediaItems.find((m) => m.categorySlug === 'village-life'),
    siteData.mediaItems.find((m) => m.categorySlug === 'community-facilities'),
    siteData.mediaItems.find((m) => m.categorySlug === 'village-landscapes'),
  ].filter(Boolean);

  const gallerySamples = [
    siteData.mediaItems[0],
    siteData.mediaItems[1],
    siteData.mediaItems[2],
    siteData.mediaItems[14],
  ].filter(Boolean);

  const categoryCounts = siteData.categories
    .map((cat) => ({
      ...cat,
      count: siteData.mediaItems.filter((m) => m.categorySlug === cat.slug).length,
    }))
    .filter((cat) => cat.count > 0);

  return (
    <div
      role="region"
      aria-label={`${meta.title} preview`}
      className="hidden lg:block absolute left-0 right-0 top-full z-40 bg-[#F8F5EE] border-b border-[#D8D0C0] shadow-[0_20px_44px_-18px_rgba(20,51,38,0.2)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-7">
        <div className="grid grid-cols-12 gap-7 items-start">
          {/* Shared Left Editorial Column */}
          <div className="col-span-3 pr-6 border-r border-[#E4DDD0] flex flex-col justify-between min-h-[190px]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B681F] font-semibold">
                {meta.eyebrow}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#143326] leading-tight">
                {meta.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#4A524C] leading-relaxed">
                {meta.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => go(page)}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#143326] hover:text-[#8B681F] transition-colors cursor-pointer self-start"
            >
              {meta.cta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right Dynamic Preview Content */}
          <div className="col-span-9">
            {page === 'home' ? (
              <div className="grid grid-cols-12 gap-5 items-center">
                <button
                  type="button"
                  onClick={() => go('home')}
                  className="col-span-5 w-full min-w-0 group text-left cursor-pointer"
                >
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#143326] border border-[#E4DDD0]">
                    {heroPhoto ? (
                      <SafeImage
                        src={heroPhoto.mediaUrl}
                        alt={heroPhoto.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : null}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1C15]/88 via-[#0B1C15]/35 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-4 right-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#F0D99B] font-medium">
                        {addressLabel}
                      </p>
                      <p className="font-serif text-xl text-white font-semibold tracking-[0.03em]">
                        MADINA FRANCE
                      </p>
                      <p className="font-serif italic text-sm text-[#F7EED5]">
                        {heroSlogan}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="col-span-7 min-w-0 grid grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => go('about')}
                    className="p-4 bg-[#EFEAE0]/70 hover:bg-[#EFEAE0] border border-[#E4DDD0] text-left transition-colors cursor-pointer"
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#8B681F] font-semibold">
                      {pv.identity}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#143326]">
                      {copy.pillars.communityTitle}
                    </p>
                    <p className="mt-1 text-xs text-[#4A524C] leading-snug">
                      {pv.communitySub}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => go('gallery')}
                    className="p-4 bg-[#EFEAE0]/70 hover:bg-[#EFEAE0] border border-[#E4DDD0] text-left transition-colors cursor-pointer"
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#8B681F] font-semibold">
                      {pv.archive}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#143326]">
                      {copy.pillars.galleryTitle}
                    </p>
                    <p className="mt-1 text-xs text-[#4A524C] leading-snug">
                      {pv.authenticPhotosCount(siteData.mediaItems.length)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => go('development')}
                    className="p-4 bg-[#EFEAE0]/70 hover:bg-[#EFEAE0] border border-[#E4DDD0] text-left transition-colors cursor-pointer"
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#8B681F] font-semibold">
                      {pv.proposedProject}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#143326]">
                      {lang === 'fr' ? 'Initiative Eau Potable' : 'Clean Water Initiative'}
                    </p>
                    <p className="mt-1 text-xs text-[#4A524C] leading-snug">
                      {pv.waterSub}
                    </p>
                  </button>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#143326] text-white hover:bg-[#1D4635] border border-[#143326] text-left transition-colors"
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#F0D99B] font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {pv.googleMaps}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-white">
                      {copy.getDirections}
                    </p>
                    <p className="mt-1 text-xs text-[#E4DDD0] leading-snug flex items-center gap-1">
                      MADINA FRANCE, Senegal
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </p>
                  </a>
                </div>
              </div>
            ) : page === 'about' ? (
              <div className="grid grid-cols-12 gap-5 items-start">
                <div className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {aboutSections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => go('about')}
                      className="group text-left py-2 border-b border-[#E4DDD0] hover:border-[#C49A45] transition-colors cursor-pointer"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#143326] group-hover:text-[#8B681F] transition-colors">
                          {sec.title}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.1em] text-[#6B726D] shrink-0">
                          {sec.isVerified ? copy.verified : copy.pending}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5A615C] truncate">
                        {sec.subtitle}
                      </p>
                    </button>
                  ))}
                </div>

                {communityPhoto ? (
                  <button
                    type="button"
                    onClick={() => go('about')}
                    className="col-span-4 group text-left cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFEAE0] border border-[#E4DDD0]">
                      <SafeImage
                        src={communityPhoto.mediaUrl}
                        alt={communityPhoto.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <p className="mt-2 text-xs font-medium text-[#143326]">
                      {communityPhoto.title}
                    </p>
                    <p className="text-[11px] text-[#5A615C]">
                      {communityPhoto.locationDescription}
                    </p>
                  </button>
                ) : null}
              </div>
            ) : page === 'explore' ? (
              <div className="grid grid-cols-12 gap-5 items-stretch">
                <div className="col-span-8 grid grid-cols-3 gap-4">
                  {exploreSamples.map((item) =>
                    item ? (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go('explore')}
                        className="group text-left cursor-pointer"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0] border border-[#E4DDD0]">
                          <SafeImage
                            src={item.mediaUrl}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>
                        <p className="mt-2 text-xs font-semibold text-[#143326] group-hover:text-[#8B681F] transition-colors leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#5A615C] leading-snug">
                          {item.locationDescription}
                        </p>
                      </button>
                    ) : null
                  )}
                </div>

                <div className="col-span-4 p-4 bg-[#EFEAE0]/80 border border-[#E4DDD0] flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold">
                      {copy.officialLocationRef}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#143326]">
                      MADINA FRANCE
                    </p>
                    <p className="text-xs text-[#4A524C]">{addressLabel}</p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 bg-[#143326] text-white text-xs font-medium hover:bg-[#1D4635] transition-colors"
                    >
                      {copy.getDirections}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={GOOGLE_MAPS_VISITOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 border border-[#143326]/30 text-[#143326] text-xs font-medium hover:bg-white/60 transition-colors"
                    >
                      {copy.visitorSatelliteMap}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ) : page === 'gallery' ? (
              <div className="grid grid-cols-12 gap-5 items-start">
                <div className="col-span-8 grid grid-cols-4 gap-3">
                  {gallerySamples.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go('gallery')}
                      className="group text-left cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0] border border-[#E4DDD0]">
                        <SafeImage
                          src={item.mediaUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] font-medium text-[#143326] leading-snug group-hover:text-[#8B681F]">
                        {item.title}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="col-span-4 border-l border-[#E4DDD0] pl-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold mb-2">
                    {pv.authenticPhotosCount(siteData.mediaItems.length)}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {categoryCounts.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => go('gallery')}
                        className="flex items-center justify-between text-xs text-[#4A524C] hover:text-[#143326] transition-colors cursor-pointer"
                      >
                        <span className="truncate">{cat.name}</span>
                        <span className="text-[#8B681F] font-medium tabular-nums ml-2">
                          {cat.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : page === 'education' ? (
              <div className="grid grid-cols-12 gap-6 items-start">
                <div className="col-span-7 space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold">
                    {educationOverview?.subtitle || copy.education.eyebrow}
                  </p>
                  <h4 className="font-serif text-xl font-semibold text-[#143326]">
                    {educationOverview?.title}
                  </h4>
                  <p className="text-sm text-[#4A524C] leading-relaxed">
                    {educationOverview?.body}
                  </p>
                  <div className="pt-2 grid grid-cols-3 gap-3 border-t border-[#E4DDD0]">
                    <div>
                      <p className="text-xs font-semibold text-[#143326]">{pv.eduClassrooms}</p>
                      <p className="text-[11px] text-[#5A615C]">{pv.eduClassroomsSub}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#143326]">{pv.eduFurniture}</p>
                      <p className="text-[11px] text-[#5A615C]">{pv.eduFurnitureSub}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#143326]">{pv.eduMaterials}</p>
                      <p className="text-[11px] text-[#5A615C]">{pv.eduMaterialsSub}</p>
                    </div>
                  </div>
                </div>

                {educationPhoto ? (
                  <button
                    type="button"
                    onClick={() => go('education')}
                    className="col-span-5 group text-left cursor-pointer"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#EFEAE0] border border-[#E4DDD0]">
                      <SafeImage
                        src={educationPhoto.mediaUrl}
                        alt={educationPhoto.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#5A615C]">
                      {educationPhoto.title} · {educationPhoto.locationDescription}
                    </p>
                  </button>
                ) : null}
              </div>
            ) : page === 'development' ? (
              <div className="grid grid-cols-12 gap-6 items-start">
                <div className="col-span-5 pr-5 border-r border-[#E4DDD0]">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold mb-2">
                    {pv.currentSituation}
                  </p>
                  <div className="space-y-2">
                    {devSituations.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go('development')}
                        className="block w-full text-left py-1.5 border-b border-[#E4DDD0] last:border-b-0 hover:text-[#8B681F] transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[#143326]">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#5A615C]">{item.subtitle}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-7">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold mb-2">
                    {pv.proposedProjectsHeader(siteData.projects.length)}
                  </p>
                  <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                    {siteData.projects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => go('development')}
                        className="group text-left py-1.5 border-b border-[#E4DDD0] hover:border-[#C49A45] transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[#143326] group-hover:text-[#8B681F] leading-snug">
                          {project.title}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.1em] text-[#6B726D] mt-0.5">
                          {project.category} · {copy.development.proposedProjectBadge}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-5 items-stretch">
                <div className="col-span-5 p-5 bg-[#EFEAE0]/80 border border-[#E4DDD0] flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold">
                      {pv.villageLocation}
                    </p>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-[#143326]">
                      MADINA FRANCE
                    </h4>
                    <p className="text-sm text-[#4A524C]">{addressLabel}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#143326] text-white text-xs font-medium hover:bg-[#1D4635] transition-colors"
                    >
                      {copy.getDirections}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={GOOGLE_MAPS_VISITOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#143326]/30 text-[#143326] text-xs font-medium hover:bg-white/60 transition-colors"
                    >
                      {copy.visitorSatelliteMap}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="col-span-7 p-5 border border-[#E4DDD0] bg-white/60 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#8B681F] font-semibold">
                      {pv.communityEnquiries}
                    </p>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-[#143326]">
                      {pv.prepareEnquiryTitle}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#4A524C] leading-relaxed">
                      {pv.prepareEnquiryDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#143326] hover:text-[#8B681F] transition-colors cursor-pointer self-start"
                  >
                    {pv.openEnquiryForm}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
