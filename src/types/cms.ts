import type { ProjectStatus } from '../utils/siteLogic';

export interface PublicSiteSettings {
  id: number;
  heroTitle: string;
  heroSlogan: string;
  heroDescription: string;
  publicEmail: string;
  publicPhone: string;
  publicWhatsappEnabled: boolean;
  addressLabel: string;
  googleMapsUrl: string;
  footerBio: string;
  updatedAt: string;
}

export interface SiteContentSection {
  id: number;
  sectionKey: string;
  page: string;
  title: string;
  subtitle: string;
  body: string;
  isVerified: boolean;
  updatedAt: string;
}

export interface GalleryCategory {
  id: number;
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
}

export interface MediaItem {
  id: number;
  title: string;
  caption: string;
  locationDescription: string;
  categorySlug: string;
  mediaType: 'photo' | 'video';
  mediaUrl: string;
  isConceptual: boolean;
  isFeaturedHero: boolean;
  capturedDate: string;
  sortOrder: number;
  createdAt: string;
}

export interface DevelopmentProject {
  id: number;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  objectives: string;
  currentChallenges: string;
  proposedInfrastructure: string;
  expectedBenefits: string;
  partnershipOpportunities: string;
  imageUrl: string;
  isConceptualImage: boolean;
  isFeaturedHighlight: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface AnnouncementItem {
  id: number;
  title: string;
  category: string;
  summary: string;
  body: string;
  eventDate: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VillageLandmark {
  id: number;
  name: string;
  category: string;
  description: string;
  latitude: string;
  longitude: string;
  isVerified: boolean;
  sortOrder: number;
}

export interface SiteBootstrapData {
  settings: PublicSiteSettings | null;
  siteContent: SiteContentSection[];
  categories: GalleryCategory[];
  mediaItems: MediaItem[];
  projects: DevelopmentProject[];
  announcements: AnnouncementItem[];
  landmarks: VillageLandmark[];
}

export type PageId =
  | 'home'
  | 'about'
  | 'explore'
  | 'gallery'
  | 'education'
  | 'development'
  | 'news'
  | 'contact';
