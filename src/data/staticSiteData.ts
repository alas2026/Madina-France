import type { SiteBootstrapData } from '../types/cms';
import { GOOGLE_MAPS_SHORT_URL } from '../utils/siteLogic';
import cleanWaterConceptImg from '../assets/images/clean_water_borehole_concept_1798649261667.jpg';

// Authentic community photographs of MADINA FRANCE (Sédhiou Region, Senegal)
export const HERO_IMG = '/assets/aistudio/1001415160_1bbeca1e.jpg';
export const STREET_GOLD_IMG = '/assets/aistudio/1001415179_39d6ec0e.jpg';
export const GATHERING_WIDE_IMG = '/assets/aistudio/1001415140_0538e2d7.jpg';
export const GATHERING_WALL_IMG = '/assets/aistudio/1001415141_a42b58b7.jpg';
export const ROOFS_OVERVIEW_IMG = '/assets/aistudio/1001415142_e66df0d1.jpg';
export const RED_ROOF_LANE_IMG = '/assets/aistudio/1001415143_6e008e8f.jpg';
export const BALCONY_BOYS_IMG = '/assets/aistudio/1001415144_305776d8.jpg';
export const VILLAGE_ROAD_IMG = '/assets/aistudio/1001415145_84f975b4.jpg';
export const COURTYARD_SHADE_IMG = '/assets/aistudio/1001415146_37143612.jpg';
export const RED_ROOF_YARD_IMG = '/assets/aistudio/1001415148_660624c1.jpg';
export const RED_ROOF_WALK_IMG = '/assets/aistudio/1001415149_2d883050.jpg';
export const FIELD_TREES_IMG = '/assets/aistudio/1001415150_43a625e5.jpg';
export const FIELD_HORIZON_IMG = '/assets/aistudio/1001415151_18c734c8.jpg';
export const CHILD_FIELD_IMG = '/assets/aistudio/1001415152_0aa85e2f.jpg';
export const FARMER_ROWS_IMG = '/assets/aistudio/1001415153_c740a581.jpg';
export const COMPOUND_SEATING_IMG = '/assets/aistudio/1001415154_b107e136.jpg';
export const GREEN_CROPS_TREES_IMG = '/assets/aistudio/1001415156_35326ef1.jpg';
export const TALL_CROPS_CLOSE_IMG = '/assets/aistudio/1001415157_af9bb5fb.jpg';
export const CROP_FIELD_HOUSE_IMG = '/assets/aistudio/1001415158_177ceaa3.jpg';
export const CROP_FIELD_WIDE_IMG = '/assets/aistudio/1001415159_af13f4ac.jpg';
export const LANE_SEATING_IMG = '/assets/aistudio/1001415176_6a100d96.jpg';
export const BLOCK_WALL_PATH_IMG = '/assets/aistudio/1001415178_23bd5d56.jpg';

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
    updatedAt: '2026-12-30',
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
      description: 'Village residential context, drainage, roads, and infrastructure needs.',
      sortOrder: 5,
    },
    {
      id: 6,
      slug: 'agriculture',
      name: 'Agriculture',
      description: 'Agricultural surroundings and sustainable farming in Madina France.',
      sortOrder: 6,
    },
    {
      id: 7,
      slug: 'community-events',
      name: 'Community Events',
      description: 'Community gatherings and shared village moments.',
      sortOrder: 7,
    },
    {
      id: 8,
      slug: 'development-projects',
      name: 'Development Projects',
      description: 'Village context connected to future planning for proposed projects.',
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
      updatedAt: '2026-12-30',
    },
    {
      id: 2,
      sectionKey: 'about_intro',
      page: 'about',
      title: 'Introduction to Madina France',
      subtitle: 'Community Profile',
      body: 'Madina France is a rural village situated in the Sédhiou Region of southern Senegal. This profile exists to share accurate, verified information about the village and its community aspirations with the wider world. Population figures and administrative details will be published here once formally confirmed by the community.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 3,
      sectionKey: 'about_history',
      page: 'about',
      title: 'Village Background and History',
      subtitle: 'Awaiting Verified Community Records',
      body: 'Verified historical accounts, founding dates, family lineage notes, and oral heritage records for Madina France have not yet been published on this page. Confirmed records gathered with village elders will be added in future website updates.',
      isVerified: false,
      updatedAt: '2026-12-30',
    },
    {
      id: 4,
      sectionKey: 'about_geography',
      page: 'about',
      title: 'Geographic Location',
      subtitle: 'Sédhiou Region, Southern Senegal',
      body: 'Madina France is located in the Sédhiou Region of Senegal, referenced publicly through our verified Google Maps pin. Exact distance notes, neighbouring localities, and seasonal road access details can be expanded as verified information becomes available.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 5,
      sectionKey: 'about_identity',
      page: 'about',
      title: 'Community Identity',
      subtitle: 'Shared Values and Belonging',
      body: 'This section celebrates the people and collective spirit of Madina France. Specific cultural groups, languages spoken, and community leadership roles are intentionally left open for verified contribution so that every detail published accurately reflects the village.',
      isVerified: false,
      updatedAt: '2026-12-30',
    },
    {
      id: 6,
      sectionKey: 'about_environment',
      page: 'about',
      title: 'Local Environment',
      subtitle: 'Land, Trees and Seasonal Rhythm',
      body: 'Situated in the Casamance / Sédhiou area of southern Senegal, the local environment shapes daily life, water availability, and seasonal farming. Verified descriptions of local vegetation, soil conditions, and environmental challenges can be added as confirmed details are collected.',
      isVerified: false,
      updatedAt: '2026-12-30',
    },
    {
      id: 7,
      sectionKey: 'about_traditions',
      page: 'about',
      title: 'Traditional Community Life',
      subtitle: 'Heritage and Mutual Support',
      body: 'Verified stories about gatherings, customs, hospitality, and community traditions in Madina France will be preserved here. Accounts approved by families and elders will ensure respectful and accurate representation.',
      isVerified: false,
      updatedAt: '2026-12-30',
    },
    {
      id: 8,
      sectionKey: 'about_vision',
      page: 'about',
      title: 'Vision for the Future',
      subtitle: 'Honest Priorities, Sustainable Growth',
      body: 'Our vision is practical and community-led: secure safe, reliable drinking water through modern borehole infrastructure, strengthen primary education, improve village pathways and sanitation, expand access to basic healthcare information, and support sustainable local livelihoods.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 9,
      sectionKey: 'education_overview',
      page: 'education',
      title: 'Primary Education in Madina France',
      subtitle: 'Existing Community Facility',
      body: 'Madina France has a primary school serving children in the community. Formal school naming, enrolment figures, classroom counts, and academic performance indicators are intentionally omitted until verified and confirmed by the community.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 10,
      sectionKey: 'water_situation',
      page: 'development',
      title: 'Water Access and Sanitation',
      subtitle: 'Current Community Reality',
      body: 'Madina France does not currently have properly developed borehole infrastructure. Residents rely on traditional hand-dug wells, where water is drawn manually using ropes and containers. Improving access to safe, clean, and reliable drinking water—together with dignified sanitation infrastructure—is the foremost development priority for the community.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 11,
      sectionKey: 'infrastructure_situation',
      page: 'development',
      title: 'Community Infrastructure',
      subtitle: 'Future Development Priority',
      body: 'Village infrastructure remains an area of ongoing need and future planning. Priority areas include village roads and pathways, seasonal drainage systems, safe public facilities, shared community gathering spaces, and improved sanitation.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 12,
      sectionKey: 'healthcare_situation',
      page: 'development',
      title: 'Healthcare Access',
      subtitle: 'Health Awareness and Nearby Services',
      body: 'Access to basic healthcare, essential medical supplies, community health education, and dependable transport to nearby healthcare services are vital priorities. This website does not state that Madina France has a health centre; verified updates about nearby facilities can be added once confirmed.',
      isVerified: true,
      updatedAt: '2026-12-30',
    },
    {
      id: 13,
      sectionKey: 'agriculture_situation',
      page: 'development',
      title: 'Agriculture and Livelihoods',
      subtitle: 'Sustainable Development Opportunity',
      body: 'Agriculture and local livelihoods represent important areas for long-term resilience. Potential areas of support include improved farming methods, tools and agricultural equipment, practical training, and more reliable water access for cultivation. Specific existing crops and cooperatives will be documented once verified.',
      isVerified: true,
      updatedAt: '2026-12-30',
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
      imageUrl: cleanWaterConceptImg,
      isConceptualImage: true,
      isFeaturedHighlight: true,
      sortOrder: 1,
      updatedAt: '2026-12-30',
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
      imageUrl: ROOFS_OVERVIEW_IMG,
      isConceptualImage: false,
      isFeaturedHighlight: false,
      sortOrder: 2,
      updatedAt: '2026-12-30',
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
      imageUrl: RED_ROOF_LANE_IMG,
      isConceptualImage: false,
      isFeaturedHighlight: false,
      sortOrder: 3,
      updatedAt: '2026-12-30',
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
      imageUrl: VILLAGE_ROAD_IMG,
      isConceptualImage: false,
      isFeaturedHighlight: false,
      sortOrder: 4,
      updatedAt: '2026-12-30',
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
      imageUrl: COURTYARD_SHADE_IMG,
      isConceptualImage: false,
      isFeaturedHighlight: false,
      sortOrder: 5,
      updatedAt: '2026-12-30',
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
      imageUrl: FARMER_ROWS_IMG,
      isConceptualImage: false,
      isFeaturedHighlight: false,
      sortOrder: 6,
      updatedAt: '2026-12-30',
    },
  ],

  mediaItems: [
    {
      id: 1,
      title: 'Panorama of Madina France',
      caption:
        'Wide view looking across green farmland toward the village buildings, trees, and white twin towers rising on the horizon of Madina France.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'village-landscapes',
      mediaType: 'photo',
      mediaUrl: HERO_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 1,
      createdAt: '2026-12-30',
    },
    {
      id: 2,
      title: 'Morning Light Along the Village Street',
      caption:
        'A resident walks under a tall shade tree beside painted compound walls along a quiet sandy street in Madina France.',
      locationDescription: 'Residential street, MADINA FRANCE',
      categorySlug: 'village-life',
      mediaType: 'photo',
      mediaUrl: STREET_GOLD_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 2,
      createdAt: '2026-12-30',
    },
    {
      id: 3,
      title: 'Community Gathering Under the Mango Tree',
      caption:
        'Residents of all ages gathered together outdoors along the village wall beneath the shade of a large mango tree.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'community-events',
      mediaType: 'photo',
      mediaUrl: GATHERING_WIDE_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 3,
      createdAt: '2026-12-30',
    },
    {
      id: 4,
      title: 'Neighbours Together at a Village Gathering',
      caption:
        'Men, youth, and children assembled outside the painted compound wall during a community gathering in Madina France.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'community-events',
      mediaType: 'photo',
      mediaUrl: GATHERING_WALL_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 4,
      createdAt: '2026-12-30',
    },
    {
      id: 5,
      title: 'Residential Roofs and Rain-Dampened Lane',
      caption:
        'Elevated view across corrugated-iron roofs, concrete walls, and tall green trees bordering a sandy lane after rainfall.',
      locationDescription: 'Residential area, MADINA FRANCE',
      categorySlug: 'water-and-infrastructure',
      mediaType: 'photo',
      mediaUrl: ROOFS_OVERVIEW_IMG,
      isConceptual: false,
      isFeaturedHero: true,
      capturedDate: '',
      sortOrder: 5,
      createdAt: '2026-12-30',
    },
    {
      id: 6,
      title: 'Village Buildings and Compound Street',
      caption:
        'Red-roofed white building and painted compound walls lining a wide earthen lane shaded by mature trees.',
      locationDescription: 'Village lane, MADINA FRANCE',
      categorySlug: 'community-facilities',
      mediaType: 'photo',
      mediaUrl: RED_ROOF_LANE_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 6,
      createdAt: '2026-12-30',
    },
    {
      id: 7,
      title: 'Overlooking the Village Lane',
      caption:
        'View from an upper balcony showing young residents watching down the quiet red-earth lane and neighbouring rooftops.',
      locationDescription: 'Residential quarter, MADINA FRANCE',
      categorySlug: 'village-life',
      mediaType: 'photo',
      mediaUrl: BALCONY_BOYS_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 7,
      createdAt: '2026-12-30',
    },
    {
      id: 8,
      title: 'Central Earth Road Through the Village',
      caption:
        'Elevated perspective looking straight down an unpaved village road lined with homes, tin roofs, and lush trees after rain.',
      locationDescription: 'Village pathway, MADINA FRANCE',
      categorySlug: 'water-and-infrastructure',
      mediaType: 'photo',
      mediaUrl: VILLAGE_ROAD_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 8,
      createdAt: '2026-12-30',
    },
    {
      id: 9,
      title: 'Courtyard Compounds and Shade Structures',
      caption:
        'Clustered residential roofs and a sheltered courtyard platform framed by dense green trees in Madina France.',
      locationDescription: 'Residential compounds, MADINA FRANCE',
      categorySlug: 'community-facilities',
      mediaType: 'photo',
      mediaUrl: COURTYARD_SHADE_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 9,
      createdAt: '2026-12-30',
    },
    {
      id: 10,
      title: 'Red-Roofed Building and Courtyard',
      caption:
        'View of a white red-roofed building with shuttered windows and an active courtyard framed by green trees.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'community-facilities',
      mediaType: 'photo',
      mediaUrl: RED_ROOF_YARD_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 10,
      createdAt: '2026-12-30',
    },
    {
      id: 11,
      title: 'Everyday Life Beside the Courtyard',
      caption:
        'A resident walking past the doorway of the red-roofed compound building beneath an overcast rainy-season sky.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'village-life',
      mediaType: 'photo',
      mediaUrl: RED_ROOF_WALK_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 11,
      createdAt: '2026-12-30',
    },
    {
      id: 12,
      title: 'Afternoon Conversation in the Compound',
      caption:
        'Community members seated together on chairs and a concrete ledge outside a block-built home in Madina France.',
      locationDescription: 'Residential quarter, MADINA FRANCE',
      categorySlug: 'village-life',
      mediaType: 'photo',
      mediaUrl: COMPOUND_SEATING_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 12,
      createdAt: '2026-12-30',
    },
    {
      id: 13,
      title: 'Evening Rest Along the Sandy Lane',
      caption:
        'Residents relaxing in the shade along a sandy village street as late-afternoon sunlight illuminates the buildings ahead.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'village-life',
      mediaType: 'photo',
      mediaUrl: LANE_SEATING_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 13,
      createdAt: '2026-12-30',
    },
    {
      id: 14,
      title: 'Shaded Pathway Leading Outward',
      caption:
        'Concrete block wall and wooden fencing bordering a sunlit sandy lane under a mature tree leading toward open fields.',
      locationDescription: 'Village edge, MADINA FRANCE',
      categorySlug: 'village-landscapes',
      mediaType: 'photo',
      mediaUrl: BLOCK_WALL_PATH_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 14,
      createdAt: '2026-12-30',
    },
    {
      id: 15,
      title: 'Tending Cultivated Crop Rows',
      caption:
        'A farmer working by hand along straight rows of growing crops across the fertile agricultural fields surrounding Madina France.',
      locationDescription: 'Agricultural land, MADINA FRANCE',
      categorySlug: 'agriculture',
      mediaType: 'photo',
      mediaUrl: FARMER_ROWS_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 15,
      createdAt: '2026-12-30',
    },
    {
      id: 16,
      title: 'Young Child in the Planting Rows',
      caption:
        'Rows of newly sprouted crops stretching across sandy soil during the planting season around the village.',
      locationDescription: 'Farmland surrounding MADINA FRANCE',
      categorySlug: 'agriculture',
      mediaType: 'photo',
      mediaUrl: CHILD_FIELD_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 16,
      createdAt: '2026-12-30',
    },
    {
      id: 17,
      title: 'Open Fields and Mature Trees',
      caption:
        'Expansive farmland dotted with spreading shade trees bordering Madina France during the early growing season.',
      locationDescription: 'Surrounding fields, MADINA FRANCE',
      categorySlug: 'village-landscapes',
      mediaType: 'photo',
      mediaUrl: FIELD_TREES_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 17,
      createdAt: '2026-12-30',
    },
    {
      id: 18,
      title: 'Horizon Across the Farmland',
      caption:
        'Wide open view across freshly planted fields toward the tree line surrounding the village.',
      locationDescription: 'Surrounding countryside, MADINA FRANCE',
      categorySlug: 'village-landscapes',
      mediaType: 'photo',
      mediaUrl: FIELD_HORIZON_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 18,
      createdAt: '2026-12-30',
    },
    {
      id: 19,
      title: 'Green Grain Field Near the Village',
      caption:
        'Tall green cereal crops growing lushly in front of rounded canopy trees and neighbouring buildings.',
      locationDescription: 'Agricultural edge, MADINA FRANCE',
      categorySlug: 'agriculture',
      mediaType: 'photo',
      mediaUrl: CROP_FIELD_WIDE_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 19,
      createdAt: '2026-12-30',
    },
    {
      id: 20,
      title: 'Rainy-Season Crops and Trees',
      caption:
        'Dense healthy stalks across the farmland surrounding Madina France under soft rainy-season clouds.',
      locationDescription: 'Agricultural land, MADINA FRANCE',
      categorySlug: 'agriculture',
      mediaType: 'photo',
      mediaUrl: GREEN_CROPS_TREES_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 20,
      createdAt: '2026-12-30',
    },
    {
      id: 21,
      title: 'Healthy Green Crop Growth',
      caption:
        'Close view of thriving green crop stalks growing closely across the village fields.',
      locationDescription: 'Farmland, MADINA FRANCE',
      categorySlug: 'agriculture',
      mediaType: 'photo',
      mediaUrl: TALL_CROPS_CLOSE_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 21,
      createdAt: '2026-12-30',
    },
    {
      id: 22,
      title: 'Village Edge Beyond the Crops',
      caption:
        'View over tall green crop rows looking back toward village homes and broad green canopy trees.',
      locationDescription: 'MADINA FRANCE, Sédhiou Region, Senegal',
      categorySlug: 'development-projects',
      mediaType: 'photo',
      mediaUrl: CROP_FIELD_HOUSE_IMG,
      isConceptual: false,
      isFeaturedHero: false,
      capturedDate: '',
      sortOrder: 22,
      createdAt: '2026-12-30',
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
