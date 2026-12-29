import { useMemo, useState } from 'react';
import { Expand, MapPin } from 'lucide-react';
import type {
  GalleryCategory,
  MediaItem,
  PublicSiteSettings,
  VillageLandmark,
} from '../types/cms';
import { filterMediaItems, prioritizeAuthenticMedia } from '../utils/siteLogic';
import { SafeImage } from '../components/SafeImage';
import { GoogleMapSection } from '../components/GoogleMapSection';
import { Lightbox } from '../components/Lightbox';

interface ExploreVillagePageProps {
  settings: PublicSiteSettings | null;
  categories: GalleryCategory[];
  mediaItems: MediaItem[];
  landmarks: VillageLandmark[];
}

const EXPLORE_AREAS = [
  'Village surroundings',
  'Residential areas & houses',
  'Roads and pathways',
  'Important landmarks',
  'Primary school',
  'Traditional wells',
  'Agricultural surroundings',
  'Community gathering spaces',
];

export function ExploreVillagePage({
  settings,
  categories,
  mediaItems,
  landmarks,
}: ExploreVillagePageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categoryNames = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of categories) map[c.slug] = c.name;
    return map;
  }, [categories]);

  const filteredItems = useMemo(() => {
    const photosOnly = mediaItems.filter((item) => item.mediaType === 'photo');
    return prioritizeAuthenticMedia(filterMediaItems(photosOnly, selectedCategory, 'photo'));
  }, [mediaItems, selectedCategory]);

  const authenticCount = mediaItems.filter((m) => !m.isConceptual && m.mediaType === 'photo').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-3xl pb-10 border-b border-[#E4DDD0]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
          Explore Our Village
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
          Surroundings, Locations & Map
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3B423D] max-w-2xl">
          Browse village scenes, residential areas, traditional wells, the primary school,
          and surrounding land. Authentic community photographs are prioritised first.
        </p>
      </div>

      {/* Coverage Checklist */}
      <div className="mt-8 bg-[#EFEAE0] border border-[#E4DDD0] p-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#5A615C] font-medium">
            Village Visual Archive Areas
          </p>
          <p className="mt-1.5 text-sm text-[#333A35]">
            {EXPLORE_AREAS.join(' · ')}
          </p>
        </div>
        {authenticCount === 0 ? (
          <p className="mt-3 pt-3 border-t border-[#DCD4C5] text-xs text-[#5A615C]">
            Current status: Conceptual regional illustrations are displayed as visual
            placeholders until authentic photographs of Madina France are added to the
            website archive.
          </p>
        ) : null}
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter village photographs by category"
        className="mt-10 flex flex-wrap gap-2 pb-6 border-b border-[#E4DDD0]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
            selectedCategory === 'all'
              ? 'bg-[#143326] text-[#F8F5EE] border-[#143326]'
              : 'bg-white text-[#4A524C] border-[#D7CFC0] hover:border-[#143326] hover:text-[#143326]'
          }`}
        >
          All Locations
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
              selectedCategory === cat.slug
                ? 'bg-[#143326] text-[#F8F5EE] border-[#143326]'
                : 'bg-white text-[#4A524C] border-[#D7CFC0] hover:border-[#143326] hover:text-[#143326]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Photographic Grid */}
      {filteredItems.length === 0 ? (
        <div className="my-12 p-12 bg-white border border-[#E4DDD0] text-center">
          <p className="font-serif text-2xl text-[#143326]">
            No photographs published in this category yet.
          </p>
          <p className="mt-2 text-sm text-[#5A615C]">
            Authentic photographs of Madina France will be displayed here as they are
            added to the static archive.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item, index) => (
            <figure
              key={item.id}
              className="bg-white border border-[#E4DDD0] flex flex-col overflow-hidden group"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Enlarge ${item.title}`}
                className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE0] text-left cursor-pointer"
              >
                <SafeImage
                  src={item.mediaUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 bg-[#143326]/85 text-[#F8F5EE] p-2 opacity-90 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-[#8B681F]">
                  {categoryNames[item.categorySlug] || item.categorySlug}
                  <span aria-hidden="true"> · </span>
                  {item.isConceptual ? 'Conceptual Illustration' : 'Authentic Photo'}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#143326] leading-snug">
                  {item.title}
                </h2>
                {item.caption ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#4A524C] flex-1">
                    {item.caption}
                  </p>
                ) : null}
                {item.locationDescription ? (
                  <p className="mt-4 pt-3 border-t border-[#EFEAE0] text-xs text-[#5A615C] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8B681F] shrink-0" aria-hidden="true" />
                    {item.locationDescription}
                  </p>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Interactive Google Maps Section */}
      <section className="mt-20 pt-16 border-t border-[#E4DDD0]">
        <div className="mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
            Interactive Map
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#143326]">
            Locate MADINA FRANCE
          </h2>
        </div>
        <GoogleMapSection
          googleMapsUrl={settings?.googleMapsUrl}
          landmarks={landmarks}
        />
      </section>

      {lightboxIndex !== null ? (
        <Lightbox
          items={filteredItems}
          activeIndex={lightboxIndex}
          categoryNames={categoryNames}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      ) : null}
    </div>
  );
}
