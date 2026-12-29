import { useState } from 'react';
import { Calendar, Newspaper } from 'lucide-react';
import type { AnnouncementItem, PageId } from '../types/cms';
import { formatReadableDate } from '../utils/siteLogic';

interface NewsPageProps {
  announcements: AnnouncementItem[];
  onNavigate: (page: PageId) => void;
}

export function NewsPage({ announcements, onNavigate }: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(announcements.map((a) => a.category)))];
  const visible =
    selectedCategory === 'All'
      ? announcements
      : announcements.filter((a) => a.category === selectedCategory);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="pb-10 border-b border-[#E4DDD0] max-w-2xl">
        <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
          Community Updates
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
          News and Announcements
        </h1>
        <p className="mt-4 text-base text-[#3B423D] leading-relaxed">
          Verified village announcements, community meetings, education updates, and
          development notices will be published here when confirmed.
        </p>
      </div>

      {announcements.length > 0 && categories.length > 2 ? (
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#143326] text-[#F8F5EE] border-[#143326]'
                  : 'bg-white text-[#4A524C] border-[#D7CFC0] hover:border-[#143326]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <div className="mt-12 bg-white border border-[#E4DDD0] p-12 sm:p-16 text-center">
          <Newspaper className="w-8 h-8 text-[#8B681F] mx-auto mb-4" aria-hidden="true" />
          <h2 className="font-serif text-3xl font-semibold text-[#143326]">
            No Verified Announcements Published Yet
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A615C] max-w-lg mx-auto leading-relaxed">
            We do not publish fictional news or placeholder events. When community
            meetings, education notices, or project updates are confirmed, they will be
            added to this page.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="mt-6 px-6 py-3 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors cursor-pointer"
          >
            Contact the Community Team
          </button>
        </div>
      ) : (
        <div className="mt-10 divide-y divide-[#E4DDD0] bg-white border border-[#E4DDD0]">
          {visible.map((item) => (
            <article key={item.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8B681F]">
                <span className="font-medium">{item.category}</span>
                {item.eventDate ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#5A615C] tabular-nums">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {formatReadableDate(item.eventDate)}
                    </span>
                  </>
                ) : null}
                <span aria-hidden="true">·</span>
                <span className="text-[#5A615C] tabular-nums">
                  Posted {formatReadableDate(item.createdAt)}
                </span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#143326]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#3B423D]">{item.summary}</p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A524C] whitespace-pre-line">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
