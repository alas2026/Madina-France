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
      title: 'Our Community',
      description:
        'Learn about Madina France, its geographic setting in Sédhiou, community identity, and shared vision for sustainable progress.',
      image: COMMUNITY_IMG,
      imageLabel: 'Community gathering photo',
      page: 'about',
      cta: 'About Madina France',
    },
    {
      index: '02',
      title: 'Village Gallery',
      description:
        authenticPhotoCount > 0
          ? `Browse ${authenticPhotoCount} authentic photographs of village life, homes, pathways, farmland, and gatherings.`
          : 'A dedicated home for authentic photographs and videos of village life, homes, pathways, and surroundings.',
      image: firstAuthenticPhoto?.mediaUrl === HERO_FALLBACK ? STREET_IMG : (firstAuthenticPhoto?.mediaUrl || STREET_IMG),
      imageLabel: 'Authentic village photo',
      page: 'gallery',
      cta: 'Open Gallery',
    },
    {
      index: '03',
      title: 'Education',
      description:
        'Supporting the primary school serving Madina France through classroom improvements, furniture, books, and learning materials.',
      image: BUILDING_IMG,
      imageLabel: 'Village surroundings photo',
      page: 'education',
      cta: 'Explore Education',
    },
    {
      index: '04',
      title: 'Community Development',
      description:
        'Honest overview of current water, infrastructure, healthcare, and livelihood challenges alongside six proposed initiatives.',
      image: ROOFS_IMG,
      imageLabel: 'Proposed priorities context',
      page: 'development',
      cta: 'View Priorities',
    },
  ];

  return (
    <div>
      {/* Full-Width Hero */}
      <section className="relative min-h-[620px] lg:min-h-[700px] flex items-end bg-[#143326] overflow-hidden">
        <SafeImage
          src={heroSrc}
          alt={
            heroIsConceptual
              ? 'Conceptual landscape illustration representing rural surroundings in the Sédhiou Region of Senegal'
              : 'Elevated view of village homes, tall green trees, and a rain-dampened sandy lane in Madina France, Sédhiou Region, Senegal'
          }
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
              {settings?.addressLabel || 'Sédhiou Region, Senegal'}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.04em] text-white leading-[1.03]">
              {settings?.heroTitle || 'MADINA FRANCE'}
            </h1>
            <p className="mt-4 font-serif italic text-2xl sm:text-3xl text-[#F7EED5]">
              {settings?.heroSlogan || 'Our Village. Our Heritage. Our Future.'}
            </p>
            <p className="mt-5 text-base sm:text-lg text-[#EEEAE0] leading-relaxed max-w-2xl">
              {settings?.heroDescription ||
                'Discover the community, people, surroundings and development aspirations of Madina France, Senegal.'}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C49A45] text-[#143326] text-sm font-semibold hover:bg-[#D5AE5D] transition-colors cursor-pointer"
              >
                Explore Our Village
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/15 backdrop-blur-xs border border-white/55 text-white text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer"
              >
                Discover Our Community
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#E5C989]/70 text-[#F7EED5] text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                View on Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-10 text-xs text-[#CFC9BC] max-w-xl">
            {heroIsConceptual
              ? 'Visual note: Regional landscape illustration shown pending official photographs of Madina France.'
              : 'Authentic photograph of Madina France.'}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
              Official Community Portal
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#143326] leading-tight">
              {homeIntro?.title || 'Welcome to Madina France'}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-[1.8] text-[#333A35]">
              {homeIntro?.body ||
                'Madina France is a village community located in the Sédhiou Region of Senegal. This official digital home connects residents, diaspora families, visitors, and development partners around verified village information, local heritage, education, and practical future priorities.'}
            </p>
            <div className="pt-4 border-t border-[#E4DDD0] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5A615C]">Region</p>
                <p className="mt-1 font-medium text-[#143326]">Sédhiou, Senegal</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5A615C]">Current Projects</p>
                <p className="mt-1 font-medium text-[#143326]">None currently active</p>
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
                Explore the Website
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
                Four Pillars of Our Community
              </h2>
            </div>
            <p className="text-sm text-[#5A615C] max-w-sm">
              Authentic village photographs paired with verified community facts and
              proposed future priorities.
            </p>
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
                alt={
                  cleanWaterProject.isConceptualImage
                    ? 'Conceptual illustration of a proposed solar-powered borehole, elevated green water storage tank, solar panel array, and concrete community standpipe kiosk in a rural village setting similar to Madina France'
                    : 'Panoramic view across green farmland toward the village of Madina France, Sédhiou Region, Senegal'
                }
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#0E241B]/90 px-3 py-1.5 text-[11px] text-[#E5C989] tracking-wide">
                {cleanWaterProject.isConceptualImage
                  ? 'Conceptual Illustration — Proposed Project (Not Yet Built)'
                  : 'Madina France — Proposed Project Area'}
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.14em] uppercase">
                <span className="inline-flex items-center gap-1.5 text-[#E5C989]">
                  <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                  Priority Focus
                </span>
                <span className="border border-[#C49A45]/70 text-[#F2E6C8] px-2.5 py-0.5">
                  {cleanWaterProject.status}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Madina France Clean Water Initiative
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DCD6C8]">
                A proposed community water development initiative aimed at improving access
                to safe and reliable drinking water through a properly constructed borehole,
                solar-powered pumping system, elevated storage tank and community
                distribution points.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#B9B3A5]">
                Current reality: Madina France does not currently have borehole
                infrastructure. Residents rely on traditional wells with ropes and
                containers.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('development')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C49A45] text-[#143326] text-sm font-semibold hover:bg-[#D5AE5D] transition-colors cursor-pointer"
                >
                  Read Water Initiative Details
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
              Find Us
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
              Madina France on Google Maps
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
