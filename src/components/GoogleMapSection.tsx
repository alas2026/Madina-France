import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { VillageLandmark } from '../types/cms';
import {
  GOOGLE_MAPS_SHORT_URL,
  GOOGLE_MAPS_VISITOR_URL,
  MADINA_FRANCE_LOCATION,
  PUBLIC_PLACE_NAME,
} from '../utils/siteLogic';

interface GoogleMapSectionProps {
  googleMapsUrl?: string;
  landmarks: VillageLandmark[];
  compact?: boolean;
}

export function GoogleMapSection({
  googleMapsUrl = GOOGLE_MAPS_SHORT_URL,
  landmarks,
  compact = false,
}: GoogleMapSectionProps) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<number | 'primary' | null>(
    'primary'
  );
  const directionsUrl = googleMapsUrl;

  const mappableLandmarks = landmarks.filter((lm) => {
    const lat = Number(lm.latitude);
    const lng = Number(lm.longitude);
    return Number.isFinite(lat) && Number.isFinite(lng) && lm.latitude.trim() !== '';
  });

  const selectedLandmark =
    selectedLandmarkId && selectedLandmarkId !== 'primary'
      ? mappableLandmarks.find((lm) => lm.id === selectedLandmarkId) ?? null
      : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-8 border border-[#E4DDD0] bg-[#EFEAE0] overflow-hidden min-h-[380px] lg:min-h-[520px] flex flex-col">
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="en" region="SN">
            <div className={`w-full flex-1 ${compact ? 'min-h-[380px]' : 'min-h-[420px] lg:min-h-[520px]'} h-full`}>
              <GoogleMap
                defaultCenter={{
                  lat: MADINA_FRANCE_LOCATION.lat,
                  lng: MADINA_FRANCE_LOCATION.lng,
                }}
                defaultZoom={14}
                mapId="DEMO_MAP_ID"
                gestureHandling="cooperative"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%', minHeight: compact ? '380px' : '460px' }}
              >
                <AdvancedMarker
                  position={{
                    lat: MADINA_FRANCE_LOCATION.lat,
                    lng: MADINA_FRANCE_LOCATION.lng,
                  }}
                  title={PUBLIC_PLACE_NAME}
                  onClick={() => setSelectedLandmarkId('primary')}
                >
                  <Pin
                    background="#143326"
                    borderColor="#C49A45"
                    glyphColor="#F8F5EE"
                  />
                </AdvancedMarker>

                {mappableLandmarks
                  .filter((lm) => lm.name !== PUBLIC_PLACE_NAME)
                  .map((lm) => (
                    <AdvancedMarker
                      key={lm.id}
                      position={{ lat: Number(lm.latitude), lng: Number(lm.longitude) }}
                      title={lm.name}
                      onClick={() => setSelectedLandmarkId(lm.id)}
                    >
                      <Pin
                        background="#C49A45"
                        borderColor="#143326"
                        glyphColor="#143326"
                      />
                    </AdvancedMarker>
                  ))}

                {selectedLandmarkId === 'primary' ? (
                  <InfoWindow
                    position={{
                      lat: MADINA_FRANCE_LOCATION.lat,
                      lng: MADINA_FRANCE_LOCATION.lng,
                    }}
                    onCloseClick={() => setSelectedLandmarkId(null)}
                  >
                    <div className="text-[#1F2420] pr-2 pb-1.5 max-w-[220px]">
                      <p className="font-serif font-semibold text-base text-[#143326]">
                        {PUBLIC_PLACE_NAME}
                      </p>
                      <p className="text-xs text-[#5A615C] mt-0.5">
                        Sédhiou Region, Senegal
                      </p>
                      <div className="mt-2.5 flex flex-col items-start gap-1.5">
                        <a
                          href={directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-xs font-medium text-[#143326] underline underline-offset-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C49A45] focus-visible:ring-offset-2 rounded-[2px]"
                        >
                          Get Directions
                        </a>
                        <a
                          href={GOOGLE_MAPS_VISITOR_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-xs text-[#5A615C] hover:text-[#143326] underline underline-offset-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C49A45] focus-visible:ring-offset-2 rounded-[2px]"
                        >
                          Visitor Satellite View
                        </a>
                      </div>
                    </div>
                  </InfoWindow>
                ) : selectedLandmark ? (
                  <InfoWindow
                    position={{
                      lat: Number(selectedLandmark.latitude),
                      lng: Number(selectedLandmark.longitude),
                    }}
                    onCloseClick={() => setSelectedLandmarkId(null)}
                  >
                    <div className="text-[#1F2420] pr-2 max-w-[220px]">
                      <p className="font-serif font-semibold text-base text-[#143326]">
                        {selectedLandmark.name}
                      </p>
                      <p className="text-xs text-[#5A615C] mt-0.5">
                        {selectedLandmark.category}
                      </p>
                      {selectedLandmark.description ? (
                        <p className="text-xs text-[#3B423D] mt-1">
                          {selectedLandmark.description}
                        </p>
                      ) : null}
                    </div>
                  </InfoWindow>
                ) : null}
              </GoogleMap>
            </div>
          </APIProvider>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center bg-[#EFEAE0]">
            <MapPin className="w-8 h-8 text-[#143326] mb-3" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-semibold text-[#143326]">
              {PUBLIC_PLACE_NAME}
            </h3>
            <p className="text-sm text-[#5A615C] mt-1 max-w-md">
              Sédhiou Region, Senegal. Open the verified Google Maps pin directly for
              satellite views, village surroundings, and route navigation.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#143326] text-[#143326] text-sm font-medium hover:bg-white transition-colors"
              >
                Open in Google Maps
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={GOOGLE_MAPS_VISITOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C49A45] text-[#143326] text-sm font-medium hover:bg-white transition-colors"
              >
                Visitor Satellite Map
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-4 bg-white border border-[#E4DDD0] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#8B681F] font-medium">
            Official Location Reference
          </p>
          <h3 className="font-serif text-3xl font-semibold text-[#143326] mt-2">
            {PUBLIC_PLACE_NAME}
          </h3>
          <p className="text-sm text-[#5A615C] mt-1">
            Sédhiou Region, Senegal
          </p>

          <p className="text-sm leading-relaxed text-[#3B423D] mt-5">
            This interactive map displays the exact village location supplied by the
            community on Google Maps. The public place name remains strictly{' '}
            <strong className="font-medium text-[#143326]">{PUBLIC_PLACE_NAME}</strong>.
          </p>

          <div className="mt-6 pt-5 border-t border-[#E4DDD0]">
            <h4 className="font-serif text-lg font-medium text-[#143326] mb-3">
              Verified Landmarks
            </h4>
            <ul className="space-y-3 text-sm">
              {landmarks.map((lm) => (
                <li key={lm.id} className="border-b border-[#EFEAE0] pb-2.5 last:border-none">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-medium text-[#1F2420]">{lm.name}</span>
                    <span className="text-[11px] text-[#5A615C] shrink-0">
                      {lm.isVerified ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-xs text-[#5A615C] mt-0.5">{lm.category}</p>
                  {lm.description ? (
                    <p className="text-xs text-[#4A524C] mt-1 leading-relaxed">
                      {lm.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
            {landmarks.length <= 1 ? (
              <p className="text-xs text-[#5A615C] mt-3 leading-relaxed">
                Additional village landmarks (such as the primary school or community
                gathering spaces) can be added once their exact locations are verified.
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E4DDD0] flex flex-col gap-2.5">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            Get Directions
          </a>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#143326] text-[#143326] text-sm font-medium hover:bg-[#F8F5EE] transition-colors"
          >
            Open in Google Maps
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={GOOGLE_MAPS_VISITOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#C49A45] bg-[#FBF6EA] text-[#143326] text-sm font-medium hover:bg-[#F4ECD7] transition-colors"
          >
            Visitor Satellite Map
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
