import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId, SiteBootstrapData } from '../types/cms';
import { useLanguage } from '../i18n/LanguageContext';
import { NAV_LINKS_BY_LANG, UI_COPY } from '../i18n/ui';
import { NavPreviewPanel } from './NavPreviewPanel';
import { LanguageToggle } from './LanguageToggle';

interface NavbarProps {
  activePage: PageId;
  siteData: SiteBootstrapData;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, siteData, onNavigate }: NavbarProps) {
  const { lang } = useLanguage();
  const links = NAV_LINKS_BY_LANG[lang];
  const copy = UI_COPY[lang];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPage, setHoveredPage] = useState<PageId | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredPage(null);
      closeTimerRef.current = null;
    }, 150);
  };

  useEffect(() => {
    return () => {
      cancelClose();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        cancelClose();
        setHoveredPage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelect = (page: PageId) => {
    cancelClose();
    setHoveredPage(null);
    setMobileOpen(false);
    onNavigate(page);
  };

  const handleHeaderBlur = (event: React.FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget || !headerRef.current?.contains(nextTarget)) {
      scheduleClose();
    }
  };

  return (
    <header
      ref={headerRef}
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      onBlur={handleHeaderBlur}
      className="sticky top-0 z-40 bg-[#F8F5EE]/95 backdrop-blur-sm border-b border-[#E4DDD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#143326] whitespace-nowrap shrink-0"
        >
          MADINA FRANCE
        </a>

        <div className="hidden lg:flex items-center gap-6 xl:gap-7 h-full">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-5 xl:gap-6 h-full"
          >
            {links.map((link) => {
              const isActive = activePage === link.id;
              const isHovered = hoveredPage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onMouseEnter={() => {
                    cancelClose();
                    setHoveredPage(link.id);
                  }}
                  onFocus={() => {
                    cancelClose();
                    setHoveredPage(link.id);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  aria-expanded={isHovered}
                  className={`text-sm whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isHovered
                      ? 'border-[#C49A45] text-[#143326] font-medium'
                      : isActive
                        ? 'border-[#C49A45]/75 text-[#143326] font-medium'
                        : 'border-transparent text-[#4A524C] hover:text-[#143326] hover:border-[#C49A45]/60'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <LanguageToggle />
        </div>

        <div className="flex items-center gap-2.5 shrink-0 lg:hidden">
          <LanguageToggle compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="p-2 text-[#143326] hover:bg-[#EFEAE0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {hoveredPage ? (
        <NavPreviewPanel
          page={hoveredPage}
          siteData={siteData}
          onNavigate={onNavigate}
          onClose={() => {
            cancelClose();
            setHoveredPage(null);
          }}
        />
      ) : null}

      {mobileOpen ? (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E4DDD0] bg-[#F8F5EE] px-4 py-4 shadow-md"
        >
          <div className="flex flex-col divide-y divide-[#E4DDD0]">
            {links.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 text-sm transition-colors ${
                    isActive
                      ? 'text-[#143326] font-semibold'
                      : 'text-[#4A524C] hover:text-[#143326]'
                  }`}
                >
                  {link.fullLabel}
                </a>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
