import type { PageId } from '../types/cms';
import type { Lang } from './LanguageContext';

export const PAGE_TITLES_BY_LANG: Record<Lang, Record<PageId, string>> = {
  en: {
    home: 'MADINA FRANCE – Official Community Website, Sédhiou, Senegal',
    about: 'About Madina France – Heritage, Identity & Vision | Sédhiou, Senegal',
    explore: 'Explore Our Village – Surroundings & Google Maps | MADINA FRANCE',
    gallery: 'Photo & Video Gallery | MADINA FRANCE, Senegal',
    education: 'Education – Primary School & Priorities | MADINA FRANCE',
    development: 'Community Development & Clean Water Initiative | MADINA FRANCE',
    contact: 'Contact Us | MADINA FRANCE, Sédhiou Region',
  },
  fr: {
    home: 'MADINA FRANCE – Site officiel communautaire, Sédhiou, Sénégal',
    about: 'À propos de Madina France – Patrimoine, identité et vision | Sédhiou, Sénégal',
    explore: 'Explorer notre village – Environs et Google Maps | MADINA FRANCE',
    gallery: 'Galerie photo et vidéo | MADINA FRANCE, Sénégal',
    education: 'Éducation – École primaire et priorités | MADINA FRANCE',
    development: 'Développement communautaire et initiative eau potable | MADINA FRANCE',
    contact: 'Contact | MADINA FRANCE, Région de Sédhiou',
  },
};

export const NAV_LINKS_BY_LANG: Record<
  Lang,
  Array<{ id: PageId; label: string; fullLabel: string }>
> = {
  en: [
    { id: 'home', label: 'Home', fullLabel: 'Home' },
    { id: 'about', label: 'About', fullLabel: 'About Madina France' },
    { id: 'explore', label: 'Village', fullLabel: 'Explore Our Village' },
    { id: 'gallery', label: 'Gallery', fullLabel: 'Gallery' },
    { id: 'education', label: 'Education', fullLabel: 'Education' },
    { id: 'development', label: 'Development', fullLabel: 'Community Development' },
    { id: 'contact', label: 'Contact', fullLabel: 'Contact Us' },
  ],
  fr: [
    { id: 'home', label: 'Accueil', fullLabel: 'Accueil' },
    { id: 'about', label: 'À propos', fullLabel: 'À propos de Madina France' },
    { id: 'explore', label: 'Village', fullLabel: 'Explorer notre village' },
    { id: 'gallery', label: 'Galerie', fullLabel: 'Galerie' },
    { id: 'education', label: 'Éducation', fullLabel: 'Éducation' },
    { id: 'development', label: 'Développement', fullLabel: 'Développement communautaire' },
    { id: 'contact', label: 'Contact', fullLabel: 'Contact' },
  ],
};

export const PREVIEW_META_BY_LANG: Record<
  Lang,
  Record<PageId, { eyebrow: string; title: string; summary: string; cta: string }>
> = {
  en: {
    home: {
      eyebrow: 'Official Portal',
      title: 'Home',
      summary:
        'Welcome to Madina France in the Sédhiou Region of Senegal — village overview, four core pillars, clean water spotlight, and Google Maps.',
      cta: 'Go to Homepage',
    },
    about: {
      eyebrow: 'Village Profile',
      title: 'About Madina France',
      summary:
        'Verified community introduction, geographic setting, local environment, and vision for the future. Unconfirmed records remain clearly marked.',
      cta: 'Open About Page',
    },
    explore: {
      eyebrow: 'Interactive Exploration',
      title: 'Explore Our Village',
      summary:
        'Authentic photographs of homes, lanes, surroundings, and farmland alongside our verified Google Maps reference.',
      cta: 'Explore the Village',
    },
    gallery: {
      eyebrow: 'Authentic Archive',
      title: 'Photo Gallery',
      summary:
        'Browse village life, landscapes, community gatherings, facilities, and agricultural scenes across curated categories.',
      cta: 'Open Full Gallery',
    },
    education: {
      eyebrow: 'Primary School',
      title: 'Education',
      summary:
        'Information about the primary school serving Madina France and practical areas where future educational support can help learners.',
      cta: 'View Education Page',
    },
    development: {
      eyebrow: 'Honest Assessment',
      title: 'Community Development',
      summary:
        'No development projects are currently active. Review real community challenges alongside six proposed future initiatives.',
      cta: 'View Development Page',
    },
    contact: {
      eyebrow: 'Location & Outreach',
      title: 'Contact Us',
      summary:
        'Verified location links in the Sédhiou Region of Senegal and a message preparer to reach out about heritage or future partnerships.',
      cta: 'Open Contact Page',
    },
  },
  fr: {
    home: {
      eyebrow: 'Portail officiel',
      title: 'Accueil',
      summary:
        'Bienvenue à Madina France dans la région de Sédhiou au Sénégal — présentation du village, quatre piliers, initiative eau potable et Google Maps.',
      cta: "Aller à l'accueil",
    },
    about: {
      eyebrow: 'Profil du village',
      title: 'À propos de Madina France',
      summary:
        "Présentation vérifiée de la communauté, cadre géographique, environnement local et vision pour l'avenir. Les informations non confirmées sont clairement indiquées.",
      cta: 'Ouvrir la page À propos',
    },
    explore: {
      eyebrow: 'Exploration interactive',
      title: 'Explorer notre village',
      summary:
        'Photographies authentiques des maisons, ruelles, environs et terres agricoles accompagnées de notre référence Google Maps vérifiée.',
      cta: 'Explorer le village',
    },
    gallery: {
      eyebrow: 'Archives authentiques',
      title: 'Galerie photo',
      summary:
        'Découvrez la vie du village, les paysages, les rassemblements communautaires, les infrastructures et les scènes agricoles par catégorie.',
      cta: 'Ouvrir la galerie',
    },
    education: {
      eyebrow: 'École primaire',
      title: 'Éducation',
      summary:
        "Informations sur l'école primaire de Madina France et priorités pratiques pour soutenir les élèves et les enseignants.",
      cta: 'Voir la page Éducation',
    },
    development: {
      eyebrow: 'Évaluation transparente',
      title: 'Développement communautaire',
      summary:
        'Aucun projet de développement n’est actuellement actif. Consultez les réalités du village ainsi que six initiatives proposées.',
      cta: 'Voir la page Développement',
    },
    contact: {
      eyebrow: 'Localisation et contact',
      title: 'Contact',
      summary:
        'Liens de localisation vérifiés dans la région de Sédhiou au Sénégal et outil de préparation de message pour les demandes et partenariats.',
      cta: 'Ouvrir la page Contact',
    },
  },
};

export const UI_COPY = {
  en: {
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    authenticHeroNote: 'Authentic photograph of Madina France.',
    conceptualHeroNote:
      'Visual note: Regional landscape illustration shown pending official photographs of Madina France.',
    heroAlt:
      'Elevated view of village homes, tall green trees, and a rain-dampened sandy lane in Madina France, Sédhiou Region, Senegal',
    exploreOurVillage: 'Explore Our Village',
    discoverOurCommunity: 'Discover Our Community',
    viewOnGoogleMaps: 'View on Google Maps',
    officialCommunityPortal: 'Official Community Portal',
    regionLabel: 'Region',
    regionValue: 'Sédhiou, Senegal',
    currentProjectsLabel: 'Current Projects',
    currentProjectsValue: 'None currently active',
    exploreWebsite: 'Explore the Website',
    fourPillars: 'Four Pillars of Our Community',
    fourPillarsSub:
      'Authentic village photographs paired with verified community facts and proposed future priorities.',
    pillars: {
      communityTitle: 'Our Community',
      communityLabel: 'Community gathering photo',
      communityDesc:
        'Learn about Madina France, its geographic setting in Sédhiou, community identity, and shared vision for sustainable progress.',
      communityCta: 'About Madina France',
      galleryTitle: 'Village Gallery',
      galleryLabel: 'Authentic village photo',
      galleryDesc: (count: number) =>
        `Browse ${count} authentic photographs of village life, homes, pathways, farmland, and gatherings.`,
      galleryCta: 'Open Gallery',
      eduTitle: 'Education',
      eduLabel: 'Village surroundings photo',
      eduDesc:
        'Supporting the primary school serving Madina France through classroom improvements, furniture, books, and learning materials.',
      eduCta: 'Explore Education',
      devTitle: 'Community Development',
      devLabel: 'Proposed priorities context',
      devDesc:
        'Honest overview of current water, infrastructure, healthcare, and livelihood challenges alongside six proposed initiatives.',
      devCta: 'View Priorities',
    },
    priorityFocus: 'Priority Focus',
    cleanWaterTitle: 'Madina France Clean Water Initiative',
    cleanWaterDesc:
      'A proposed community water development initiative aimed at improving access to safe and reliable drinking water through a properly constructed borehole, solar-powered pumping system, elevated storage tank and community distribution points.',
    cleanWaterReality:
      'Current reality: Madina France does not currently have borehole infrastructure. Residents rely on traditional wells with ropes and containers.',
    readWaterDetails: 'Read Water Initiative Details',
    conceptualBadgeHome: 'Conceptual Illustration — Proposed Project (Not Yet Built)',
    proposedAreaBadge: 'Madina France — Proposed Project Area',
    conceptualBadgeDev:
      'Conceptual Illustration — Proposed borehole infrastructure is not yet built',
    findUs: 'Find Us',
    mapsHeading: 'Madina France on Google Maps',
    officialLocationRef: 'Official Location Reference',
    mapsIntroPrefix:
      'This interactive map displays the exact village location supplied by the community on Google Maps. The public place name remains strictly',
    verifiedLandmarks: 'Verified Landmarks',
    verified: 'Verified',
    pending: 'Pending',
    additionalLandmarksNote:
      'Additional village landmarks (such as the primary school or community gathering spaces) can be added once their exact locations are verified.',
    getDirections: 'Get Directions',
    openInGoogleMaps: 'Open in Google Maps',
    visitorSatelliteMap: 'Visitor Satellite Map',
    visitorSatelliteView: 'Visitor Satellite View',
    footerExplore: 'Explore',
    footerLocationContact: 'Location & Contact',
    footerReachPrefix: 'Reach the community team through our',
    footerContactLink: 'Contact page',
    footerRights: 'All rights reserved.',
    preview: {
      identity: '01 · Identity',
      archive: '02 · Archive',
      proposedProject: '03 · Proposed Project',
      googleMaps: 'Google Maps',
      communitySub: 'Geographic setting, heritage placeholders, and vision.',
      waterSub: 'Solar borehole proposal; no active projects currently.',
      authenticPhotosCount: (n: number) => `${n} Authentic Photos`,
      currentSituation: 'Current Community Situation',
      proposedProjectsHeader: (n: number) =>
        `Proposed Projects (${n}) · None Currently Active`,
      eduClassrooms: 'Classrooms',
      eduClassroomsSub: 'Upkeep & weatherproofing',
      eduFurniture: 'Furniture',
      eduFurnitureSub: 'Durable desks & benches',
      eduMaterials: 'Materials',
      eduMaterialsSub: 'Books & learning supplies',
      villageLocation: 'Village Location',
      communityEnquiries: 'Community Enquiries',
      prepareEnquiryTitle: 'Prepare an Enquiry Message',
      prepareEnquiryDesc:
        'Because this is a static community website, the Contact page includes a validated message preparer so you can compose and copy enquiries about verified information, heritage records, education, or development partnerships.',
      openEnquiryForm: 'Open Enquiry Form',
    },
    about: {
      eyebrow: 'About Madina France',
      desc: 'This profile presents verified facts about Madina France alongside clearly marked sections where community history, population figures, leadership, and cultural details await formal confirmation.',
      photoCaption:
        'Authentic photograph of a village street in Madina France, Sédhiou Region.',
      sections: 'Sections',
      verifiedStatement: 'Verified Statement',
      awaitingRecords: 'Awaiting Verified Community Records',
      integrityTitle: 'Commitment to Verified Information',
      integrityBody:
        'We intentionally do not invent population counts, founding legends, village leaders, completed projects, or unverified traditions. Every section above will be updated as confirmed records are gathered by the community.',
      shareVerified: 'Share Verified Info',
    },
    explore: {
      eyebrow: 'Explore Our Village',
      heading: 'Surroundings, Locations & Map',
      desc: 'Browse village scenes, residential areas, traditional wells, the primary school, and surrounding land. Authentic community photographs are prioritised first.',
      archiveAreasLabel: 'Village Visual Archive Areas',
      archiveAreas: [
        'Village surroundings',
        'Residential areas & houses',
        'Roads and pathways',
        'Important landmarks',
        'Primary school',
        'Traditional wells',
        'Agricultural surroundings',
        'Community gathering spaces',
      ],
      allLocations: 'All Locations',
      noPhotos: 'No photographs published in this category yet.',
      noPhotosDesc:
        'Authentic photographs of Madina France will be displayed here as they are added to the static archive.',
      authenticPhoto: 'Authentic Photo',
      conceptualIllustration: 'Conceptual Illustration',
      interactiveMap: 'Interactive Map',
      locateHeading: 'Locate MADINA FRANCE',
    },
    gallery: {
      eyebrow: 'Photo & Video Archive',
      heading: 'Madina France Gallery',
      desc: 'Explore authentic photographs of community gatherings, residential streets, buildings, farmland, and landscapes in Madina France.',
      allCategories: 'All Categories',
      allMedia: 'All Media',
      photos: 'Photos',
      videos: 'Videos',
      playVideo: 'Play Video',
      uploadedVideo: 'Uploaded Video',
      noVideos: 'No videos have been published yet.',
      noItems: 'No items found in this category.',
      emptyDesc:
        'Authentic photographs and videos of Madina France will be added here as the community archive grows.',
      itemCounter: (i: number, total: number) => `Item ${i} of ${total}`,
      closeViewer: 'Close media viewer',
      prevItem: 'Previous item',
      nextItem: 'Next item',
    },
    education: {
      eyebrow: 'Existing Community Facility',
      statusNote:
        'Official status: Primary school exists in the village. Proposed improvement projects below have not yet started or received funding.',
      viewProposal: 'View School Improvement Proposal',
      supportEdu: 'Support Education',
      photoCaption:
        'Authentic photograph of village buildings and surroundings in Madina France.',
      prioritiesEyebrow: 'Future Improvement Priorities',
      prioritiesHeading: 'Strengthening Learning Opportunities',
      prioritiesDesc:
        'The following areas represent practical ways community partners, charities, and supporters can contribute once verified assessments are completed with school representatives.',
      priorityArea: 'Priority Area',
      priorities: [
        {
          index: '01',
          title: 'Classroom Improvements',
          description:
            'Targeted maintenance, roof and wall durability, natural ventilation, and weather-resilient learning spaces for pupils.',
        },
        {
          index: '02',
          title: 'School Furniture',
          description:
            'Sturdy student desks, benches, teacher tables, and secure classroom storage to support daily instruction.',
        },
        {
          index: '03',
          title: 'Books and Learning Materials',
          description:
            'Reading books, foundational textbooks, exercise notebooks, writing supplies, and classroom reference materials.',
        },
        {
          index: '04',
          title: 'Educational Resources',
          description:
            'Chalkboards, visual learning charts, mathematics aids, and practical classroom equipment.',
        },
        {
          index: '05',
          title: 'Support for Teachers and Pupils',
          description:
            'Encouragement and practical resources that help educators teach effectively and pupils remain engaged in school.',
        },
        {
          index: '06',
          title: 'Opportunities for Further Education',
          description:
            'Long-term community awareness and mentorship supporting pupils as they continue beyond primary education.',
        },
      ],
    },
    development: {
      eyebrow: 'Community Development',
      heading: 'Honest Needs & Proposed Future Priorities',
      desc: 'There are currently no ongoing or funded development projects in Madina France. This page clearly separates existing facilities, current community challenges, and proposed future initiatives awaiting partners and support.',
      noticeStrong: 'proposed projects',
      noticePrefix: 'All initiatives listed below are ',
      noticeSuffix:
        '. None have started construction, received confirmed funding, or been completed.',
      partA: 'Part A · Current Reality',
      currentSituationHeading: 'Current Community Situation',
      compoundPhotoCaption:
        'Authentic photograph of residential compounds in Madina France.',
      waterLabel: '01. Water Access and Sanitation',
      waterFutureNeedsLabel: 'Future Development Needs (Not Yet Built)',
      waterFutureNeeds: [
        'Properly constructed boreholes',
        'Solar-powered water pumping systems',
        'Elevated water storage tanks',
        'Community water distribution points',
        'Improved access to safe drinking water',
        'Better sanitation infrastructure',
      ],
      eduCardLabel: '02. Education · Existing Primary School',
      eduCardTitle: 'Primary Education',
      infraCardLabel: '03. Infrastructure · Future Priority',
      healthCardLabel: '04. Healthcare · Access Priority',
      agriCardLabel: '05. Livelihoods · Sustainable Opportunity',
      partB: 'Part B · Proposed Initiatives',
      prioritiesHeading: 'Our Development Priorities',
      prioritiesDesc:
        'Every initiative below is a proposal prepared for future dialogue, feasibility assessment, and partnership support. None are currently funded or underway.',
      objectives: 'Objectives',
      proposedScope: 'Proposed Scope',
      expectedBenefits: 'Expected Community Benefits',
      hideDetails: 'Hide Details',
      viewScope: 'View Proposal Scope',
      enquire: 'Enquire',
      partC: 'Part C · Flagship Proposal',
      projectObjectives: 'Project Objectives',
      currentChallenges: 'Current Challenges',
      proposedInfrastructure: 'Proposed Infrastructure',
      cleanWaterPartnersTitle: 'Partnership Opportunities for Clean Water',
      cleanWaterPartnersNote:
        'Note: The illustration above is conceptual. No borehole funds have been collected and no partner agreements are claimed.',
      waterFormHeading: 'Project Enquiry Draft',
      waterFormDesc:
        'Draft and validate an enquiry about technical planning, community needs verification, or supporting the proposed Clean Water Initiative.',
      waterFormSubmit: 'Prepare Water Project Enquiry',
      waterDefaultSubject: 'Madina France Clean Water Initiative Enquiry',
      partD: 'Part D · Work With Us',
      partnershipsHeading: 'Partnerships and Community Support',
      partnershipsDesc:
        'We warmly invite constructive enquiries from organisations and individuals interested in transparent, community-led development for Madina France:',
      partnerTypes: [
        'Non-Governmental Organisations (NGOs)',
        'Development Organisations & Agencies',
        'Charitable Foundations & Trusts',
        'Institutional & Individual Donors',
        'Diaspora & Community Partners',
        'Individuals Interested in Village Development',
      ],
      partnershipsHonesty:
        'In line with our commitment to honesty, no existing donors or external partnerships are listed until formally established and verified.',
      partnerFormHeading: 'Partnership Enquiry Draft',
      partnerFormDesc:
        'Draft an introduction for your organisation or area of interest to share with the community team.',
      partnerFormSubmit: 'Prepare Partnership Enquiry',
      partnerDefaultSubject: 'Partnership & Community Development Support',
      proposedProjectBadge: 'PROPOSED PROJECT',
    },
    contact: {
      eyebrow: 'Contact & Community Connection',
      heading: 'Connect With Madina France',
      desc: 'Whether you are a community member, diaspora family member, researcher, NGO, or potential development partner, we welcome your message.',
      officialDetails: 'Official Village Details',
      officialDetailsSub: 'Verified public location details for Madina France.',
      privatePhoneNote:
        'Direct telephone and WhatsApp contact numbers are kept private and are not published on this static website. Please use the message builder to prepare your enquiry.',
      formHeading: 'Prepare a Message',
      formDesc:
        'Draft and validate your message below, then copy it to share with the community team.',
      formSubmit: 'Prepare Message',
    },
    form: {
      staticNotice:
        'This is a static community website — messages are not stored online or sent to a server. Use this form to validate and prepare your message for copying',
      staticNoticeEmail: ' or sending via your email app.',
      draftReady: 'Message Draft Ready',
      draftDesc:
        'Your message is ready below. Copy it to share directly with the community',
      draftDescEmail: ' or open it in your email client.',
      draftDescRep: ' representative.',
      copied: 'Copied',
      copyMessage: 'Copy Message',
      openEmailApp: 'Open Email App',
      fullName: 'Full Name *',
      fullNamePlaceholder: 'Your full name',
      email: 'Email Address *',
      emailPlaceholder: 'you@example.org',
      org: 'Organisation / Foundation (Optional)',
      orgPlaceholder: 'NGO, foundation, association, or individual',
      subject: 'Subject *',
      subjectPlaceholder: 'How would you like to connect?',
      message: 'Message *',
      messagePlaceholder: 'Share your message, enquiry, or proposed area of support...',
      errors: {
        fullName: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        subject: 'Please provide a brief subject.',
        message: 'Please write a message of at least 10 characters.',
      },
      draftLabels: {
        subject: 'Subject',
        name: 'Name',
        email: 'Email',
        org: 'Organisation',
      },
    },
  },
  fr: {
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
    authenticHeroNote: 'Photographie authentique de Madina France.',
    conceptualHeroNote:
      'Note visuelle : illustration régionale affichée en attendant les photographies officielles de Madina France.',
    heroAlt:
      'Vue surélevée des maisons du village, des grands arbres verts et d’une ruelle sablonneuse humide après la pluie à Madina France, région de Sédhiou, Sénégal',
    exploreOurVillage: 'Explorer notre village',
    discoverOurCommunity: 'Découvrir notre communauté',
    viewOnGoogleMaps: 'Voir sur Google Maps',
    officialCommunityPortal: 'Portail communautaire officiel',
    regionLabel: 'Région',
    regionValue: 'Sédhiou, Sénégal',
    currentProjectsLabel: 'Projets en cours',
    currentProjectsValue: 'Aucun projet actif actuellement',
    exploreWebsite: 'Explorer le site',
    fourPillars: 'Quatre piliers de notre communauté',
    fourPillarsSub:
      'Photographies authentiques du village associées à des faits vérifiés et aux priorités futures proposées.',
    pillars: {
      communityTitle: 'Notre communauté',
      communityLabel: 'Photo de rassemblement',
      communityDesc:
        'Découvrez Madina France, sa situation géographique à Sédhiou, son identité communautaire et sa vision partagée de progrès durable.',
      communityCta: 'À propos de Madina France',
      galleryTitle: 'Galerie du village',
      galleryLabel: 'Photo authentique du village',
      galleryDesc: (count: number) =>
        `Parcourez ${count} photographies authentiques de la vie du village, des maisons, des chemins, des champs et des rassemblements.`,
      galleryCta: 'Ouvrir la galerie',
      eduTitle: 'Éducation',
      eduLabel: 'Photo des environs du village',
      eduDesc:
        'Soutenir l’école primaire de Madina France par l’amélioration des classes, le mobilier, les livres et le matériel scolaire.',
      eduCta: 'Explorer l’éducation',
      devTitle: 'Développement communautaire',
      devLabel: 'Contexte des priorités proposées',
      devDesc:
        'Présentation transparente des défis actuels (eau, infrastructures, santé, moyens de subsistance) et de six initiatives proposées.',
      devCta: 'Voir les priorités',
    },
    priorityFocus: 'Priorité principale',
    cleanWaterTitle: 'Initiative Eau Potable de Madina France',
    cleanWaterDesc:
      'Une initiative communautaire proposée pour améliorer l’accès à une eau potable sûre et fiable grâce à un forage correctement aménagé, un système de pompage solaire, un réservoir surélevé et des bornes-fontaines.',
    cleanWaterReality:
      'Réalité actuelle : Madina France ne dispose pas encore de forage. Les habitants dépendent de puits traditionnels avec cordes et seaux.',
    readWaterDetails: "Voir les détails de l'initiative",
    conceptualBadgeHome: 'Illustration conceptuelle — Projet proposé (non encore construit)',
    proposedAreaBadge: 'Madina France — Zone du projet proposé',
    conceptualBadgeDev:
      'Illustration conceptuelle — Le forage proposé n’est pas encore construit',
    findUs: 'Nous trouver',
    mapsHeading: 'Madina France sur Google Maps',
    officialLocationRef: 'Référence officielle de localisation',
    mapsIntroPrefix:
      'Cette carte interactive affiche la position exacte du village fournie par la communauté sur Google Maps. Le nom public du lieu reste strictement',
    verifiedLandmarks: 'Repères vérifiés',
    verified: 'Vérifié',
    pending: 'En attente',
    additionalLandmarksNote:
      'D’autres repères du village (comme l’école primaire ou les espaces communautaires) pourront être ajoutés une fois leurs emplacements vérifiés.',
    getDirections: 'Itinéraire',
    openInGoogleMaps: 'Ouvrir dans Google Maps',
    visitorSatelliteMap: 'Vue satellite visiteurs',
    visitorSatelliteView: 'Vue satellite visiteurs',
    footerExplore: 'Explorer',
    footerLocationContact: 'Localisation et contact',
    footerReachPrefix: 'Contactez l’équipe communautaire via notre',
    footerContactLink: 'page Contact',
    footerRights: 'Tous droits réservés.',
    preview: {
      identity: '01 · Identité',
      archive: '02 · Archives',
      proposedProject: '03 · Projet proposé',
      googleMaps: 'Google Maps',
      communitySub: 'Cadre géographique, patrimoine et vision.',
      waterSub: 'Proposition de forage solaire ; aucun projet actif.',
      authenticPhotosCount: (n: number) => `${n} photos authentiques`,
      currentSituation: 'Situation communautaire actuelle',
      proposedProjectsHeader: (n: number) =>
        `Projets proposés (${n}) · Aucun actif actuellement`,
      eduClassrooms: 'Classes',
      eduClassroomsSub: 'Entretien et étanchéité',
      eduFurniture: 'Mobilier',
      eduFurnitureSub: 'Tables-bancs durables',
      eduMaterials: 'Matériel',
      eduMaterialsSub: 'Livres et fournitures',
      villageLocation: 'Localisation du village',
      communityEnquiries: 'Demandes communautaires',
      prepareEnquiryTitle: 'Préparer un message',
      prepareEnquiryDesc:
        'Ce site étant statique, la page Contact propose un outil de rédaction validé pour composer et copier vos messages concernant les informations vérifiées, le patrimoine, l’éducation ou les partenariats.',
      openEnquiryForm: 'Ouvrir le formulaire',
    },
    about: {
      eyebrow: 'À propos de Madina France',
      desc: 'Ce profil présente les faits vérifiés concernant Madina France ainsi que des rubriques clairement identifiées où l’histoire, la population, les responsables et les traditions attendent une confirmation officielle.',
      photoCaption:
        'Photographie authentique d’une rue du village de Madina France, région de Sédhiou.',
      sections: 'Rubriques',
      verifiedStatement: 'Information vérifiée',
      awaitingRecords: 'En attente de documents vérifiés',
      integrityTitle: 'Engagement envers des informations vérifiées',
      integrityBody:
        'Nous n’inventons ni chiffres de population, ni légendes fondatrices, ni responsables, ni projets réalisés, ni traditions non confirmées. Chaque rubrique sera mise à jour au fur et à mesure que des informations vérifiées seront réunies par la communauté.',
      shareVerified: 'Partager une info vérifiée',
    },
    explore: {
      eyebrow: 'Explorer notre village',
      heading: 'Environs, lieux et carte',
      desc: 'Découvrez les scènes du village, les quartiers résidentiels, les puits traditionnels, l’école primaire et les terres environnantes. Les photographies authentiques sont présentées en priorité.',
      archiveAreasLabel: 'Domaines des archives visuelles',
      archiveAreas: [
        'Environs du village',
        'Zones résidentielles et maisons',
        'Routes et sentiers',
        'Repères importants',
        'École primaire',
        'Puits traditionnels',
        'Zones agricoles',
        'Espaces de rassemblement',
      ],
      allLocations: 'Tous les lieux',
      noPhotos: 'Aucune photographie publiée dans cette catégorie pour le moment.',
      noPhotosDesc:
        'Des photographies authentiques de Madina France seront ajoutées ici au fil de l’enrichissement des archives.',
      authenticPhoto: 'Photo authentique',
      conceptualIllustration: 'Illustration conceptuelle',
      interactiveMap: 'Carte interactive',
      locateHeading: 'Localiser MADINA FRANCE',
    },
    gallery: {
      eyebrow: 'Archives photo et vidéo',
      heading: 'Galerie de Madina France',
      desc: 'Découvrez des photographies authentiques des rassemblements communautaires, des rues résidentielles, des bâtiments, des champs et des paysages de Madina France.',
      allCategories: 'Toutes les catégories',
      allMedia: 'Tous',
      photos: 'Photos',
      videos: 'Vidéos',
      playVideo: 'Lire la vidéo',
      uploadedVideo: 'Vidéo téléversée',
      noVideos: 'Aucune vidéo n’a encore été publiée.',
      noItems: 'Aucun élément trouvé dans cette catégorie.',
      emptyDesc:
        'Des photographies et vidéos authentiques de Madina France seront ajoutées ici à mesure que les archives communautaires s’enrichissent.',
      itemCounter: (i: number, total: number) => `Élément ${i} sur ${total}`,
      closeViewer: 'Fermer la visionneuse',
      prevItem: 'Élément précédent',
      nextItem: 'Élément suivant',
    },
    education: {
      eyebrow: 'Équipement communautaire existant',
      statusNote:
        'Statut officiel : le village dispose d’une école primaire. Les projets d’amélioration proposés ci-dessous n’ont pas encore démarré ni reçu de financement.',
      viewProposal: 'Voir le projet d’amélioration scolaire',
      supportEdu: 'Soutenir l’éducation',
      photoCaption:
        'Photographie authentique des bâtiments et des environs du village de Madina France.',
      prioritiesEyebrow: 'Priorités d’amélioration future',
      prioritiesHeading: 'Renforcer les conditions d’apprentissage',
      prioritiesDesc:
        'Les axes ci-dessous représentent des moyens concrets permettant aux partenaires, associations et soutiens de contribuer une fois les évaluations vérifiées avec les représentants de l’école.',
      priorityArea: 'Axe prioritaire',
      priorities: [
        {
          index: '01',
          title: 'Amélioration des salles de classe',
          description:
            'Entretien ciblé, solidité des toits et des murs, ventilation naturelle et espaces d’apprentissage protégés des intempéries.',
        },
        {
          index: '02',
          title: 'Mobilier scolaire',
          description:
            'Tables-bancs solides pour les élèves, bureaux d’enseignants et rangements sécurisés pour soutenir le quotidien scolaire.',
        },
        {
          index: '03',
          title: 'Livres et matériel pédagogique',
          description:
            'Livres de lecture, manuels fondamentaux, cahiers d’exercices, fournitures d’écriture et ouvrages de référence.',
        },
        {
          index: '04',
          title: 'Ressources éducatives',
          description:
            'Tableaux noirs, supports visuels, matériel de mathématiques et équipements pratiques de classe.',
        },
        {
          index: '05',
          title: 'Soutien aux enseignants et élèves',
          description:
            'Appui moral et matériel aidant les enseignants à travailler efficacement et les élèves à rester engagés.',
        },
        {
          index: '06',
          title: 'Poursuite des études',
          description:
            'Sensibilisation et accompagnement à long terme pour aider les élèves à poursuivre après l’école primaire.',
        },
      ],
    },
    development: {
      eyebrow: 'Développement communautaire',
      heading: 'Besoins réels et priorités futures proposées',
      desc: 'Aucun projet de développement n’est actuellement en cours ni financé à Madina France. Cette page distingue clairement les équipements existants, les défis actuels et les initiatives proposées en attente de partenaires.',
      noticeStrong: 'projets proposés',
      noticePrefix: 'Toutes les initiatives listées ci-dessous sont des ',
      noticeSuffix:
        '. Aucun chantier n’a commencé, aucun financement n’est confirmé et aucune réalisation n’est achevée.',
      partA: 'Partie A · Réalité actuelle',
      currentSituationHeading: 'Situation communautaire actuelle',
      compoundPhotoCaption:
        'Photographie authentique des concessions résidentielles de Madina France.',
      waterLabel: '01. Accès à l’eau et assainissement',
      waterFutureNeedsLabel: 'Besoins futurs de développement (non réalisés)',
      waterFutureNeeds: [
        'Forages correctement aménagés',
        'Systèmes de pompage solaire',
        'Châteaux d’eau surélevés',
        'Bornes-fontaines communautaires',
        'Meilleur accès à l’eau potable',
        'Meilleures infrastructures d’assainissement',
      ],
      eduCardLabel: '02. Éducation · École primaire existante',
      eduCardTitle: 'Éducation primaire',
      infraCardLabel: '03. Infrastructures · Priorité future',
      healthCardLabel: '04. Santé · Priorité d’accès',
      agriCardLabel: '05. Moyens de subsistance · Opportunité durable',
      partB: 'Partie B · Initiatives proposées',
      prioritiesHeading: 'Nos priorités de développement',
      prioritiesDesc:
        'Chaque initiative ci-dessous est une proposition préparée pour le dialogue, l’étude de faisabilité et la recherche de partenaires. Aucune n’est financée ni lancée.',
      objectives: 'Objectifs',
      proposedScope: 'Contenu proposé',
      expectedBenefits: 'Bénéfices attendus',
      hideDetails: 'Masquer les détails',
      viewScope: 'Voir le périmètre proposé',
      enquire: 'Se renseigner',
      partC: 'Partie C · Projet phare proposé',
      projectObjectives: 'Objectifs du projet',
      currentChallenges: 'Défis actuels',
      proposedInfrastructure: 'Infrastructures proposées',
      cleanWaterPartnersTitle: 'Opportunités de partenariat pour l’eau potable',
      cleanWaterPartnersNote:
        'Note : l’illustration ci-dessus est conceptuelle. Aucun fonds n’a été collecté et aucun partenariat n’est revendiqué.',
      waterFormHeading: 'Projet de demande eau potable',
      waterFormDesc:
        'Préparez et validez un message au sujet de l’étude technique, de la vérification des besoins ou du soutien à l’initiative eau potable proposée.',
      waterFormSubmit: 'Préparer la demande eau potable',
      waterDefaultSubject: 'Demande concernant l’initiative Eau Potable de Madina France',
      partD: 'Partie D · Agir avec nous',
      partnershipsHeading: 'Partenariats et soutien communautaire',
      partnershipsDesc:
        'Nous invitons chaleureusement les organisations et les particuliers intéressés par un développement transparent et porté par la communauté à prendre contact :',
      partnerTypes: [
        'Organisations non gouvernementales (ONG)',
        'Organismes et agences de développement',
        'Fondations caritatives',
        'Bailleurs institutionnels et donateurs individuels',
        'Partenaires de la diaspora et communautaires',
        'Personnes intéressées par le développement du village',
      ],
      partnershipsHonesty:
        'Par souci d’honnêteté, aucun donateur ni partenariat externe n’est affiché tant qu’il n’est pas formellement établi et vérifié.',
      partnerFormHeading: 'Projet de demande de partenariat',
      partnerFormDesc:
        'Rédigez une présentation de votre organisation ou de votre domaine d’intérêt à partager avec l’équipe communautaire.',
      partnerFormSubmit: 'Préparer la demande de partenariat',
      partnerDefaultSubject: 'Partenariat et soutien au développement communautaire',
      proposedProjectBadge: 'PROJET PROPOSÉ',
    },
    contact: {
      eyebrow: 'Contact et lien communautaire',
      heading: 'Contacter Madina France',
      desc: 'Que vous soyez membre de la communauté, de la diaspora, chercheur, ONG ou partenaire potentiel, nous accueillons votre message avec plaisir.',
      officialDetails: 'Coordonnées officielles du village',
      officialDetailsSub: 'Informations publiques vérifiées de Madina France.',
      privatePhoneNote:
        'Les numéros de téléphone et WhatsApp directs restent privés et ne sont pas publiés sur ce site statique. Veuillez utiliser l’outil ci-contre pour préparer votre message.',
      formHeading: 'Préparer un message',
      formDesc:
        'Rédigez et validez votre message ci-dessous, puis copiez-le pour le partager avec l’équipe communautaire.',
      formSubmit: 'Préparer le message',
    },
    form: {
      staticNotice:
        'Ce site communautaire est statique — les messages ne sont ni stockés en ligne ni envoyés à un serveur. Utilisez ce formulaire pour valider et préparer votre message à copier',
      staticNoticeEmail: ' ou à envoyer via votre messagerie.',
      draftReady: 'Brouillon du message prêt',
      draftDesc:
        'Votre message est prêt ci-dessous. Copiez-le pour le partager directement avec le représentant communautaire',
      draftDescEmail: ' ou ouvrez-le dans votre messagerie.',
      draftDescRep: '.',
      copied: 'Copié',
      copyMessage: 'Copier le message',
      openEmailApp: 'Ouvrir la messagerie',
      fullName: 'Nom complet *',
      fullNamePlaceholder: 'Votre nom complet',
      email: 'Adresse e-mail *',
      emailPlaceholder: 'vous@exemple.org',
      org: 'Organisation / Fondation (facultatif)',
      orgPlaceholder: 'ONG, fondation, association ou particulier',
      subject: 'Objet *',
      subjectPlaceholder: 'Comment souhaitez-vous nous contacter ?',
      message: 'Message *',
      messagePlaceholder:
        'Partagez votre message, votre question ou votre domaine de soutien envisagé...',
      errors: {
        fullName: 'Veuillez saisir votre nom complet.',
        email: 'Veuillez saisir une adresse e-mail valide.',
        subject: 'Veuillez indiquer un objet bref.',
        message: 'Veuillez rédiger un message d’au moins 10 caractères.',
      },
      draftLabels: {
        subject: 'Objet',
        name: 'Nom',
        email: 'E-mail',
        org: 'Organisation',
      },
    },
  },
} as const;
