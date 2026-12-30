import { useEffect, useState } from 'react';
import type { PageId } from './types/cms';
import { STATIC_SITE_DATA } from './data/staticSiteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExploreVillagePage } from './pages/ExploreVillagePage';
import { GalleryPage } from './pages/GalleryPage';
import { EducationPage } from './pages/EducationPage';
import { DevelopmentPage } from './pages/DevelopmentPage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'MADINA FRANCE – Official Community Website, Sédhiou, Senegal',
  about: 'About Madina France – Heritage, Identity & Vision | Sédhiou, Senegal',
  explore: 'Explore Our Village – Surroundings & Google Maps | MADINA FRANCE',
  gallery: 'Photo & Video Gallery | MADINA FRANCE, Senegal',
  education: 'Education – Primary School & Priorities | MADINA FRANCE',
  development: 'Community Development & Clean Water Initiative | MADINA FRANCE',
  news: 'News and Updates | MADINA FRANCE',
  contact: 'Contact Us | MADINA FRANCE, Sédhiou Region',
};

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'explore',
  'gallery',
  'education',
  'development',
  'news',
  'contact',
]);

function resolveInitialPage(): PageId {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase() as PageId;
  if (VALID_PAGES.has(hash)) return hash;
  const seg = window.location.pathname.replace(/^\//, '').toLowerCase() as PageId;
  if (VALID_PAGES.has(seg)) return seg;
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(resolveInitialPage);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const data = STATIC_SITE_DATA;

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(resolveInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1F2420]">
      {mapsQuotaExceeded ? (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      ) : null}

      <Navbar activePage={activePage} siteData={data} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <HomePage
            settings={data.settings}
            siteContent={data.siteContent}
            mediaItems={data.mediaItems}
            projects={data.projects}
            landmarks={data.landmarks}
            onNavigate={navigate}
          />
        ) : activePage === 'about' ? (
          <AboutPage siteContent={data.siteContent} onNavigate={navigate} />
        ) : activePage === 'explore' ? (
          <ExploreVillagePage
            settings={data.settings}
            categories={data.categories}
            mediaItems={data.mediaItems}
            landmarks={data.landmarks}
          />
        ) : activePage === 'gallery' ? (
          <GalleryPage
            categories={data.categories}
            mediaItems={data.mediaItems}
          />
        ) : activePage === 'education' ? (
          <EducationPage
            siteContent={data.siteContent}
            mediaItems={data.mediaItems}
            onNavigate={navigate}
          />
        ) : activePage === 'development' ? (
          <DevelopmentPage
            siteContent={data.siteContent}
            projects={data.projects}
          />
        ) : activePage === 'news' ? (
          <NewsPage
            announcements={data.announcements}
            onNavigate={navigate}
          />
        ) : (
          <ContactPage settings={data.settings} />
        )}
      </main>

      <Footer settings={data.settings} onNavigate={navigate} />
    </div>
  );
}
