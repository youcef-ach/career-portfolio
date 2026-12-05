import {
  appliedAiWork,
  archiveGroupsRaw,
  identity,
  profiles,
  spatialWork,
  type ArchiveEntry,
  type ArchiveGroup,
  type ArchiveGroupId,
  type ArchiveItemTitle,
  type Profile,
  type ProfileSlug,
  type SupportingProject,
} from './profiles';

export const identityFr = {
  ...identity,
  specialty: 'Intelligence artificielle et sciences de données',
} as const;

type ProfileTranslation = {
  readonly label: string;
  readonly title: string;
  readonly statement: string;
  readonly description: string;
};

const profilesFrBySlug: Record<ProfileSlug, ProfileTranslation> = {
  '': {
    label: 'Vue d’ensemble',
    title: 'Portfolio d’ingénierie',
    statement: 'Chez Azurid, je développe des outils d’inspection de modèles 3D issus d’images par drone et de relevés terrestres. Je m’intéresse à la manière dont le choix des points de vue conditionne la fiabilité des mesures.',
    description: 'Jumeaux numériques industriels, vision 3D, orchestration d’agents, apprentissage automatique et engagement étudiant à l’ESI-SBA.',
  },
  'applied-ai': {
    label: 'IA appliquée',
    title: 'Ingénierie en IA appliquée',
    statement: 'Je conçois des chaînes logicielles autour des modèles, de l’orchestration d’agents pour la gestion d’incidents à l’extraction structurée de texte en arabe soumise à un contrat de sortie strict.',
    description: 'Orchestration d’agents, LLM locaux, intégration de modèles et vision par ordinateur.',
  },
  research: {
    label: 'Recherche',
    title: 'Ingénierie de recherche',
    statement: 'Je m’intéresse au comportement d’apprentissage des modèles, à ce que mesurent réellement leurs métriques et à la reproductibilité des protocoles expérimentaux.',
    description: 'Recherche en parole silencieuse, apprentissage numérique, études d’architectures et évaluation depuis les principes de base.',
  },
  'software-spatial': {
    label: 'Jumeaux numériques & 3D',
    title: 'Jumeaux numériques et systèmes spatiaux',
    statement: 'Je travaille sur des jumeaux numériques industriels, de l’acquisition sur site par LiDAR et drone jusqu’au visualiseur web et au backend qui restituent le modèle après recalage et reconstruction.',
    description: 'Jumeaux numériques industriels, pipelines spatiaux, visualisation 3D et intégration backend.',
  },
};

export const profilesFr: readonly Profile[] = profiles.map(profile => ({
  ...profile,
  ...profilesFrBySlug[profile.slug],
  pdf: 'Youcef_Achouri_CV_Francais.pdf',
}));

export type SupportingSlug = 'panoriha-advanced' | 'clinical-consultation-workflow' | 'voice-tutoring-prototype';

const supportingFrBySlug: Record<SupportingSlug, SupportingProject> = {
  'voice-tutoring-prototype': {
    title: 'Prototype de tutorat vocal',
    description: 'Tuteur vocal conversationnel sous React Router v7 et Vapi (youcef-ach/LMS), accompagné d’une démo interactive déployée sur Vercel.',
    projectSlug: 'voice-tutoring-prototype',
    category: 'Logiciels d’IA appliquée',
  },
  'clinical-consultation-workflow': {
    title: 'Workflow de consultation clinique',
    description: 'Architecture et implémentation frontend d’une plateforme de consultation clinique, intégrant des formulaires configurables et des vues de dossiers avec l’API Django REST de l’équipe.',
    projectSlug: 'clinical-consultation-workflow',
    category: 'Logiciel métier',
  },
  'panoriha-advanced': {
    title: 'Panoriha 360 et Panoriha Advanced',
    description: 'Visite virtuelle 360° du campus réalisée en 2ᵉ année avec trépied Canon DSLR et Autopanogiga sur Supabase (panoriha), puis refondue sous NestJS, Prisma et MinIO (panoriha_advanced).',
    projectSlug: 'panoriha-advanced',
    category: 'Systèmes spatiaux web',
  },
};

function mapSupporting(items: readonly SupportingProject[]): readonly SupportingProject[] {
  return items.map(item => {
    const slug = item.projectSlug as SupportingSlug | undefined;
    return slug ? supportingFrBySlug[slug] : item;
  });
}

export const spatialWorkFr: readonly SupportingProject[] = mapSupporting(spatialWork);
export const appliedAiWorkFr: readonly SupportingProject[] = mapSupporting(appliedAiWork);

type ArchiveEntryFrTranslation = {
  readonly title: string;
  readonly scope: string;
  readonly stack?: string;
  readonly description: string;
};

type ArchiveGroupTranslation<G extends ArchiveGroupId> = {
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly items: Record<ArchiveItemTitle<G>, ArchiveEntryFrTranslation>;
};

const archiveTranslations: { [G in ArchiveGroupId]: ArchiveGroupTranslation<G> } = {
  'spatial-3d': {
    eyebrow: 'Axe 01 · 2024 – 2026',
    title: 'Informatique spatiale, vision 3D et WebGL interactif',
    summary: 'Évolution des premières scènes React Three Fiber et vitrines GLB/FBX vers le traitement de nuages de points E57 LiDAR, les modèles de fondation sémantiques, les pipelines de photogrammétrie et les jumeaux numériques industriels.',
    items: {
      'AzuridTwinUp · Industrial Digital Twin Platform': {
        title: 'AzuridTwinUp · Plateforme de jumeau numérique industriel',
        scope: 'Projet industriel · Plateforme privée',
        description: 'Développement des outils d’inspection d’AzuridTwinUp pour nuages de points issus de fichiers E57 et ressources 3D tuilées : navigation entre panoramas, annotations spatiales, mesures métriques et cartes d’altitude et de pente. Démonstration en direct au SITP à Alger en novembre 2026.',
      },
      'Virtual Staging on 3D LiDAR Scans': {
        title: 'Aménagement virtuel d’espaces numérisés en 3D',
        scope: 'Prototype de recherche · Démo en ligne',
        description: 'Intégration de Mask2Former et SAM préentraînés dans un pipeline de projection 2D-vers-3D. La démo sur logement réel Matterport (21 points de vue) présente le placement interactif, la maquette 3D, les occultations réelles et les sorties de segmentation.',
      },
      'Panoriha Advanced · Spatial Tour Platform': {
        title: 'Panoriha 360 et Panoriha Advanced · Visites spatiales',
        scope: 'Projet 2ᵉ année + Refonte NestJS v2 · Démo 360° live',
        stack: 'Autopanogiga · Canon EOS M50 · Three.js · GSAP · Supabase · NestJS · Prisma · MinIO',
        description: 'Né en projet pluridisciplinaire de 2ᵉ année (panoriha : clichés réflex sur trépied assemblés sous Autopanogiga et stockés dans Supabase, panoriha.vercel.app), puis évolué vers panoriha_advanced (NestJS + Prisma + MinIO). Visite complète du campus ESI-SBA auto-hébergée en 6 scènes.',
      },
      'Early 3D GIS and viewer prototypes': {
        title: 'Premiers prototypes SIG 3D et visualiseurs',
        scope: 'Privé / Base historique',
        description: 'Premiers visualiseurs Three.js et prototypes de coupes de terrain ayant servi de base à mes travaux sur AzuridTwinUp.',
      },
      'iPhone 15 Pro 3D Web Experience': {
        title: 'Expérience Web 3D iPhone 15 Pro',
        scope: 'Dépôt public',
        description: 'Implémentation d’une page produit interactive à partir d’une maquette fournie, suivie d’une analyse comparative avec le tutoriel d’origine. L’interface associe deux vues 3D à des contrôles de finition et de format.',
      },
      'Early Interactive 3D Developer Portfolio': {
        title: 'Premier portfolio développeur interactif en 3D',
        scope: 'Dépôt public · Déploiement Vercel',
        description: 'Mon précédent portfolio web 3D animant des personnages GLB/FBX personnalisés aux côtés de cartes interactives pour Sofi, E-commerce, ESI-SBA 360 Tour et Admin Dashboard.',
      },
      'Three-Fiber 3D Keyboard Study': {
        title: 'Étude de clavier 3D sous React Three Fiber',
        scope: 'Exploration privée',
        description: 'Exercice préliminaire en WebGL explorant la géométrie 3D des touches et les interactions au pointeur dans une scène navigateur.',
      },
    },
  },
  'ai-ml-data': {
    eyebrow: 'Axe 02 · 2024 – 2026',
    title: 'Recherche en IA, TAL, apprentissage par renforcement et fondements',
    summary: 'Des travaux universitaires de ML/DL et implémentations de zéro en NumPy/PyTorch jusqu’à l’adaptation de modèles auto-supervisés pour la parole, aux LLM contraints par schéma et aux systèmes multi-agents.',
    items: {
      'StethoSpeech Silent Speech Research Adaptation': {
        title: 'Adaptation de recherche StethoSpeech (parole silencieuse)',
        scope: 'Projet Deep Learning de 4ᵉ année · Code audité',
        description: 'Un Transformer de 19,7M de paramètres prédit les représentations HuBERT (couche 12) à partir d’un microphone de contact. Erreur absolue moyenne de 0,23171 sur 1 133 énoncés de test issus de locuteurs présents à l’entraînement. L’expérimentation FFT ultérieure a été interrompue.',
      },
      'Arabic Structured IE · PlanMilt DZ': {
        title: 'Extraction structurée en arabe · PlanMilt DZ',
        scope: 'Projet pluridisciplinaire de 4ᵉ année · Validateur public',
        description: 'Direction de l’équipe IA/SIG de 4ᵉ année. Le module public valide l’extraction structurée de texte arabe selon un JSON Schema. Les données du partenaire et les poids affinés restent privés.',
      },
      'Enterprise Operations Intelligence Hub': {
        title: 'Plateforme d’intelligence opérationnelle d’entreprise',
        scope: '3ᵉ place / 25 équipes (NCS Hack 3.0) · Dépôt public',
        description: 'Orchestrateur multi-agents StateGraph orientant les incidents entre les modules RH, Finance et Sécurité et réconciliant les recommandations contradictoires dans un mémo exécutif.',
      },
      'Deep Q-Learning Experiments (90 Archived Runs)': {
        title: 'Expériences en Deep Q-Learning (90 exécutions archivées)',
        scope: 'Étude académique · Dépôt public',
        description: 'Étude comparative sur 3 graines aléatoires entre DQN, Double DQN et réseaux Dueling avec vérification de traçabilité, présentation transparente des résultats négatifs et courbes d’évaluation gloutonne.',
      },
      'English–French translation models': {
        title: 'Modèles de traduction neuronale anglais–français',
        scope: 'Projet NLP de 4ᵉ année · Dépôt public',
        stack: 'PyTorch · BiLSTM · Attention de Bahdanau · Transformers · Gensim',
        description: 'Comparaison d’architectures récurrentes et Transformer en projet académique. Les modèles récurrents reposent sur des couches LSTM PyTorch. Le dépôt inclut le code personnalisé des projections d’attention et des masques.',
      },
      'Neural Network from Scratch in Pure NumPy': {
        title: 'Réseau de neurones implémenté de zéro en NumPy pur',
        scope: 'Dépôt public · 18 tests unitaires',
        stack: 'Python · NumPy · Rétropropagation analytique · Jacobienne Softmax',
        description: 'Classifieur MNIST à deux couches (784–128–10) écrit intégralement à la main avec vérification des gradients par différences finies (erreur < 6,2e-10) et référence reproductible sur 5 graines (91,62 % ± 0,23 pt).',
      },
      'Word2Vec CBOW & Skip-Gram from Scratch': {
        title: 'Word2Vec CBOW et Skip-Gram implémentés de zéro',
        scope: 'Dépôt public',
        stack: 'Python · Primitives PyTorch · NLTK · Dictionnaire Gensim',
        description: 'Générateur de fenêtres contextuelles respectant les frontières de phrases, couplé à l’entraînement de plongements 2D pour inspecter directement la géométrie sémantique.',
      },
      'NLP Preprocessing & Semantic Normalization (nlp-lab1)': {
        title: 'Prétraitement NLP et normalisation sémantique (nlp-lab1)',
        scope: 'TP NLP de 4ᵉ année · Dépôt public + pytest',
        stack: 'Python · NLTK · Tokenizer BERT Hugging Face · pytest',
        description: 'Pipeline modulaire de normalisation textuelle combinant développement des contractions, nettoyage par expressions régulières, lemmatisation, tokenisation par sous-mots BERT et tests unitaires sur le corpus Spooky Author.',
      },
      'Big Data Distributed Computing (MapReduce & Spark)': {
        title: 'Calcul distribué Big Data (MapReduce & Spark)',
        scope: 'Dépôt public · 9 tests en sous-processus',
        stack: 'Streaming Python · Java Hadoop MapReduce · Apache Spark · MLlib',
        description: 'Mappers/reducers Hadoop Streaming (comptage de mots, agrégation de ventes, regroupement d’anagrammes), tâches MapReduce Java sous Maven, notebooks PySpark et tests de cas limites en sous-processus.',
      },
      'Deep Learning CNN & Statistical ML Labs': {
        title: 'Travaux pratiques Deep Learning CNN et ML statistique',
        scope: 'Travaux universitaires · Public et local',
        stack: 'TensorFlow/Keras · Scikit-Learn · Pandas · OpenCV · Streamlit · Gradio',
        description: 'Travaux d’ingénierie à l’ESI-SBA : entraînement de CNN sur CIFAR-10 (deep_learning_lab_3), notebooks d’analyse factorielle et ACP, filtrage d’images en niveaux de gris avec OpenCV, paquets SEDS et exercices de modélisation/simulation.',
      },
    },
  },
  'fullstack-ui': {
    eyebrow: 'Axe 03 · 2023 – 2026',
    title: 'Plateformes full-stack et développement frontend',
    summary: 'Conception de plateformes collaboratives en équipe, implémentations indépendantes à partir de maquettes fournies et premières interfaces réactives.',
    items: {
      'Majara Community Frontend Platform (ACS)': {
        title: 'Plateforme frontend communautaire Majara (ACS)',
        scope: 'Organisation privée · 283 tests réussis',
        description: 'Architecture frontend séparant les contrats d’API TypeBox, les automates d’état d’authentification Ory Kratos sous XState et les routes chargées à la demande par univers (Discover, Base, Playground).',
      },
      'e-RCP Multidisciplinary Clinical Consultation Client': {
        title: 'Client de consultation clinique pluridisciplinaire e-RCP',
        scope: 'Organisation privée · Étude de cas',
        stack: 'React · JavaScript · API Django REST · Formulaires configurables',
        description: 'Responsable de l’architecture React couvrant les dossiers patients, les réunions de concertation pluridisciplinaires (RCP), la gestion documentaire et les formulaires médicaux pilotés par schémas dynamiques.',
      },
      'Tourvisto · Full-Stack AI Travel Planner': {
        title: 'Tourvisto · Planificateur de voyage IA full-stack',
        scope: 'Dépôt public · Connexion requise',
        description: 'Tableau de bord de voyage implémenté à partir d’une maquette fournie, suivi d’une comparaison avec le tutoriel. L’application s’appuie sur un backend Django REST pour la génération et le stockage d’itinéraires.',
      },
      'TranscribeFlow · Synchronized Media Transcription Platform': {
        title: 'TranscribeFlow · Plateforme de transcription média synchronisée',
        scope: 'Dépôt public · Application en ligne',
        description: 'Espace de transcription audio/vidéo doté d’un défilement interactif synchronisé au mot près, d’un renouvellement silencieux de JWT et d’une passerelle proxy Django ASGI isolée contre le CORS.',
      },
      'Enterprise Operations & Analytics Admin Dashboard': {
        title: 'Tableau de bord analytique et d’administration d’entreprise',
        scope: 'Dépôt public · Application en ligne',
        description: 'Tableau de bord React intégrant des graphiques et une navigation entre vues d’administration.',
      },
      'Hdeco · Luxury Interior & Furniture Showcase': {
        title: 'Hdeco · Vitrine de mobilier et de décoration intérieure',
        scope: 'Dépôt public',
        stack: 'React 19 · React Router v7 · Typographie personnalisée · Tests Node',
        description: 'Prototype réactif de catalogue de mobilier sous React avec routes de fiches produits et exemples de références.',
      },
      'LMS Educational Platform & Voice Tutoring Prototype': {
        title: 'Plateforme éducative LMS et prototype de tutorat vocal',
        scope: 'Dépôt privé (youcef-ach/LMS) · Vitrine Vercel en ligne',
        stack: 'React Router v7 · TypeScript · Vapi · Deepgram · ElevenLabs · Supabase · Clerk',
        description: 'Client de tutorat vocal IA reliant authentification Clerk, sessions Vapi, création de tuteurs et enregistrement Supabase—accompagné d’une vitrine interactive publique sur Vercel.',
      },
      'Django + React Full-Stack Auth & Multi-Tenant Starter': {
        title: 'Modèle de démarrage full-stack Django + React multi-locataires',
        scope: 'Dépôt public',
        description: 'Gabarit full-stack réutilisable combinant routes clientes protégées, rafraîchissement automatique des jetons JWT, sérialiseurs d’API Django et tests unitaires.',
      },
      'Ibtikar Tatawo3 · Volunteer Platform & Earlier Mobile Apps': {
        title: 'Ibtikar Tatawo3 · Plateforme de bénévolat et applications mobiles',
        scope: 'Équipe privée et explorations antérieures',
        description: 'Application multiplateforme de mobilisation de bénévoles (Ibtikar Tatawo3 en Flutter), ainsi que de premières expérimentations mobiles de diffusion en direct sous React Native (Expo).',
      },
      'Nike landing page and early CSS exercises': {
        title: 'Page produit Nike et premiers exercices CSS',
        scope: 'Dépôt public · Étude d’implémentation · Site en ligne',
        stack: 'React 18 · Tailwind CSS · HTML5 · Grilles réactives',
        description: 'Page Nike réalisée à partir d’une maquette fournie puis comparée au tutoriel, avec sélecteur de coloris et mise en page réactive. Autres exercices initiaux : vitrine de café et tableau de bord agricole.',
      },
    },
  },
};

export const archiveGroupsFr: readonly ArchiveGroup[] = archiveGroupsRaw.map(group => {
  const translatedGroup = archiveTranslations[group.id];
  return {
    id: group.id,
    eyebrow: translatedGroup.eyebrow,
    title: translatedGroup.title,
    summary: translatedGroup.summary,
    items: group.items.map((item): ArchiveEntry => {
      const tr = (translatedGroup.items as Record<string, ArchiveEntryFrTranslation>)[item.title];
      return {
        ...item,
        title: tr.title,
        scope: tr.scope,
        stack: tr.stack ?? item.stack,
        description: tr.description,
      };
    }),
  };
});
