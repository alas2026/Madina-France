import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';
import type { MediaItem } from '../types/cms';
import { formatReadableDate } from '../utils/siteLogic';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../i18n/ui';

interface LightboxProps {
  items: MediaItem[];
  activeIndex: number;
  categoryNames: Record<string, string>;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  categoryNames,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];
  const item = items[activeIndex];

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, item, items.length, onChangeIndex, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-[#0D1E17]/95 flex flex-col items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#F8F5EE] text-[#1F2420] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#E4DDD0] bg-white">
          <div className="min-w-0">
            <p className="text-xs text-[#5A615C] truncate">
              {categoryNames[item.categorySlug] || item.categorySlug}
              <span aria-hidden="true"> · </span>
              {item.isConceptual
                ? copy.explore.conceptualIllustration
                : copy.explore.authenticPhoto}
              {item.capturedDate ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {formatReadableDate(item.capturedDate)}
                </>
              ) : null}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.gallery.closeViewer}
            className="p-2 text-[#1F2420] hover:bg-[#EFEAE0] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#143326] flex items-center justify-center min-h-[280px] max-h-[58vh] overflow-hidden">
          {item.mediaType === 'video' ? (
            <video
              src={item.mediaUrl}
              controls
              playsInline
              className="w-full max-h-[58vh] object-contain"
            />
          ) : (
            <img
              src={item.mediaUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[58vh] object-contain"
            />
          )}

          {items.length > 1 ? (
            <>
              <button
                type="button"
                aria-label={copy.gallery.prevItem}
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white text-[#143326] flex items-center justify-center transition-colors shadow"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label={copy.gallery.nextItem}
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white text-[#143326] flex items-center justify-center transition-colors shadow"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          ) : null}
        </div>

        <div className="p-6 overflow-y-auto bg-[#F8F5EE]">
          <h3 className="font-serif text-2xl font-semibold text-[#143326]">{item.title}</h3>
          {item.caption ? (
            <p className="mt-2 text-sm leading-relaxed text-[#3B423D] max-w-3xl">
              {item.caption}
            </p>
          ) : null}
          <div className="mt-4 pt-3 border-t border-[#E4DDD0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5A615C]">
            {item.locationDescription ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8B681F]" aria-hidden="true" />
                {item.locationDescription}
              </span>
            ) : null}
            {item.capturedDate ? (
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-[#8B681F]" aria-hidden="true" />
                {formatReadableDate(item.capturedDate)}
              </span>
            ) : null}
            <span className="tabular-nums">
              {copy.gallery.itemCounter(activeIndex + 1, items.length)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
