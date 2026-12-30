import { ArrowRight, ExternalLink, MapPin, Droplets } from 'lucide-react';
import type {
  DevelopmentProject,
  MediaItem,
  PageId,
  PublicSiteSettings,
  SiteContentSection,
  VillageLandmark,
} from '../types/cms';
import { GOOGLE_MAPS_SHORT_URL } from '../utils/siteLogic';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../i18n/ui';
import { SafeImage } from '../components/SafeImage';
import { GoogleMapSection } from '../components/GoogleMapSection';

interface HomePageProps {
  settings: PublicSiteSettings | null;
  siteContent: SiteContentSection[];
  mediaItems: MediaItem[];
  projects: DevelopmentProject[];
  landmarks: VillageLandmark[];
  onNavigate: (page: PageId) => void;
}

const HERO_FALLBACK = '/assets/aistudio/1001415142_e66df0d1.jpg';
const COMMUNITY_IMG = '/assets/aistudio/1001415140_0538e2d7.jpg';
const STREET_IMG = '/assets/aistudio/1001415179_39d6ec0e.jpg';
const BUILDING_IMG = '/assets/aistudio/1001415143_6e008e8f.jpg';
const ROOFS_IMG = '/assets/aistudio/1001415146_37143612.jpg';

export function HomePage({
  settings,
  siteContent,
  mediaItems,
  projects,
  landmarks,
  onNavigate,
}: HomePageProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];

  const heroMedia =
    mediaItems.find((m) => m.isFeaturedHero && m.mediaType === 'photo') ||
    mediaItems.find((m) => !m.isConceptual && m.mediaType === 'photo') ||
    null;
  const heroSrc = heroMedia?.mediaUrl || HERO_FALLBACK;
  const heroIsConceptual = heroMedia ? heroMedia.isConceptual : false;

  const homeIntro = siteContent.find((s) => s.sectionKey === 'home_intro');
  const cleanWaterProject =
    projects.find((p) => p.isFeaturedHighlight) || projects[0] || null;
  const mapsUrl = settings?.googleMapsUrl || GOOGLE_MAPS_SHORT_URL;

  const authenticPhotoCount = mediaItems.filter((m) => !m.isConceptual).length;
  const firstAuthenticPhoto = mediaItems.find(
    (m) => !m.isConceptual && m.mediaType === 'photo'
  );

  const highlights: Array<{
    index: string;
    title: string;
    description: string;
    image: string;
    imageLabel: string;
    page: PageId;
    cta: string;
  }> = [
    {
      index: '01',
      title: copy.pillars.communityTitle,
      description: copy.pillars.communityDesc,
      image: COMMUNITY_IMG,
      imageLabel: copy.pillars.communityLabel,
      page: 'about',
      cta: copy.pillars.communityCta,
    },
    {
      index: '02',
      title: copy.pillars.galleryTitle,
      description: copy.pillars.galleryDesc(authenticPhotoCount),
      image:
        firstAuthenticPhoto?.mediaUrl === HERO_FALLBACK
          ? STREET_IMG
          : firstAuthenticPhoto?.mediaUrl || STREET_IMG,
      imageLabel: copy.pillars.galleryLabel,
      page: 'gallery',
      cta: copy.pillars.galleryCta,
    },
    {
      index: '03',
      title: copy.pillars.eduTitle,
      description: copy.pillars.eduDesc,
      image: BUILDING_IMG,
      imageLabel: copy.pillars.eduLabel,
      page: 'education',
      cta: copy.pillars.eduCta,
    },
    {
      index: '04',
      title: copy.pillars.devTitle,
      description: copy.pillars.devDesc,
      image: ROOFS_IMG,
      imageLabel: copy.pillars.devLabel,
      page: 'development',
      cta: copy.pillars.devCta,
    },
  ];

  return (
    <div>
      {/* Full-Width Hero */}
      <section className="relative min-h-[620px] lg:min-h-[700px] flex items-end bg-[#143326] overflow-hidden">
        <SafeImage
          src={heroSrc}
          alt={copy.heroAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1C15]/92 via-[#0E241B]/60 to-[#0E241B]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1C15]/82 via-[#0E241B]/48 to-[#0E241B]/15"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F0D99B] font-medium mb-4">
              {settings?.addressLabel || copy.regionValue}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.04em] text-white leading-[1.03]">
              {settings?.heroTitle || 'MADINA FRANCE'}
            </h1>
            <p className="mt-4 font-serif italic text-2xl sm:text-3xl text-[#F7EED5]">
              {settings?.heroSlogan}
            </p>
            <p className="mt-5 text-base sm:text-lg text-[#EEEAE0] leading-relaxed max-w-2xl">
              {settings?.heroDescription}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C49A45] text-[#143326] text-sm font-semibold hover:bg-[#D5AE5D] transition-colors cursor-pointer"
              >
                {copy.exploreOurVillage}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/15 backdrop-blur-xs border border-white/55 text-white text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer"
              >
                {copy.discoverOurCommunity}
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#E5C989]/70 text-[#F7EED5] text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                {copy.viewOnGoogleMaps}
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-10 text-xs text-[#CFC9BC] max-w-xl">
            {heroIsConceptual ? copy.conceptualHeroNote : copy.authenticHeroNote}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
              {copy.officialCommunityPortal}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#143326] leading-tight">
              {homeIntro?.title}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-[1.8] text-[#333A35]">
              {homeIntro?.body}
            </p>
            <div className="pt-4 border-t border-[#E4DDD0] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5A615C]">
                  {copy.regionLabel}
                </p>
                <p className="mt-1 font-medium text-[#143326]">{copy.regionValue}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5A615C]">
                  {copy.currentProjectsLabel}
                </p>
                <p className="mt-1 font-medium text-[#143326]">
                  {copy.currentProjectsValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Homepage Highlights */}
      <section className="bg-[#EFEAE0] border-y border-[#E4DDD0] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
                {copy.exploreWebsite}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
                {copy.fourPillars}
              </h2>
            </div>
            <p className="text-sm text-[#5A615C] max-w-sm">{copy.fourPillarsSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <article
                key={item.index}
                className="bg-white border border-[#E4DDD0] flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E4DDD0]">
                  <SafeImage
                    src={item.image}
                    alt={`${item.title} — ${item.imageLabel}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#8B681F] font-medium tabular-nums">
                    {item.index}. {item.imageLabel}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#143326]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A524C] flex-1">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="mt-5 pt-4 border-t border-[#EFEAE0] inline-flex items-center gap-1.5 text-sm font-medium text-[#143326] hover:text-[#8B681F] transition-colors cursor-pointer"
                  >
                    {item.cta}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Clean Water Initiative Spotlight */}
      {cleanWaterProject ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#143326] text-[#F8F5EE] overflow-hidden items-stretch">
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px]">
              <SafeImage
                src={cleanWaterProject.imageUrl || HERO_FALLBACK}
                alt={copy.cleanWaterTitle}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#0E241B]/90 px-3 py-1.5 text-[11px] text-[#E5C989] tracking-wide">
                {cleanWaterProject.isConceptualImage
                  ? copy.conceptualBadgeHome
                  : copy.proposedAreaBadge}
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.14em] uppercase">
                <span className="inline-flex items-center gap-1.5 text-[#E5C989]">
                  <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.priorityFocus}
                </span>
                <span className="border border-[#C49A45]/70 text-[#F2E6C8] px-2.5 py-0.5">
                  {copy.development.proposedProjectBadge}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                {copy.cleanWaterTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DCD6C8]">
                {copy.cleanWaterDesc}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#B9B3A5]">
                {copy.cleanWaterReality}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('development')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C49A45] text-[#143326] text-sm font-semibold hover:bg-[#D5AE5D] transition-colors cursor-pointer"
                >
                  {copy.readWaterDetails}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Location Preview */}
      <section className="border-t border-[#E4DDD0] bg-[#F8F5EE] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
              {copy.findUs}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
              {copy.mapsHeading}
            </h2>
          </div>
          <GoogleMapSection
            googleMapsUrl={mapsUrl}
            landmarks={landmarks}
            compact
          />
        </div>
      </section>
    </div>
  );
}
