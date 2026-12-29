import type { SiteBootstrapData } from '../types/cms';
import { GOOGLE_MAPS_SHORT_URL } from '../utils/siteLogic';

const HERO_IMG = '/src/assets/images/madina_hero_illustration_1798020431026.jpg';
const CLEAN_WATER_IMG = '/src/assets/images/clean_water_concept_1798020431972.jpg';
const SCHOOL_IMG = '/src/assets/images/primary_school_concept_1798020432491.jpg';
const WELL_IMG = '/src/assets/images/traditional_well_concept_1798020432236.jpg';
const AGRI_IMG = '/src/assets/images/agriculture_concept_1798020432266.jpg';
const HERITAGE_IMG = '/src/assets/images/madina_og_banner_1798020433166.jpg';

/**
 * Static content bundle for the MADINA FRANCE community website.
 * Maintain strict factual honesty: do not invent population figures,
 * historical dates, leaders, school statistics, active projects, or donors.
 * Do not place private personal phone numbers in this public client bundle.
 */
export const STATIC_SITE_DATA: SiteBootstrapData = {
  settings: {
    id: 1,
    heroTitle: 'MADINA FRANCE',
    heroSlogan: 'Our Village. Our Heritage. Our Future.',
    heroDescription:
      'Discover the community, people, surroundings and development aspirations of Madina France, Senegal.',
    publicEmail: '',
    publicPhone: '',
    publicWhatsappEnabled: false,
    addressLabel: 'Sédhiou Region, Senegal',
    googleMapsUrl: GOOGLE_MAPS_SHORT_URL,
    footerBio:
      'Connecting Madina France in the Sédhiou Region of Senegal to the world through community identity, local heritage, verified information and sustainable development.',
    updatedAt: '2026-12-29',
  },

  categories: [
    {
      id: 1,
      slug: 'village-life',
      name: 'Village Life',
      description: 'Daily life, gatherings, and authentic community moments in Madina France.',
      sortOrder: 1,
    },
    {
      id: 2,
      slug: 'village-landscapes',
      name: 'Village Landscapes',
      description: 'Surroundings, trees, open landscapes, and seasonal views of the area.',
      sortOrder: 2,
    },
    {
      id: 3,
      slug: 'education',
      name: 'Education',
      description: 'Photographs and resources connected to primary education in Madina France.',
      sortOrder: 3,
    },
    {
      id: 4,
      slug: 'community-facilities',
      name: 'Community Facilities',
      description: 'Existing public spaces, residential areas, roads, and pathways.',
      sortOrder: 4,
    },
    {
      id: 5,
      slug: 'water-and-infrastructure',
      name: 'Water and Infrastructure',
      description: 'Traditional wells, water access realities, and conceptual improvement designs.',
      sortOrder: 5,
    },
    {
      id: 6,
      slug: 'agriculture',
      name: 'Agriculture',
      description: 'Agricultural surroundings and sustainable farming aspirations.',
      sortOrder: 6,
    },
    {
      id: 7,
      slug: 'community-events',
      name: 'Community Events',
      description: 'Verified meetings, celebrations, and community gatherings.',
      sortOrder: 7,
    },
    {
      id: 8,
      slug: 'development-projects',
      name: 'Development Projects',
      description: 'Conceptual illustrations and future planning documentation for proposed projects.',
      sortOrder: 8,
    },
  ],

  siteContent: [
    {
      id: 1,
      sectionKey: 'home_intro',
      page: 'home',
      title: 'Welcome to Madina France',
      subtitle: 'Sédhiou Region, Senegal',
      body: 'Madina France is a village community located in the Sédhiou Region of Senegal. This official digital home connects residents, diaspora families, visitors, and development partners around verified village information, local heritage, education, and practical future priorities.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 2,
      sectionKey: 'about_intro',
      page: 'about',
      title: 'Introduction to Madina France',
      subtitle: 'Community Profile',
      body: 'Madina France is a rural village situated in the Sédhiou Region of southern Senegal. This profile exists to share accurate, verified information about the village and its community aspirations with the wider world. Population figures and administrative details will be published here once formally confirmed by the community.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 3,
      sectionKey: 'about_history',
      page: 'about',
      title: 'Village Background and History',
      subtitle: 'Awaiting Verified Community Records',
      body: 'Verified historical accounts, founding dates, family lineage notes, and oral heritage records for Madina France have not yet been published on this page. Confirmed records gathered with village elders will be added in future website updates.',
      isVerified: false,
      updatedAt: '2026-12-29',
    },
    {
      id: 4,
      sectionKey: 'about_geography',
      page: 'about',
      title: 'Geographic Location',
      subtitle: 'Sédhiou Region, Southern Senegal',
      body: 'Madina France is located in the Sédhiou Region of Senegal, referenced publicly through our verified Google Maps pin. Exact distance notes, neighbouring localities, and seasonal road access details can be expanded as verified information becomes available.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 5,
      sectionKey: 'about_identity',
      page: 'about',
      title: 'Community Identity',
      subtitle: 'Shared Values and Belonging',
      body: 'This section celebrates the people and collective spirit of Madina France. Specific cultural groups, languages spoken, and community leadership roles are intentionally left open for verified contribution so that every detail published accurately reflects the village.',
      isVerified: false,
      updatedAt: '2026-12-29',
    },
    {
      id: 6,
      sectionKey: 'about_environment',
      page: 'about',
      title: 'Local Environment',
      subtitle: 'Land, Trees and Seasonal Rhythm',
      body: 'Situated in the Casamance / Sédhiou area of southern Senegal, the local environment shapes daily life, water availability, and seasonal farming. Verified descriptions of local vegetation, soil conditions, and environmental challenges can be added as confirmed details are collected.',
      isVerified: false,
      updatedAt: '2026-12-29',
    },
    {
      id: 7,
      sectionKey: 'about_traditions',
      page: 'about',
      title: 'Traditional Community Life',
      subtitle: 'Heritage and Mutual Support',
      body: 'Verified stories about gatherings, customs, hospitality, and community traditions in Madina France will be preserved here. Accounts approved by families and elders will ensure respectful and accurate representation.',
      isVerified: false,
      updatedAt: '2026-12-29',
    },
    {
      id: 8,
      sectionKey: 'about_vision',
      page: 'about',
      title: 'Vision for the Future',
      subtitle: 'Honest Priorities, Sustainable Growth',
      body: 'Our vision is practical and community-led: secure safe, reliable drinking water through modern borehole infrastructure, strengthen primary education, improve village pathways and sanitation, expand access to basic healthcare information, and support sustainable local livelihoods.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 9,
      sectionKey: 'education_overview',
      page: 'education',
      title: 'Primary Education in Madina France',
      subtitle: 'Existing Community Facility',
      body: 'Madina France has a primary school serving children in the community. Formal school naming, enrolment figures, classroom counts, and academic performance indicators are intentionally omitted until verified and confirmed by the community.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 10,
      sectionKey: 'water_situation',
      page: 'development',
      title: 'Water Access and Sanitation',
      subtitle: 'Current Community Reality',
      body: 'Madina France does not currently have properly developed borehole infrastructure. Residents rely on traditional hand-dug wells, where water is drawn manually using ropes and containers. Improving access to safe, clean, and reliable drinking water—together with dignified sanitation infrastructure—is the foremost development priority for the community.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 11,
      sectionKey: 'infrastructure_situation',
      page: 'development',
      title: 'Community Infrastructure',
      subtitle: 'Future Development Priority',
      body: 'Village infrastructure remains an area of ongoing need and future planning. Priority areas include village roads and pathways, seasonal drainage systems, safe public facilities, shared community gathering spaces, and improved sanitation.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 12,
      sectionKey: 'healthcare_situation',
      page: 'development',
      title: 'Healthcare Access',
      subtitle: 'Health Awareness and Nearby Services',
      body: 'Access to basic healthcare, essential medical supplies, community health education, and dependable transport to nearby healthcare services are vital priorities. This website does not state that Madina France has a health centre; verified updates about nearby facilities can be added once confirmed.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
    {
      id: 13,
      sectionKey: 'agriculture_situation',
      page: 'development',
      title: 'Agriculture and Livelihoods',
      subtitle: 'Sustainable Development Opportunity',
      body: 'Agriculture and local livelihoods represent important areas for long-term resilience. Potential areas of support include improved farming methods, tools and agricultural equipment, practical training, and more reliable water access for cultivation. Specific existing crops and cooperatives will be documented once verified.',
      isVerified: true,
      updatedAt: '2026-12-29',
    },
  ],

  projects: [
    {
      id: 1,
      slug: 'solar-powered-borehole-project',
      title: 'Madina France Solar-Powered Borehole Project',
      category: 'Clean Water',
      status: 'PROPOSED PROJECT',
      summary:
        'A proposed deep borehole equipped with a solar-powered water pumping system to transition Madina France from manual traditional well extraction to reliable, safe drinking water.',
      objectives:
        'Establish a properly constructed, protected borehole powered by renewable solar energy; reduce the physical burden of manually drawing water by rope and bucket; provide consistent safe drinking water for households throughout the year.',
      currentChallenges:
        'Madina France currently has no properly developed borehole infrastructure. Residents depend on traditional hand-dug wells, drawing water manually using ropes and containers, which increases vulnerability to water quality concerns and seasonal scarcity.',
      proposedInfrastructure:
        'Hydrogeological site survey and properly cased borehole\nSubmersible solar-powered water pump and controller\nGround-mounted solar panel array with protective fencing\nCommunity water quality testing and maintenance training plan',
      expectedBenefits:
        'Safer drinking water access for village households\nSignificant daily time savings for families\nImproved hygiene and sanitation foundations\nLow ongoing fuel cost through clean solar power',
      partnershipOpportunities:
        'We welcome enquiries from water-focused NGOs, engineering charities, development agencies, charitable foundations, and individual supporters interested in funding feasibility surveys, drilling, or solar pumping equipment.',
      imageUrl: CLEAN_WATER_IMG,
      isConceptualImage: true,
      isFeaturedHighlight: true,
      sortOrder: 1,
      updatedAt: '2026-12-29',
    },
    {
      id: 2,
      slug: 'clean-water-storage-and-distribution',
      title: 'Clean Water Storage and Distribution Project',
      category: 'Clean Water',
      status: 'PROPOSED PROJECT',
      summary:
        'A proposed elevated water storage tank and network of community standpipe distribution points designed to deliver safe water conveniently across residential areas.',
      objectives:
        'Provide reliable elevated water storage capacity paired with well-drained community distribution taps so households can access clean water safely and hygienically.',
      currentChallenges:
        'Without elevated storage or piped distribution points, water must be collected directly from open traditional wells and carried manually back to homes.',
      proposedInfrastructure:
        'Sturdy elevated water storage tank on a structural tower\nGravity-fed distribution piping to accessible village zones\nConcrete standpipe kiosks with drainage aprons\nBasic community maintenance toolkit and spare parts reserve',
      expectedBenefits:
        'Reduced congestion and safer water collection conditions\nProtected, enclosed storage minimizing external contamination\nEquitable water access across village neighbourhoods',
      partnershipOpportunities:
        'Open to co-funding partnerships for tank construction, pipework materials, standpipe masonry, and technical oversight.',
      imageUrl: CLEAN_WATER_IMG,
      isConceptualImage: true,
      isFeaturedHighlight: false,
      sortOrder: 2,
      updatedAt: '2026-12-29',
    },
    {
      id: 3,
      slug: 'primary-school-improvement-project',
      title: 'Primary School Improvement Project',
      category: 'Education',
      status: 'PROPOSED PROJECT',
      summary:
        'A proposed initiative supporting Madina France’s existing primary school through classroom improvements, durable furniture, textbooks, and learning materials.',
      objectives:
        'Strengthen the learning environment for primary school pupils and teachers by addressing essential facility, furniture, and educational material needs.',
      currentChallenges:
        'Rural primary schools often require ongoing investment in classroom upkeep, desks, reading books, and classroom teaching aids. Specific verified assessments can be added by school representatives.',
      proposedInfrastructure:
        'Targeted classroom repairs, ventilation, and weatherproofing\nDurable student desks, benches, and teacher workstations\nTextbooks, exercise notebooks, chalkboards, and basic library shelf\nPractical educational supplies supporting pupils and teachers',
      expectedBenefits:
        'More comfortable, dignified spaces for young learners\nBetter access to reading and foundational learning materials\nStronger support for teachers working in the community',
      partnershipOpportunities:
        'Education charities, diaspora associations, book-drive organisers, and foundation partners are invited to discuss verified needs assessments.',
      imageUrl: SCHOOL_IMG,
      isConceptualImage: true,
      isFeaturedHighlight: false,
      sortOrder: 3,
      updatedAt: '2026-12-29',
    },
    {
      id: 4,
      slug: 'village-roads-and-infrastructure',
      title: 'Village Roads and Infrastructure Improvement',
      category: 'Infrastructure',
      status: 'PROPOSED PROJECT',
      summary:
        'Proposed improvements to internal village pathways, access roads, seasonal drainage, and shared public gathering spaces.',
      objectives:
        'Improve everyday mobility, rainwater drainage, and resilience of shared community pathways connecting homes, the primary school, and access routes.',
      currentChallenges:
        'Unpaved rural roads and pathways can face erosion and accessibility challenges during seasonal rainfall.',
      proposedInfrastructure:
        'Upgraded earth pathways and essential drainage channels\nSafe pedestrian access around community gathering areas\nShaded, maintained public spaces for village meetings',
      expectedBenefits:
        'Safer year-round movement for families, schoolchildren, and vehicles\nReduced rainwater pooling and erosion near residential areas\nImproved emergency and transport connectivity to nearby services',
      partnershipOpportunities:
        'Seeking technical guidance and material support from rural infrastructure programmes and local development partners.',
      imageUrl: HERO_IMG,
      isConceptualImage: true,
      isFeaturedHighlight: false,
      sortOrder: 4,
      updatedAt: '2026-12-29',
    },
    {
      id: 5,
      slug: 'community-sanitation-and-environment',
      title: 'Community Sanitation and Environmental Improvement',
      category: 'Sanitation',
      status: 'PROPOSED PROJECT',
      summary:
        'Proposed sanitation awareness, hygiene infrastructure, and environmental stewardship measures aimed at safeguarding community health and local surroundings.',
      objectives:
        'Pair future clean water access with practical household and public sanitation improvements, waste management awareness, and tree preservation.',
      currentChallenges:
        'Safe drinking water investments achieve the greatest health impact when accompanied by improved sanitation practices and community hygiene facilities.',
      proposedInfrastructure:
        'Hygiene and safe-water handling education initiatives\nPublic sanitation planning for community spaces and school grounds\nLocal waste collection awareness and shade-tree planting',
      expectedBenefits:
        'Healthier residential surroundings for children and elders\nCleaner protection zones around water sources\nCommunity-led environmental care and sustainability',
      partnershipOpportunities:
        'Open to public-health NGOs, environmental organisations, and community educators.',
      imageUrl: WELL_IMG,
      isConceptualImage: true,
      isFeaturedHighlight: false,
      sortOrder: 5,
      updatedAt: '2026-12-29',
    },
    {
      id: 6,
      slug: 'agricultural-development-and-livelihoods',
      title: 'Agricultural Development and Livelihood Support',
      category: 'Agriculture',
      status: 'PROPOSED PROJECT',
      summary:
        'A proposed programme focused on improved farming techniques, practical agricultural equipment, training, and future water access for sustainable livelihoods.',
      objectives:
        'Help strengthen food security and household income opportunities through appropriate training, tools, and water-smart farming support.',
      currentChallenges:
        'Rural farming households face seasonal rainfall variability and limited access to modern agricultural tools and irrigation infrastructure.',
      proposedInfrastructure:
        'Practical training in sustainable soil and crop management\nAccess to durable shared agricultural tools and equipment\nPlanning for small-scale garden water access linked to long-term water supply\nSupport for youth and women-led livelihood initiatives',
      expectedBenefits:
        'Improved seasonal agricultural resilience\nExpanded local livelihood opportunities\nStronger community food security',
      partnershipOpportunities:
        'Welcoming dialogue with agricultural NGOs, rural livelihood foundations, and technical training partners.',
      imageUrl: AGRI_IMG,
      isConceptualImage: true,
      isFeaturedHighlight: false,
      sortOrder: 6,
      updatedAt: '2026-12-29',
    },
  ],

  mediaItems: [
    {
      id: 1,
      title: 'Sédhiou Regional Landscape (Conceptual Illustration)',
      caption:
        'Conceptual illustration evoking rural surroundings in southern Senegal. To be supplemented with authentic photographs of Madina France.',
      locationDescription: 'Visual placeholder pending authentic village photography',
      categorySlug: 'village-landscapes',
      mediaType: 'photo',
      mediaUrl: HERO_IMG,
      isConceptual: true,
      isFeaturedHero: true,
      capturedDate: '',
      sortOrder: 1,
      createdAt: '2026-12-29',
    },
    {
      id: 2,
      title: 'Proposed Solar-Powered Borehole Station (Conceptual Illustration)',
      caption:
        'Conceptual architectural rendering illustrating the proposed Madina France Clean Water Initiative: borehole, solar array, elevated tank, and standpipe taps. This facility does not currently exist.',
      locationDescription: 'Proposed Development Project — Conceptual Design Only',
      categorySlug: 'development-projects',
      mediaType: 'photo',
      mediaUrl: CLEAN_WATER_IMG,
      isConceptual: true,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 2,
      createdAt: '2026-12-29',
    },
    {
      id: 3,
      title: 'Traditional Hand-Dug Well Context (Conceptual Illustration)',
      caption:
        'Dignified conceptual illustration representing traditional manual water extraction with rope and container, illustrating the current water access challenge described by the community.',
      locationDescription: 'Conceptual illustration — awaiting authentic village photographs',
      categorySlug: 'water-and-infrastructure',
      mediaType: 'photo',
      mediaUrl: WELL_IMG,
      isConceptual: true,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 3,
      createdAt: '2026-12-29',
    },
    {
      id: 4,
      title: 'Primary Education Environment (Conceptual Illustration)',
      caption:
        'Conceptual illustration highlighting the importance of primary education in Madina France. Authentic photographs of the primary school will be added when available.',
      locationDescription: 'Conceptual illustration — awaiting authentic school photographs',
      categorySlug: 'education',
      mediaType: 'photo',
      mediaUrl: SCHOOL_IMG,
      isConceptual: true,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 4,
      createdAt: '2026-12-29',
    },
    {
      id: 5,
      title: 'Sustainable Agriculture Vision (Conceptual Illustration)',
      caption:
        'Conceptual illustration representing future livelihood and market-garden aspirations linked to improved water access and agricultural training.',
      locationDescription: 'Conceptual illustration — proposed agricultural support',
      categorySlug: 'agriculture',
      mediaType: 'photo',
      mediaUrl: AGRI_IMG,
      isConceptual: true,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 5,
      createdAt: '2026-12-29',
    },
    {
      id: 6,
      title: 'Madina France Heritage Crest Graphic',
      caption:
        'Official website graphic motif inspired by southern Senegal horizons, created in deep forest green and warm gold for social sharing and heritage headers.',
      locationDescription: 'Official Website Visual Identity',
      categorySlug: 'village-life',
      mediaType: 'photo',
      mediaUrl: HERITAGE_IMG,
      isConceptual: true,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 6,
      createdAt: '2026-12-29',
    },
  ],

  announcements: [],

  landmarks: [
    {
      id: 1,
      name: 'MADINA FRANCE',
      category: 'Primary Village Location',
      description:
        'Official village location referenced directly from the supplied Google Maps link in the Sédhiou Region, Senegal.',
      latitude: '13.3225888',
      longitude: '-15.755231',
      isVerified: true,
      sortOrder: 1,
    },
  ],
};
