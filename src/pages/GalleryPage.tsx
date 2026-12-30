import { useMemo, useState } from 'react';
import { Expand, Film } from 'lucide-react';
import type { GalleryCategory, MediaItem } from '../types/cms';
import {
  filterMediaItems,
  formatReadableDate,
  prioritizeAuthenticMedia,
} from '../utils/siteLogic';
import { SafeImage } from '../components/SafeImage';
import { Lightbox } from '../components/Lightbox';

interface GalleryPageProps {
  categories: GalleryCategory[];
  mediaItems: MediaItem[];
}

export function GalleryPage({ categories, mediaItems }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mediaType, setMediaType] = useState<'all' | 'photo' | 'video'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categoryNames = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of categories) map[c.slug] = c.name;
    return map;
  }, [categories]);

  const filteredItems = useMemo(() => {
    return prioritizeAuthenticMedia(
      filterMediaItems(mediaItems, selectedCategory, mediaType)
    );
  }, [mediaItems, selectedCategory, mediaType]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-2xl pb-10 border-b border-[#E4DDD0]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
          Photo & Video Archive
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
          Madina France Gallery
        </h1>
        <p className="mt-4 text-base text-[#3B423D] leading-relaxed">
          Explore authentic photographs of community gatherings, residential streets,
          buildings, farmland, and landscapes in Madina France.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E4DDD0]">
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#143326] text-[#F8F5EE] border-[#143326]'
                : 'bg-white text-[#4A524C] border-[#D7CFC0] hover:border-[#143326]'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#143326] text-[#F8F5EE] border-[#143326]'
                  : 'bg-white text-[#4A524C] border-[#D7CFC0] hover:border-[#143326]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] border border-[#E4DDD0] self-start lg:self-auto shrink-0">
          {(['all', 'photo', 'video'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMediaType(type)}
              className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${
                mediaType === type
                  ? 'bg-white text-[#143326] shadow-xs'
                  : 'text-[#5A615C] hover:text-[#143326]'
              }`}
            >
              {type === 'all' ? 'All Media' : `${type}s`}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredItems.length === 0 ? (
        <div className="my-14 p-14 bg-white border border-[#E4DDD0] text-center">
          <p className="font-serif text-3xl text-[#143326]">
            {mediaType === 'video'
              ? 'No videos have been published yet.'
              : 'No items found in this category.'}
          </p>
          <p className="mt-2 text-sm text-[#5A615C] max-w-md mx-auto">
            Authentic photographs and videos of Madina France will be added here as the
            community archive grows.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-[#E4DDD0] flex flex-col overflow-hidden group"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title}`}
                className="relative aspect-[4/3] overflow-hidden bg-[#143326] cursor-pointer text-left"
              >
                {item.mediaType === 'video' ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#143326] text-[#F8F5EE] p-6 text-center">
                    <Film className="w-8 h-8 text-[#C49A45] mb-2" aria-hidden="true" />
                    <span className="text-xs tracking-wide uppercase">Play Video</span>
                  </div>
                ) : (
                  <SafeImage
                    src={item.mediaUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <span className="absolute top-3 right-3 bg-[#143326]/85 text-[#F8F5EE] p-2">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-[#8B681F]">
                  {categoryNames[item.categorySlug] || item.categorySlug}
                  <span aria-hidden="true"> · </span>
                  {item.isConceptual ? 'Conceptual Illustration' : item.mediaType === 'video' ? 'Uploaded Video' : 'Authentic Photo'}
                  {item.capturedDate ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{formatReadableDate(item.capturedDate)}</span>
                    </>
                  ) : null}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#143326]">
                  {item.title}
                </h2>
                {item.caption ? (
                  <p className="mt-2 text-sm text-[#4A524C] leading-relaxed flex-1">
                    {item.caption}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}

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
