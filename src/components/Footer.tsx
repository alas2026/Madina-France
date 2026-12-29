import { ExternalLink, MapPin, Mail, Phone } from 'lucide-react';
import type { PageId, PublicSiteSettings } from '../types/cms';
import {
  GOOGLE_MAPS_SHORT_URL,
  GOOGLE_MAPS_VISITOR_URL,
  resolvePublicContactPhone,
} from '../utils/siteLogic';

interface FooterProps {
  settings: PublicSiteSettings | null;
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Madina France' },
  { id: 'explore', label: 'Explore Our Village' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'education', label: 'Education' },
  { id: 'development', label: 'Community Development' },
  { id: 'news', label: 'News and Updates' },
  { id: 'contact', label: 'Contact Us' },
];

export function Footer({ settings, onNavigate }: FooterProps) {
  const mapsUrl = settings?.googleMapsUrl || GOOGLE_MAPS_SHORT_URL;
  const phoneInfo = resolvePublicContactPhone({
    publicPhone: settings?.publicPhone || '',
    publicWhatsappEnabled: settings?.publicWhatsappEnabled || false,
  });

  return (
    <footer className="bg-[#143326] text-[#F8F5EE] border-t border-[#C49A45]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-3xl font-semibold tracking-[0.06em] text-white">
              MADINA FRANCE
            </h2>
            <p className="text-sm text-[#D7D2C6] tracking-wide">
              {settings?.heroSlogan || 'Our Village. Our Heritage. Our Future.'}
            </p>
            <p className="text-sm leading-relaxed text-[#CFC9BC] max-w-md">
              {settings?.footerBio ||
                'Connecting Madina France in the Sédhiou Region of Senegal to the world through community identity, local heritage, verified information and sustainable development.'}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-medium text-[#E5C989]">Explore</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#DCD6C8] hover:text-[#E5C989] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-medium text-[#E5C989]">
              Location & Contact
            </h3>
            <div className="space-y-3 text-sm text-[#DCD6C8]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C49A45] shrink-0 mt-0.5" aria-hidden="true" />
                <span>MADINA FRANCE, {settings?.addressLabel || 'Sédhiou Region, Senegal'}</span>
              </p>

              <div className="flex flex-col items-start gap-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E5C989] hover:text-white underline underline-offset-4 transition-colors"
                >
                  Open on Google Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={GOOGLE_MAPS_VISITOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DCD6C8] hover:text-[#E5C989] underline underline-offset-4 transition-colors"
                >
                  Visitor Satellite Map
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {settings?.publicEmail ? (
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C49A45] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.publicEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.publicEmail}
                  </a>
                </p>
              ) : (
                <p className="text-xs text-[#B9B3A5]">
                  Reach the community team through our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="underline hover:text-[#E5C989]"
                  >
                    Contact page
                  </button>
                  .
                </p>
              )}

              {phoneInfo.displayPhone ? (
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#C49A45] shrink-0" aria-hidden="true" />
                  <span>{phoneInfo.displayPhone}</span>
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9B3A5]">
          <p>
            © {new Date().getFullYear()} MADINA FRANCE. All rights reserved.
          </p>
          <p className="text-[#CFC9BC]">
            Our Village. Our Heritage. Our Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
