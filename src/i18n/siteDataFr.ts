import type { SiteBootstrapData } from '../types/cms';
import type { Lang } from './LanguageContext';

const CATEGORY_FR: Record<string, { name: string; description: string }> = {
  'village-life': {
    name: 'Vie du village',
    description: 'Vie quotidienne, rassemblements et moments authentiques à Madina France.',
  },
  'village-landscapes': {
    name: 'Paysages du village',
    description: 'Environs, arbres, paysages ouverts et vues saisonnières de la zone.',
  },
  education: {
    name: 'Éducation',
    description: 'Photographies et ressources liées à l’enseignement primaire à Madina France.',
  },
  'community-facilities': {
    name: 'Infrastructures communautaires',
    description: 'Espaces publics existants, quartiers résidentiels, routes et sentiers.',
  },
  'water-and-infrastructure': {
    name: 'Eau et infrastructures',
    description: 'Contexte résidentiel, drainage, voirie et besoins en infrastructures.',
  },
  agriculture: {
    name: 'Agriculture',
    description: 'Zones agricoles et pratiques durables autour de Madina France.',
  },
  'community-events': {
    name: 'Événements communautaires',
    description: 'Rassemblements et moments partagés par la communauté.',
  },
  'development-projects': {
    name: 'Projets de développement',
    description: 'Contexte du village lié à la planification future des projets proposés.',
  },
};

const CONTENT_FR: Record<string, { title: string; subtitle: string; body: string }> = {
  home_intro: {
    title: 'Bienvenue à Madina France',
    subtitle: 'Région de Sédhiou, Sénégal',
    body: 'Madina France est un village situé dans la région de Sédhiou au Sénégal. Ce portail officiel relie les habitants, les familles de la diaspora, les visiteurs et les partenaires de développement autour d’informations vérifiées, du patrimoine local, de l’éducation et de priorités concrètes pour l’avenir.',
  },
  about_intro: {
    title: 'Présentation de Madina France',
    subtitle: 'Profil communautaire',
    body: 'Madina France est un village rural situé dans la région de Sédhiou, au sud du Sénégal. Ce profil partage des informations exactes et vérifiées sur le village et les aspirations de ses habitants. Les chiffres de population et détails administratifs seront publiés dès leur confirmation officielle par la communauté.',
  },
  about_history: {
    title: 'Origines et histoire du village',
    subtitle: 'En attente de documents vérifiés',
    body: 'Les récits historiques vérifiés, dates de fondation, lignées familiales et archives orales de Madina France ne sont pas encore publiés sur cette page. Les informations confirmées auprès des anciens seront ajoutées lors de prochaines mises à jour.',
  },
  about_geography: {
    title: 'Situation géographique',
    subtitle: 'Région de Sédhiou, sud du Sénégal',
    body: 'Madina France se trouve dans la région de Sédhiou au Sénégal, référencé publiquement grâce à notre repère Google Maps vérifié. Les distances exactes, localités voisines et conditions d’accès saisonnières pourront être précisées au fur et à mesure des confirmations.',
  },
  about_identity: {
    title: 'Identité communautaire',
    subtitle: 'Valeurs partagées et appartenance',
    body: 'Cette rubrique rend hommage aux habitants et à l’esprit collectif de Madina France. Les groupes culturels précis, langues parlées et rôles de leadership restent volontairement ouverts afin que chaque détail publié reflète fidèlement le village.',
  },
  about_environment: {
    title: 'Environnement local',
    subtitle: 'Terre, arbres et rythme des saisons',
    body: 'Situé dans la zone de Casamance / Sédhiou au sud du Sénégal, l’environnement local façonne la vie quotidienne, la disponibilité de l’eau et l’agriculture saisonnière. Des descriptions vérifiées de la végétation, des sols et des enjeux environnementaux seront ajoutées dès qu’elles seront confirmées.',
  },
  about_traditions: {
    title: 'Vie communautaire traditionnelle',
    subtitle: 'Patrimoine et entraide',
    body: 'Les récits vérifiés sur les rassemblements, coutumes, l’hospitalité et les traditions de Madina France seront préservés ici. Les témoignages approuvés par les familles et les anciens garantiront une représentation fidèle et respectueuse.',
  },
  about_vision: {
    title: 'Vision pour l’avenir',
    subtitle: 'Priorités sincères, croissance durable',
    body: 'Notre vision est pragmatique et portée par la communauté : sécuriser l’accès à l’eau potable grâce à un forage moderne, renforcer l’école primaire, améliorer les chemins et l’assainissement, faciliter l’accès à l’information sanitaire et soutenir des moyens de subsistance durables.',
  },
  education_overview: {
    title: 'Éducation primaire à Madina France',
    subtitle: 'Équipement communautaire existant',
    body: 'Madina France dispose d’une école primaire accueillant les enfants de la communauté. Le nom officiel, les effectifs, le nombre de classes et les indicateurs scolaires sont volontairement omis tant qu’ils ne sont pas vérifiés et confirmés par la communauté.',
  },
  water_situation: {
    title: 'Accès à l’eau et assainissement',
    subtitle: 'Réalité communautaire actuelle',
    body: 'Madina France ne dispose pas actuellement d’infrastructure de forage aménagée. Les habitants dépendent de puits traditionnels creusés à la main, où l’eau est puisée manuellement à l’aide de cordes et de récipients. Améliorer l’accès à une eau potable sûre et fiable — ainsi qu’à un assainissement digne — constitue la priorité absolue.',
  },
  infrastructure_situation: {
    title: 'Infrastructures communautaires',
    subtitle: 'Priorité future de développement',
    body: 'Les infrastructures du village demeurent un besoin important pour l’avenir : routes et sentiers intérieurs, systèmes de drainage saisonnier, équipements publics sûrs, espaces de rassemblement partagés et assainissement amélioré.',
  },
  healthcare_situation: {
    title: 'Accès aux soins de santé',
    subtitle: 'Prévention et services de proximité',
    body: 'L’accès aux soins de base, aux fournitures médicales essentielles, à la prévention et à un transport fiable vers les structures de santé voisines sont des priorités majeures. Ce site n’indique pas la présence d’un centre de santé à Madina France ; les informations vérifiées sur les structures voisines seront ajoutées dès confirmation.',
  },
  agriculture_situation: {
    title: 'Agriculture et moyens de subsistance',
    subtitle: 'Opportunité de développement durable',
    body: 'L’agriculture et les moyens de subsistance locaux représentent des leviers essentiels de résilience à long terme : techniques agricoles améliorées, outils et équipements, formation pratique et accès plus fiable à l’eau pour les cultures.',
  },
};

const PROJECTS_FR: Record<
  string,
  {
    title: string;
    category: string;
    summary: string;
    objectives: string;
    currentChallenges: string;
    proposedInfrastructure: string;
    expectedBenefits: string;
    partnershipOpportunities: string;
  }
> = {
  'solar-powered-borehole-project': {
    title: 'Projet de forage solaire de Madina France',
    category: 'Eau potable',
    summary:
      'Un forage profond proposé équipé d’une pompe solaire afin de permettre à Madina France de passer du puisage manuel traditionnel à une eau potable sûre et fiable.',
    objectives:
      'Mettre en place un forage protégé alimenté par énergie solaire ; réduire la pénibilité du puisage manuel ; assurer un approvisionnement régulier en eau potable toute l’année.',
    currentChallenges:
      'Madina France ne dispose d’aucun forage aménagé. Les habitants dépendent de puits traditionnels avec cordes et seaux, exposés aux risques sanitaires et à la baisse saisonnière.',
    proposedInfrastructure:
      'Étude hydrogéologique et forage tubé protégé\nPompe immergée solaire avec régulateur\nChamp de panneaux solaires clôturé\nAnalyses de qualité de l’eau et plan de maintenance communautaire',
    expectedBenefits:
      'Accès à une eau plus sûre pour les ménages\nGain de temps quotidien important pour les familles\nBase solide pour l’hygiène et l’assainissement\nFaibles coûts d’exploitation grâce à l’énergie solaire',
    partnershipOpportunities:
      'Nous accueillons les demandes d’ONG spécialisées dans l’eau, d’associations d’ingénierie, d’agences de développement, de fondations et de soutiens individuels.',
  },
  'clean-water-storage-and-distribution': {
    title: 'Projet de stockage et distribution d’eau potable',
    category: 'Eau potable',
    summary:
      'Un château d’eau surélevé proposé et un réseau de bornes-fontaines pour distribuer l’eau potable dans les quartiers résidentiels.',
    objectives:
      'Offrir une capacité de stockage surélevée et des points de distribution bien drainés afin que chaque foyer accède à l’eau propre en toute sécurité.',
    currentChallenges:
      'Sans stockage surélevé ni réseau de bornes, l’eau doit être puisée directement dans des puits ouverts et transportée manuellement.',
    proposedInfrastructure:
      'Château d’eau robuste sur structure métallique\nCanalisations gravitaires vers les zones accessibles\nBornes-fontaines en béton avec aires de drainage\nKit de maintenance communautaire et pièces de rechange',
    expectedBenefits:
      'Points de collecte plus sûrs et moins encombrés\nStockage fermé protégeant l’eau des contaminations\nAccès plus équitable entre les quartiers du village',
    partnershipOpportunities:
      'Ouvert aux cofinancements pour la construction du réservoir, la tuyauterie, la maçonnerie et le suivi technique.',
  },
  'primary-school-improvement-project': {
    title: 'Projet d’amélioration de l’école primaire',
    category: 'Éducation',
    summary:
      'Initiative proposée pour soutenir l’école primaire existante de Madina France par la rénovation de classes, le mobilier, les livres et le matériel pédagogique.',
    objectives:
      'Améliorer l’environnement d’apprentissage des élèves et des enseignants en répondant aux besoins essentiels de locaux, de mobilier et de fournitures.',
    currentChallenges:
      'Les écoles primaires rurales nécessitent un entretien régulier des classes, des bancs, des livres et du matériel d’enseignement.',
    proposedInfrastructure:
      'Réparations ciblées des classes, ventilation et étanchéité\nTables-bancs durables et bureaux d’enseignants\nManuels, cahiers, tableaux noirs et étagère de bibliothèque\nFournitures pratiques pour élèves et enseignants',
    expectedBenefits:
      'Espaces plus confortables et dignes pour les jeunes élèves\nMeilleur accès à la lecture et aux apprentissages fondamentaux\nSoutien accru aux enseignants du village',
    partnershipOpportunities:
      'Les associations éducatives, la diaspora, les collectes de livres et les fondations sont invitées à échanger sur les besoins vérifiés.',
  },
  'village-roads-and-infrastructure': {
    title: 'Amélioration des routes et infrastructures du village',
    category: 'Infrastructures',
    summary:
      'Améliorations proposées pour les sentiers intérieurs, les accès, le drainage saisonnier et les espaces de rassemblement publics.',
    objectives:
      'Faciliter la mobilité quotidienne, le drainage des eaux de pluie et la praticabilité des chemins reliant les maisons, l’école et les axes d’accès.',
    currentChallenges:
      'Les routes et pistes en terre subissent l’érosion et des difficultés de circulation pendant la saison des pluies.',
    proposedInfrastructure:
      'Aménagement des pistes et rigoles de drainage essentielles\nCheminements piétons sûrs autour des lieux de rassemblement\nEspaces publics ombragés et entretenus pour les réunions villageoises',
    expectedBenefits:
      'Déplacements plus sûrs toute l’année pour les familles et élèves\nRéduction de la stagnation d’eau près des habitations\nMeilleure accessibilité vers les services voisins',
    partnershipOpportunities:
      'Recherche d’appui technique et matériel auprès des programmes d’infrastructures rurales.',
  },
  'community-sanitation-and-environment': {
    title: 'Assainissement communautaire et environnement',
    category: 'Assainissement',
    summary:
      'Sensibilisation à l’hygiène, équipements d’assainissement et préservation de l’environnement pour protéger la santé et le cadre de vie.',
    objectives:
      'Accompagner l’accès futur à l’eau potable par des améliorations pratiques de l’hygiène, de la gestion des déchets et du reboisement.',
    currentChallenges:
      'Les investissements en eau potable produisent un impact optimal lorsqu’ils sont accompagnés de bonnes pratiques et d’infrastructures d’assainissement.',
    proposedInfrastructure:
      'Actions de sensibilisation à l’hygiène et au stockage sûr de l’eau\nPlanification de sanitaires publics pour l’école et les lieux communs\nSensibilisation à la gestion des déchets et plantation d’arbres d’ombrage',
    expectedBenefits:
      'Environnement résidentiel plus sain pour enfants et aînés\nZones de protection plus propres autour des points d’eau\nEngagement durable de la communauté',
    partnershipOpportunities:
      'Ouvert aux ONG de santé publique, aux organisations environnementales et aux éducateurs communautaires.',
  },
  'agricultural-development-and-livelihoods': {
    title: 'Développement agricole et moyens de subsistance',
    category: 'Agriculture',
    summary:
      'Programme proposé axé sur les techniques agricoles améliorées, le petit équipement, la formation et l’accès futur à l’eau pour des revenus durables.',
    objectives:
      'Renforcer la sécurité alimentaire et les opportunités de revenus grâce à des formations adaptées, des outils partagés et une gestion raisonnée de l’eau.',
    currentChallenges:
      'Les familles agricoles font face aux variations saisonnières des pluies et à un accès limité aux outils modernes et à l’irrigation.',
    proposedInfrastructure:
      'Formation pratique à la gestion durable des sols et cultures\nAccès à des outils et équipements agricoles partagés durables\nPlanification d’accès à l’eau pour les petits jardins potagers\nSoutien aux initiatives des jeunes et des femmes',
    expectedBenefits:
      'Meilleure résilience agricole saisonnière\nNouvelles opportunités locales de revenus\nSécurité alimentaire communautaire renforcée',
    partnershipOpportunities:
      'Dialogue ouvert avec les ONG agricoles, fondations rurales et partenaires de formation technique.',
  },
};

const MEDIA_FR: Record<number, { title: string; caption: string; locationDescription: string }> = {
  1: {
    title: 'Panorama de Madina France',
    caption:
      'Large vue sur les terres agricoles verdoyantes vers les bâtiments, les arbres et les tours blanches jumelles à l’horizon de Madina France.',
    locationDescription: 'MADINA FRANCE, Région de Sédhiou, Sénégal',
  },
  2: {
    title: 'Lumière du matin dans la rue du village',
    caption:
      'Un habitant marche sous un grand arbre ombragé le long de murs peints dans une rue sablonneuse paisible de Madina France.',
    locationDescription: 'Rue résidentielle, MADINA FRANCE',
  },
  3: {
    title: 'Rassemblement communautaire sous le manguier',
    caption:
      'Des habitants de tous âges réunis ensemble le long du mur du village à l’ombre d’un grand manguier.',
    locationDescription: 'MADINA FRANCE, Région de Sédhiou, Sénégal',
  },
  4: {
    title: 'Voisins réunis lors d’un rassemblement',
    caption:
      'Hommes, jeunes et enfants rassemblés devant le mur peint d’une concession lors d’une rencontre communautaire.',
    locationDescription: 'MADINA FRANCE, Région de Sédhiou, Sénégal',
  },
  5: {
    title: 'Toitures et ruelle humide après la pluie',
    caption:
      'Vue surélevée sur les toits en tôle ondulée, les murs en béton et les grands arbres verts bordant une ruelle sablonneuse après la pluie.',
    locationDescription: 'Zone résidentielle, MADINA FRANCE',
  },
  6: {
    title: 'Bâtiments et rue bordée de concessions',
    caption:
      'Bâtiment blanc au toit rouge et murs peints bordant une large voie en terre ombragée par de grands arbres.',
    locationDescription: 'Ruelle du village, MADINA FRANCE',
  },
  7: {
    title: 'Vue depuis le balcon sur la ruelle',
    caption:
      'Jeunes observant la ruelle résidentielle calme depuis une terrasse en béton après la pluie.',
    locationDescription: 'Zone résidentielle, MADINA FRANCE',
  },
  8: {
    title: 'Route en terre et concessions villageoises',
    caption:
      'Large voie sablonneuse traversant le village entre les toitures en tôle et la végétation luxuriante.',
    locationDescription: 'Voie du village, MADINA FRANCE',
  },
  9: {
    title: 'Cour ombragée et habitations',
    caption:
      'Concessions villageoises et toits métalliques entourés d’arbres verts à Madina France.',
    locationDescription: 'Concession résidentielle, MADINA FRANCE',
  },
  10: {
    title: 'Cour du bâtiment au toit rouge',
    caption:
      'Espace ouvert devant un bâtiment blanc au toit rouge dans le village.',
    locationDescription: 'MADINA FRANCE, Région de Sédhiou, Sénégal',
  },
  11: {
    title: 'Passage le long du bâtiment peint',
    caption:
      'Chemin sablonneux longeant une façade peinte et des arbres d’ombrage à Madina France.',
    locationDescription: 'Ruelle du village, MADINA FRANCE',
  },
  12: {
    title: 'Assises communautaires devant la concession',
    caption:
      'Bancs simples et espace de rencontre ombragé le long d’un mur résidentiel.',
    locationDescription: 'MADINA FRANCE, Région de Sédhiou, Sénégal',
  },
  13: {
    title: 'Ruelle calme et espace de repos',
    caption:
      'Vue le long d’une ruelle sablonneuse tranquille avec des places ombragées.',
    locationDescription: 'Rue résidentielle, MADINA FRANCE',
  },
  14: {
    title: 'Chemin ombragé vers les champs',
    caption:
      'Mur en parpaings et clôture en bois bordant un sentier sablonneux ensoleillé menant vers les champs ouverts.',
    locationDescription: 'Lisière du village, MADINA FRANCE',
  },
  15: {
    title: 'Travail dans les rangées cultivées',
    caption:
      'Un cultivateur travaillant à la main le long de rangées régulières de cultures dans les champs fertiles autour de Madina France.',
    locationDescription: 'Terres agricoles, MADINA FRANCE',
  },
  16: {
    title: 'Jeune enfant dans les rangs de semis',
    caption:
      'Rangées de jeunes pousses s’étendant sur le sol sablonneux pendant la saison des semailles.',
    locationDescription: 'Champs autour de MADINA FRANCE',
  },
  17: {
    title: 'Champs ouverts et grands arbres',
    caption:
      'Vast espaces agricoles ponctués d’arbres d’ombrage bordant Madina France en début de saison.',
    locationDescription: 'Champs environnants, MADINA FRANCE',
  },
  18: {
    title: 'Horizon sur les terres agricoles',
    caption:
      'Vue dégagée sur les champs fraîchement semés vers la ligne d’arbres entourant le village.',
    locationDescription: 'Campagne environnante, MADINA FRANCE',
  },
  19: {
    title: 'Champ de céréales vert près du village',
    caption:
      'Grandes cultures céréalières vertes poussant devant les arbres et bâtiments voisins.',
    locationDescription: 'Lisière agricole, MADINA FRANCE',
  },
  20: {
    title: 'Cultures de saison des pluies et arbres',
    caption:
      'Tiges denses et vigoureuses dans les champs autour de Madina France sous les nuages de saison des pluies.',
    locationDescription: 'Terres agricoles, MADINA FRANCE',
  },
  21: {
    title: 'Croissance vigoureuse des cultures',
    caption:
      'Vue rapprochée de jeunes plants verts poussant sur les parcelles du village.',
    locationDescription: 'Terres agricoles, MADINA FRANCE',
  },
  22: {
    title: 'Lisière du village au-delà des cultures',
    caption:
      'Vue au-dessus des rangées de cultures vertes vers les maisons et les grands arbres du village.',
    locationDescription: 'MADINA FRANCE, Région de Sédhiou, Sénégal',
  },
};

export function getLocalizedSiteData(
  data: SiteBootstrapData,
  lang: Lang
): SiteBootstrapData {
  if (lang === 'en') return data;

  return {
    settings: data.settings
      ? {
          ...data.settings,
          heroSlogan: 'Notre Village. Notre Patrimoine. Notre Avenir.',
          heroDescription:
            'Découvrez la communauté, les habitants, les environs et les aspirations de développement de Madina France, au Sénégal.',
          addressLabel: 'Région de Sédhiou, Sénégal',
          footerBio:
            'Relier Madina France, dans la région de Sédhiou au Sénégal, au monde grâce à l’identité communautaire, au patrimoine local, aux informations vérifiées et au développement durable.',
        }
      : null,
    categories: data.categories.map((cat) => {
      const tr = CATEGORY_FR[cat.slug];
      return tr ? { ...cat, name: tr.name, description: tr.description } : cat;
    }),
    siteContent: data.siteContent.map((sec) => {
      const tr = CONTENT_FR[sec.sectionKey];
      return tr ? { ...sec, title: tr.title, subtitle: tr.subtitle, body: tr.body } : sec;
    }),
    projects: data.projects.map((project) => {
      const tr = PROJECTS_FR[project.slug];
      return tr
        ? {
            ...project,
            title: tr.title,
            category: tr.category,
            status: 'PROPOSED PROJECT',
            summary: tr.summary,
            objectives: tr.objectives,
            currentChallenges: tr.currentChallenges,
            proposedInfrastructure: tr.proposedInfrastructure,
            expectedBenefits: tr.expectedBenefits,
            partnershipOpportunities: tr.partnershipOpportunities,
          }
        : project;
    }),
    mediaItems: data.mediaItems.map((item) => {
      const tr = MEDIA_FR[item.id];
      return tr
        ? {
            ...item,
            title: tr.title,
            caption: tr.caption,
            locationDescription: tr.locationDescription,
          }
        : item;
    }),
    announcements: data.announcements,
    landmarks: data.landmarks.map((lm) =>
      lm.id === 1
        ? {
            ...lm,
            category: 'Localisation principale du village',
            description:
              'Localisation officielle du village référencée directement depuis le lien Google Maps fourni dans la région de Sédhiou, au Sénégal.',
          }
        : lm
    ),
  };
}
