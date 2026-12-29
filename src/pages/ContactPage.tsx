import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { PublicSiteSettings } from '../types/cms';
import {
  GOOGLE_MAPS_SHORT_URL,
  GOOGLE_MAPS_VISITOR_URL,
  resolvePublicContactPhone,
} from '../utils/siteLogic';
import { EnquiryForm } from '../components/EnquiryForm';

interface ContactPageProps {
  settings: PublicSiteSettings | null;
}

export function ContactPage({ settings }: ContactPageProps) {
  const mapsUrl = settings?.googleMapsUrl || GOOGLE_MAPS_SHORT_URL;
  const contactPhone = resolvePublicContactPhone({
    publicPhone: settings?.publicPhone || '',
    publicWhatsappEnabled: settings?.publicWhatsappEnabled || false,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-3xl pb-10 border-b border-[#E4DDD0]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#8B681F] font-medium">
          Contact & Community Connection
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#143326] leading-tight">
          Connect With Madina France
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#3B423D] leading-relaxed">
          Whether you are a community member, diaspora family member, researcher, NGO, or
          potential development partner, we welcome your message.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E4DDD0] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#143326]">
                Official Village Details
              </h2>
              <p className="mt-1 text-sm text-[#5A615C]">
                Verified public location details for Madina France.
              </p>
            </div>

            <div className="space-y-4 text-sm text-[#333A35]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8B681F] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#143326]">MADINA FRANCE</p>
                  <p className="text-[#5A615C]">
                    {settings?.addressLabel || 'Sédhiou Region, Senegal'}
                  </p>
                  <div className="flex flex-col items-start gap-1 mt-1">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#143326] underline underline-offset-4"
                    >
                      Open on Google Maps
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={GOOGLE_MAPS_VISITOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8B681F] hover:text-[#143326] underline underline-offset-4"
                    >
                      Visitor Satellite Map
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {settings?.publicEmail ? (
                <div className="flex items-start gap-3 pt-4 border-t border-[#EFEAE0]">
                  <Mail className="w-4 h-4 text-[#8B681F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A615C]">
                      Community Email
                    </p>
                    <a
                      href={`mailto:${settings.publicEmail}`}
                      className="font-medium text-[#143326] hover:underline"
                    >
                      {settings.publicEmail}
                    </a>
                  </div>
                </div>
              ) : null}

              {contactPhone.displayPhone ? (
                <div className="flex items-start gap-3 pt-4 border-t border-[#EFEAE0]">
                  <Phone className="w-4 h-4 text-[#8B681F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A615C]">
                      Public Community Telephone
                    </p>
                    <p className="font-medium text-[#143326] tabular-nums">
                      {contactPhone.displayPhone}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t border-[#EFEAE0] text-xs text-[#5A615C] leading-relaxed">
                  Direct telephone and WhatsApp contact numbers are kept private and are
                  not published on this static website. Please use the message builder to
                  prepare your enquiry.
                </div>
              )}
            </div>

            {contactPhone.whatsappUrl ? (
              <a
                href={contactPhone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1D4635] text-white text-sm font-medium hover:bg-[#143326] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Contact via WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm
            enquiryType="contact"
            heading="Prepare a Message"
            description="Draft and validate your message below, then copy it to share with the community team."
            submitLabel="Prepare Message"
            publicEmail={settings?.publicEmail || ''}
          />
        </div>
      </div>
    </div>
  );
}
