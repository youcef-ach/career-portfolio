import type { Lang } from './profiles';

export interface SiteUI {
  skipToContent: string;
  brandAriaLabel: string;
  navAriaLabel: string;
  nav: {
    work: string;
    archive: string;
    community: string;
    about: string;
    cv: string;
    langSwitchLabel: string;
    langSwitchAria: string;
  };
  footer: {
    eyebrow: string;
    heading: string;
    pitch: string;
    cvLabel: string;
    location: string;
    backToTop: string;
  };
  profileNav: {
    ariaLabel: string;
    label: string;
  };
  hero: {
    generalEyebrow: string;
    downloadCv: string;
    tryDemo: string;
    viewWork: string;
    availability: string;
    portraitAlt: string;
  };
  work: {
    label: string;
    title: string;
    generalNote: string;
    readCaseStudy: string;
    readCaseStudyAria: (title: string) => string;
    moreWork: string;
    archiveEyebrow: (count: number) => string;
    archiveTitle: string;
    browseArchive: string;
    viewProjects: (count: number) => string;
  };
  community: {
    label: string;
    title: string;
    note: string;
    awardsTitle: string;
    eventPhoto: string;
    awardPhotoAlt: (title: string) => string;
    showAllEvents: (total: number, extra: number) => string;
    schoolRecord: string;
    sitpTitle: string;
    sitpMeta: string;
    sitpDescBefore: string;
    sitpDescAfter: string;
    batiwestTitle: string;
    batiwestMeta: string;
    batiwestDesc: string;
    viewFullRecord: string;
  };
  communityArchive: {
    title: string;
    timeline: string;
    schoolRecord: string;
    eventPhoto: string;
    hackathonsHeading: string;
    eventEvidence: string;
    awardEvidenceAlt: (title: string) => string;
    exhibitionsHeading: string;
    sitpTitle: string;
    sitpMeta: string;
    sitpArchiveBefore: string;
    sitpArchiveAfter: string;
    standPhoto: string;
    standPhotoAlt: string;
    batiwestTitle: string;
    batiwestMeta: string;
    batiwestDesc: string;
  };
  about: {
    label: string;
    title: string;
    heading: string;
    p1: (specialty: string) => string;
    p2: string;
    cvsLink: string;
    archiveLink: string;
    educationLabel: string;
    degreeLine: string;
    graduationLine: string;
    basedInLabel: string;
    basedInValue: string;
    availabilityLabel: string;
    availabilityValue: string;
    languagesLabel: string;
    languagesValues: readonly [string, string, string];
    toolsLabel: string;
    toolsValue: string;
  };
  caseStudy: {
    backToWork: string;
    evidenceAriaLabel: string;
    viewSource: string;
    watchWalkthrough: string;
    seeBenchmarks: string;
    resultsAndEvidence: string;
    limitsTrajectory: string;
    scopeAndLimits: string;
    openDemo: string;
    roleLabel: string;
    projectTypeLabel: string;
    toolsLabel: string;
    inThisCaseStudy: string;
    sectionsAriaLabel: string;
    azuridSections: readonly { readonly id: string; readonly label: string }[];
    standardNav: {
      context: string;
      problem: string;
      decisions: string;
      outcome: string;
      limits: string;
    };
    exhibitionNav: string;
    sourceOnGithub: string;
    contextEyebrow: string;
    contextHeading: string;
    problemEyebrow: string;
    problemHeading: string;
    decisionsEyebrow: string;
    decisionsHeading: string;
    outcomeEyebrow: string;
    outcomeHeading: string;
    limitsEyebrow: string;
    limitsHeading: string;
    exhibitionHeading: string;
    exhibitionPhotosHeading: string;
    moreCaseStudies: string;
  };
  resume: {
    backToPortfolio: string;
    eyebrow: string;
    heading: string;
    intro: string;
    cards: {
      en: {
        eyebrow: string;
        title: string;
        description: string;
        button: string;
      };
      fr: {
        eyebrow: string;
        title: string;
        description: string;
        button: string;
      };
    };
  };
  archive: {
    backToPortfolio: string;
    eyebrow: string;
    heading: string;
    intro: (count: number) => string;
    navAriaLabel: string;
    jumpToTrack: string;
    trackLabels: Record<'spatial-3d' | 'ai-ml-data' | 'fullstack-ui', string>;
    clubsAndEvents: string;
    caseStudyLink: string;
    githubLink: string;
    livePreviewLink: string;
  };
  missing: {
    eyebrow: string;
    heading: string;
    backButton: string;
  };
  buildMeta: {
    archiveTitle: string;
    archiveDescription: string;
    resumeTitle: string;
    resumeDescription: string;
    missingTitle: string;
    missingDescription: string;
  };
}

export const ui: Record<Lang, SiteUI> = {
  en: {
    skipToContent: 'Skip to content',
    brandAriaLabel: 'Youcef Achouri, home',
    navAriaLabel: 'Main navigation',
    nav: {
      work: 'Work',
      archive: 'Archive',
      community: 'Community',
      about: 'About',
      cv: 'CV',
      langSwitchLabel: 'FR',
      langSwitchAria: 'Passer en version française',
    },
    footer: {
      eyebrow: 'Get in touch',
      heading: 'Let’s talk.',
      pitch: 'Seeking a five- to six-month final-year research or R&D internship from January 2027. Available on site in France, hybrid, or remote, subject to the internship agreement and travel formalities.',
      cvLabel: 'CV (EN / FR)',
      location: 'Algeria',
      backToTop: 'Back to top ↑',
    },
    profileNav: {
      ariaLabel: 'Portfolio versions',
      label: 'Browse by focus',
    },
    hero: {
      generalEyebrow: "State Engineer & Master's Candidate · AI & Data Sciences · ESI-SBA",
      downloadCv: 'Download CV',
      tryDemo: 'Try the virtual staging demo',
      viewWork: 'View work',
      availability: 'Seeking a PFE research or R&D internship · Jan 2027 · On site (France), hybrid, or remote',
      portraitAlt: 'Achouri Youcef Islem',
    },
    work: {
      label: '01 / Projects',
      title: 'Selected work',
      generalNote: 'Field capture at Azurid, an interactive staging demo, a speech modelling experiment and multi-agent conflict resolution.',
      readCaseStudy: 'Read case study',
      readCaseStudyAria: title => `Read case study: ${title}`,
      moreWork: 'More work',
      archiveEyebrow: count => `Complete Progression · 2023 – 2026 · ${count} entries`,
      archiveTitle: 'Project archive',
      browseArchive: 'Browse the project archive',
      viewProjects: count => `View ${count} projects`,
    },
    community: {
      label: '02 / Community',
      title: 'Beyond the lab',
      note: 'Executive club leadership at INGENIUMS, lasting Algiers youth-sector collaborations, workshops, and national competitions.',
      awardsTitle: 'Competitions & awards',
      eventPhoto: 'Event photo',
      awardPhotoAlt: title => `Photograph from ${title}`,
      showAllEvents: (total, extra) => `Show all ${total} club events & exhibitions here (+${extra} events, SITP & BATIWEST)`,
      schoolRecord: 'School event record',
      sitpTitle: 'SITP · Algiers',
      sitpMeta: 'November 2026 · Exhibitor',
      sitpDescBefore: 'Demonstrated ',
      sitpDescAfter: ' live at our stand at the 21st International Public Works Fair (SITP), showing how drone and terrestrial captures become 3D terrain models, orthophotos, and browser inspection layers.',
      batiwestTitle: 'BATIWEST · Oran',
      batiwestMeta: 'October 2026 · Visitor',
      batiwestDesc: 'Attended the construction exhibition at the Oran Convention Centre.',
      viewFullRecord: 'View full clubs, competitions & events page',
    },
    communityArchive: {
      title: 'Clubs, teaching and events',
      timeline: 'I joined GDG Sidi Bel Abbès as a marketing member in 2022–2023. In 2023–2024 I helped run bootcamps in the INGENIUMS Learning Community. I then served as the club’s elected vice president in 2024–2025.',
      schoolRecord: 'School event record',
      eventPhoto: 'Event photo',
      hackathonsHeading: 'Hackathon results and participation',
      eventEvidence: 'Event evidence',
      awardEvidenceAlt: title => `${title} event record`,
      exhibitionsHeading: 'Industry exhibitions',
      sitpTitle: 'SITP · Algiers',
      sitpMeta: 'November 2026 · Exhibitor',
      sitpArchiveBefore: 'As CTO and co-founder of Azurid, I demonstrated ',
      sitpArchiveAfter: ' live to visitors at our stand at the 21st International Public Works Fair (SITP), showing how drone and terrestrial captures become 3D terrain models, orthophotos, and browser inspection layers.',
      standPhoto: 'Stand photo',
      standPhotoAlt: 'Youcef Achouri seated at Azurid’s exhibition stand at SITP Algiers in November 2026 beside a screen showing AzuridTwinUp’s 3D corridor terrain model and the Azurid Prod banner',
      batiwestTitle: 'BATIWEST · Oran',
      batiwestMeta: 'October 2026 · Visitor',
      batiwestDesc: 'I attended the construction exhibition at the Oran Convention Centre.',
    },
    about: {
      label: '03 / Background',
      title: 'About me',
      heading: 'Engineering, from the model to the interface.',
      p1: specialty => `I’m a final-year State Engineer and Master’s student at ESI-SBA, specializing in ${specialty}. As CTO and co-founder of Azurid, I build industrial digital twins connecting drone photogrammetry and terrestrial LiDAR capture to WebGL inspection tools, while studying classical SfM/MVS (COLMAP), Gaussian splatting (3DGS, 2DGS, SuGaR) and learned 3D reconstruction (DUSt3R, MASt3R, VGGSfM, VGGT, MapAnything).`,
      p2: 'From February to May 2026, I coordinated a fourth-year multidisciplinary AI/GIS project team and built its Arabic structured extraction module (Qwen 2.5 7B LoRA, Ollama recursive JSON Schema validator). Earlier, during a placement at Algérie Télécom in Batna in September 2025, I studied fibre-optic and 5G network fundamentals. Serving as Vice President of INGENIUMS also built lasting Algiers institutional collaborations and technical workshop leadership.',
      cvsLink: 'English and French CVs',
      archiveLink: 'Project and community archive',
      educationLabel: 'Education',
      degreeLine: 'State Engineer’s and Master’s degrees in progress',
      graduationLine: 'Expected graduation · 2027',
      basedInLabel: 'Based in',
      basedInValue: 'Sidi Bel Abbès, Algeria',
      availabilityLabel: 'Availability',
      availabilityValue: 'January 2027 · On site (France), hybrid, or remote',
      languagesLabel: 'Languages',
      languagesValues: ['Arabic · Native', 'French · TCF C2 (2026)', 'English · Professional working proficiency'],
      toolsLabel: 'Tools I use',
      toolsValue: 'Python, PyTorch, NumPy, C++ (academic), COLMAP, 3DGS, 2DGS, SuGaR, DUSt3R, MASt3R, VGGSfM, VGGT, MapAnything, CloudCompare, MeshLab, Agisoft Metashape, RealityScan, QGIS, Meshopt, KTX2, TypeScript, React, React Three Fiber, Three.js, Babylon.js, NestJS, FastAPI, Django, LangGraph, Qwen, Ollama, Docker, PostgreSQL and Git',
    },
    caseStudy: {
      backToWork: 'Selected work',
      evidenceAriaLabel: 'Project evidence',
      viewSource: 'View source on GitHub',
      watchWalkthrough: 'Watch 3D/360° walkthrough',
      seeBenchmarks: 'See benchmarks & metrics',
      resultsAndEvidence: 'Results and evidence',
      limitsTrajectory: 'Limits & PFE/PhD trajectory',
      scopeAndLimits: 'Scope and limitations',
      openDemo: 'Open the interactive demo',
      roleLabel: 'Role',
      projectTypeLabel: 'Project type',
      toolsLabel: 'Tools',
      inThisCaseStudy: 'In this case study',
      sectionsAriaLabel: 'Case study sections',
      azuridSections: [
        { id: 'overview', label: '01 · Overview & scope' },
        { id: 'acquisition', label: '02 · Acquisition & video-TIFF' },
        { id: 'troubleshooting', label: '03 · Alignment troubleshooting' },
        { id: 'registration', label: '04 · Panorama–mesh registration' },
        { id: 'performance', label: '05 · Benchmarks & GPU audit' },
        { id: 'architecture', label: '06 · System & aerial GIS' },
        { id: 'research', label: '07 · Limits & PFE/PhD' },
      ],
      standardNav: {
        context: 'Context',
        problem: 'Problem',
        decisions: 'Engineering choices',
        outcome: 'Result',
        limits: 'Limits',
      },
      exhibitionNav: 'SITP exhibition',
      sourceOnGithub: 'Source on GitHub',
      contextEyebrow: '00',
      contextHeading: 'Technical context',
      problemEyebrow: '01',
      problemHeading: 'The problem',
      decisionsEyebrow: '02',
      decisionsHeading: 'Engineering choices',
      outcomeEyebrow: '03',
      outcomeHeading: 'Result',
      limitsEyebrow: '04',
      limitsHeading: 'Limits',
      exhibitionHeading: 'Presenting AzuridTwinUp at SITP',
      exhibitionPhotosHeading: 'Photographs from the stand',
      moreCaseStudies: 'More case studies',
    },
    resume: {
      backToPortfolio: 'Portfolio',
      eyebrow: 'Curriculum vitae',
      heading: 'Curriculum vitae.',
      intro: 'Final-year State Engineer & Master’s candidate in Artificial Intelligence and Data Sciences at ESI-SBA. Seeking a five- to six-month final-year research or R&D internship from January 2027 (on site in France, hybrid, or remote).',
      cards: {
        en: {
          eyebrow: 'English version · Worldwide',
          title: 'Engineering & Research Internship CV',
          description: 'One page covering my engineering work at Azurid, selected projects, education and student leadership.',
          button: 'Download PDF (English)',
        },
        fr: {
          eyebrow: 'Version française · PFE 2027',
          title: 'CV Ingénierie & Recherche (PFE)',
          description: 'Mon expérience chez Azurid, mes projets, ma formation et mes responsabilités associatives en une page.',
          button: 'Télécharger PDF (Français)',
        },
      },
    },
    archive: {
      backToPortfolio: 'Portfolio',
      eyebrow: '2022–2026',
      heading: 'Projects and community.',
      intro: count => `${count} catalogued entries across 3D vision, machine learning and software engineering, followed by my club roles, teaching, competitions and professional exhibitions.`,
      navAriaLabel: 'Archive tracks',
      jumpToTrack: 'Jump to track',
      trackLabels: {
        'spatial-3d': 'Spatial & 3D Vision',
        'ai-ml-data': 'AI & ML Research',
        'fullstack-ui': 'Full-Stack & Frontend',
      },
      clubsAndEvents: 'Clubs and events',
      caseStudyLink: 'Case study',
      githubLink: 'GitHub',
      livePreviewLink: 'Live preview',
    },
    missing: {
      eyebrow: '404',
      heading: 'Page not found.',
      backButton: 'Back to portfolio',
    },
    buildMeta: {
      archiveTitle: 'Projects and community (2022–2026)',
      archiveDescription: 'Projects in 3D vision, AI and software engineering, with a record of club leadership, teaching and professional exhibitions.',
      resumeTitle: 'Curriculum vitae',
      resumeDescription: 'Official English and French PFE internship CVs for Achouri Youcef Islem.',
      missingTitle: 'Page not found',
      missingDescription: 'Return to the engineering portfolio.',
    },
  },
  fr: {
    skipToContent: 'Aller au contenu',
    brandAriaLabel: 'Youcef Achouri, accueil',
    navAriaLabel: 'Navigation principale',
    nav: {
      work: 'Projets',
      archive: 'Archives',
      community: 'Engagement',
      about: 'À propos',
      cv: 'CV',
      langSwitchLabel: 'EN',
      langSwitchAria: 'Switch to English version',
    },
    footer: {
      eyebrow: 'Contact',
      heading: 'Échangeons.',
      pitch: 'Recherche d’un stage de fin d’études (PFE) de cinq à six mois en recherche ou R&D à partir de janvier 2027 · En présentiel en France, en hybride ou à distance (sous réserve de la convention de stage et des formalités de mobilité).',
      cvLabel: 'CV (FR / EN)',
      location: 'Algérie',
      backToTop: 'Haut de page ↑',
    },
    profileNav: {
      ariaLabel: 'Vues du portfolio',
      label: 'Filtrer par axe',
    },
    hero: {
      generalEyebrow: 'Élève-ingénieur d’État et en master (Intelligence artificielle et sciences de données) à l’ESI-SBA',
      downloadCv: 'Télécharger le CV',
      tryDemo: 'Essayer la démo d’aménagement virtuel',
      viewWork: 'Voir les projets',
      availability: 'Recherche d’un stage PFE (recherche ou R&D) · Janvier 2027 · En présentiel (France), hybride ou à distance',
      portraitAlt: 'Achouri Youcef Islem',
    },
    work: {
      label: '01 / Projets',
      title: 'Projets sélectionnés',
      generalNote: 'Capture terrain chez Azurid, démonstrateur d’aménagement virtuel, modélisation de la parole silencieuse et résolution de conflits multi-agents.',
      readCaseStudy: 'Lire l’étude de cas',
      readCaseStudyAria: title => `Lire l’étude de cas : ${title}`,
      moreWork: 'Autres travaux',
      archiveEyebrow: count => `Parcours complet · 2023 – 2026 · ${count} entrées`,
      archiveTitle: 'Archives des projets',
      browseArchive: 'Parcourir les archives',
      viewProjects: count => `Voir les ${count} projets`,
    },
    community: {
      label: '02 / Engagement',
      title: 'Au-delà du laboratoire',
      note: 'Direction exécutive au sein du club INGENIUMS, collaborations durables avec le secteur de la jeunesse à Alger, ateliers techniques et compétitions nationales.',
      awardsTitle: 'Compétitions et distinctions',
      eventPhoto: 'Photo de l’événement',
      awardPhotoAlt: title => `Photographie de l’événement ${title}`,
      showAllEvents: (total, extra) => `Afficher les ${total} événements associatifs et salons ici (+${extra} événements, SITP & BATIWEST)`,
      schoolRecord: 'Archive de l’école',
      sitpTitle: 'SITP · Alger',
      sitpMeta: 'Novembre 2026 · Exposant',
      sitpDescBefore: 'Démonstration en direct d’',
      sitpDescAfter: ' sur notre stand au 21ᵉ Salon international des travaux publics (SITP), illustrant la transformation de captures par drone et LiDAR terrestre en modèles numériques de terrain 3D, orthophotographies et couches d’inspection dans le navigateur.',
      batiwestTitle: 'BATIWEST · Oran',
      batiwestMeta: 'Octobre 2026 · Visiteur',
      batiwestDesc: 'Visite du salon professionnel de la construction au Centre des conventions d’Oran.',
      viewFullRecord: 'Voir tout l’historique associatif et événementiel',
    },
    communityArchive: {
      title: 'Clubs, ateliers et événements',
      timeline: 'J’ai rejoint le GDG Sidi Bel Abbès au pôle marketing en 2022–2023. En 2023–2024, j’ai contribué à l’organisation des bootcamps de la Learning Community d’INGENIUMS, avant d’être élu vice-président du club en 2024–2025.',
      schoolRecord: 'Archive de l’école',
      eventPhoto: 'Photo de l’événement',
      hackathonsHeading: 'Résultats de hackathons et participations',
      eventEvidence: 'Photo de l’événement',
      awardEvidenceAlt: title => `Archive de l’événement ${title}`,
      exhibitionsHeading: 'Salons professionnels',
      sitpTitle: 'SITP · Alger',
      sitpMeta: 'Novembre 2026 · Exposant',
      sitpArchiveBefore: 'En tant que directeur technique (CTO) et cofondateur d’Azurid, j’ai présenté ',
      sitpArchiveAfter: ' en direct aux visiteurs sur notre stand au 21ᵉ Salon international des travaux publics (SITP), montrant comment les captures par drone et terrestres deviennent des modèles numériques de terrain 3D, des orthophotographies et des couches d’inspection web.',
      standPhoto: 'Photo du stand',
      standPhotoAlt: 'Youcef Achouri assis sur le stand d’Azurid au SITP Alger (novembre 2026) à côté d’un écran affichant le modèle de terrain 3D d’AzuridTwinUp et la bannière Azurid Prod',
      batiwestTitle: 'BATIWEST · Oran',
      batiwestMeta: 'Octobre 2026 · Visiteur',
      batiwestDesc: 'Visite du salon professionnel du bâtiment au Centre des conventions d’Oran.',
    },
    about: {
      label: '03 / Parcours',
      title: 'À propos',
      heading: 'Concevoir de bout en bout, du modèle à l’interface.',
      p1: specialty => `Élève-ingénieur d’État et en master (${specialty}) à l’ESI-SBA en dernière année. En tant que directeur technique (CTO) et cofondateur d’Azurid, je conçois des jumeaux numériques industriels reliant la photogrammétrie par drone et le LiDAR terrestre à des outils d’inspection WebGL, tout en étudiant le SfM/MVS classique (COLMAP), le splatting gaussien (3DGS, 2DGS, SuGaR) et la reconstruction 3D par apprentissage (DUSt3R, MASt3R, VGGSfM, VGGT, MapAnything).`,
      p2: 'De février à mai 2026, j’ai coordonné une équipe pluridisciplinaire de 4ᵉ année (IA et SIG) et développé son module d’extraction structurée en arabe (fine-tuning LoRA de Qwen 2.5 7B, validateur récursif Ollama JSON Schema). Auparavant, lors d’un stage chez Algérie Télécom à Batna en septembre 2025, j’ai étudié les fondements des réseaux fibre optique et 5G. Mon mandat de vice-président du club INGENIUMS a également permis de nouer des collaborations durables à Alger et d’animer régulièrement des ateliers techniques.',
      cvsLink: 'CV en français et en anglais',
      archiveLink: 'Archives des projets et engagements',
      educationLabel: 'Formation',
      degreeLine: 'Diplôme d’ingénieur d’État en informatique et master en préparation',
      graduationLine: 'Diplômes prévus en 2027',
      basedInLabel: 'Localisation',
      basedInValue: 'Sidi Bel Abbès, Algérie',
      availabilityLabel: 'Disponibilité',
      availabilityValue: 'Janvier 2027 · En présentiel (France), hybride ou à distance',
      languagesLabel: 'Langues',
      languagesValues: ['Arabe · Langue maternelle', 'Français · TCF C2 (2026)', 'Anglais · Usage professionnel'],
      toolsLabel: 'Outils',
      toolsValue: 'Python, PyTorch, NumPy, C++ (académique), COLMAP, 3DGS, 2DGS, SuGaR, DUSt3R, MASt3R, VGGSfM, VGGT, MapAnything, CloudCompare, MeshLab, Agisoft Metashape, RealityScan, QGIS, Meshopt, KTX2, TypeScript, React, React Three Fiber, Three.js, Babylon.js, NestJS, FastAPI, Django, LangGraph, Qwen, Ollama, Docker, PostgreSQL et Git',
    },
    caseStudy: {
      backToWork: 'Projets sélectionnés',
      evidenceAriaLabel: 'Ressources du projet',
      viewSource: 'Voir le code sur GitHub',
      watchWalkthrough: 'Voir la visite 3D/360°',
      seeBenchmarks: 'Voir les benchmarks et métriques',
      resultsAndEvidence: 'Résultats et preuves',
      limitsTrajectory: 'Limites et pistes PFE/Doctorat',
      scopeAndLimits: 'Périmètre et limites',
      openDemo: 'Ouvrir la démo interactive',
      roleLabel: 'Rôle',
      projectTypeLabel: 'Type de projet',
      toolsLabel: 'Outils',
      inThisCaseStudy: 'Dans cette étude de cas',
      sectionsAriaLabel: 'Sections de l’étude de cas',
      azuridSections: [
        { id: 'overview', label: '01 · Vue d’ensemble et périmètre' },
        { id: 'acquisition', label: '02 · Acquisition et vidéo-TIFF' },
        { id: 'troubleshooting', label: '03 · Diagnostic d’alignement' },
        { id: 'registration', label: '04 · Recalage panorama–maillage' },
        { id: 'performance', label: '05 · Benchmarks et audit GPU' },
        { id: 'architecture', label: '06 · Système et SIG aérien' },
        { id: 'research', label: '07 · Limites et pistes PFE/Doctorat' },
      ],
      standardNav: {
        context: 'Contexte',
        problem: 'Problème',
        decisions: 'Choix d’ingénierie',
        outcome: 'Résultats',
        limits: 'Limites',
      },
      exhibitionNav: 'Salon SITP',
      sourceOnGithub: 'Code sur GitHub',
      contextEyebrow: '00',
      contextHeading: 'Contexte technique',
      problemEyebrow: '01',
      problemHeading: 'Le problème',
      decisionsEyebrow: '02',
      decisionsHeading: 'Choix d’ingénierie',
      outcomeEyebrow: '03',
      outcomeHeading: 'Résultats',
      limitsEyebrow: '04',
      limitsHeading: 'Limites',
      exhibitionHeading: 'Présentation d’AzuridTwinUp au SITP',
      exhibitionPhotosHeading: 'Photographies du stand',
      moreCaseStudies: 'Autres études de cas',
    },
    resume: {
      backToPortfolio: 'Portfolio',
      eyebrow: 'Curriculum vitae',
      heading: 'Curriculum vitae.',
      intro: 'Élève-ingénieur d’État et en master (Intelligence artificielle et sciences de données) à l’ESI-SBA. Recherche d’un stage de fin d’études (PFE) de cinq à six mois en recherche ou R&D à partir de janvier 2027 · En présentiel en France, en hybride ou à distance (sous réserve de la convention de stage et des formalités de mobilité).',
      cards: {
        en: {
          eyebrow: 'Version anglaise · International',
          title: 'CV Ingénierie & Recherche (version anglaise)',
          description: 'Une page présentant mon travail d’ingénierie chez Azurid, mes projets sélectionnés, ma formation et mon engagement associatif, rédigée en anglais.',
          button: 'Télécharger le PDF (Anglais)',
        },
        fr: {
          eyebrow: 'Version française · PFE 2027',
          title: 'CV Ingénierie & Recherche (PFE)',
          description: 'Mon expérience chez Azurid, mes projets, ma formation et mes responsabilités associatives en une page.',
          button: 'Télécharger le PDF (Français)',
        },
      },
    },
    archive: {
      backToPortfolio: 'Portfolio',
      eyebrow: '2022–2026',
      heading: 'Projets et engagement.',
      intro: count => `${count} projets catalogués en vision 3D, apprentissage automatique et génie logiciel, suivis de mon engagement associatif, de mes ateliers, des compétitions et des salons professionnels.`,
      navAriaLabel: 'Axes des archives',
      jumpToTrack: 'Aller à l’axe',
      trackLabels: {
        'spatial-3d': 'Spatial et vision 3D',
        'ai-ml-data': 'Recherche IA & ML',
        'fullstack-ui': 'Full-stack et frontend',
      },
      clubsAndEvents: 'Clubs et événements',
      caseStudyLink: 'Étude de cas',
      githubLink: 'GitHub',
      livePreviewLink: 'Aperçu en ligne',
    },
    missing: {
      eyebrow: '404',
      heading: 'Page introuvable.',
      backButton: 'Retour au portfolio',
    },
    buildMeta: {
      archiveTitle: 'Projets et engagement (2022–2026)',
      archiveDescription: 'Projets en vision 3D, intelligence artificielle et génie logiciel, accompagnés de mon parcours associatif, d’enseignement et de salons professionnels.',
      resumeTitle: 'Curriculum vitae',
      resumeDescription: 'CV officiels en français et en anglais d’Achouri Youcef Islem pour un stage de fin d’études (PFE).',
      missingTitle: 'Page introuvable',
      missingDescription: 'Retourner au portfolio d’ingénierie.',
    },
  },
};
