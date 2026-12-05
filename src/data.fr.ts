import {
  awardsRaw,
  communityRaw,
  projectsRaw,
  type Award,
  type AwardImage,
  type CommunityImage,
  type CommunityStory,
  type Project,
  type ProjectSlug,
} from './data';

type ProjectFr = {
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly role: string;
  readonly stack?: readonly string[];
  readonly status: string;
  readonly liveUrlLabel?: string;
  readonly demoNote?: string;
  readonly exhibitionMedia?: {
    readonly ariaLabel: string;
    readonly heading: string;
    readonly description: string;
  };
  readonly evidenceImages?: readonly {
    readonly alt: string;
    readonly caption: string;
  }[];
  readonly lead: string;
  readonly context?: string;
  readonly problem: string;
  readonly decisions: readonly { readonly title: string; readonly body: string }[];
  readonly outcome: string;
  readonly limits: string;
  readonly facts: readonly { readonly label: string; readonly value: string }[];
};

const projectsFrBySlug: Record<ProjectSlug, ProjectFr> = {
  azuridtwinup: {
    category: 'Vision par ordinateur géométrique · Informatique spatiale',
    title: 'AzuridTwinUp',
    summary: 'Pipeline de traitement de jumeaux numériques industriels et visualiseur WebGL2 conçus de bout en bout : fusion de relevés LiDAR terrestres (550 stations) et de photogrammétrie par drone (images fixes et TIFF extraits de vidéos) en maillages tuilés, panoramas 360°, mesures et cartes SIG de terrain.',
    role: 'Directeur technique (CTO) et cofondateur d’Azurid · Architecture complète du pipeline et du visualiseur 3D/360°',
    status: 'Plateforme de jumeaux numériques industriels · Depuis mars 2026',
    exhibitionMedia: {
      ariaLabel: 'Extrait muet de 12 secondes au salon SITP montrant les échanges sur le stand d’Azurid et une démonstration en direct sur ordinateur portable',
      heading: 'Temps forts au salon SITP (12 secondes)',
      description: 'Séquence muette de 12 secondes filmée sur le stand d’Azurid au 21ᵉ Salon international des travaux publics (SITP, Alger, novembre 2026) : présentation aux visiteurs, échanges techniques et démonstration en direct sur ordinateur portable.',
    },
    evidenceImages: [
      {
        alt: 'Youcef Achouri assis sur le stand d’Azurid au SITP Alger en novembre 2026 à côté d’un écran affichant le modèle numérique de terrain 3D d’AzuridTwinUp et la bannière Azurid Prod',
        caption: 'Stand d’Azurid présentant le modèle de terrain 3D d’AzuridTwinUp et les couches SIG · SITP Alger, novembre 2026',
      },
      {
        alt: 'Youcef Achouri présentant AzuridTwinUp en direct sur un ordinateur portable devant des ingénieurs visiteurs sur le stand au SITP Alger',
        caption: 'Démonstration en direct sur ordinateur portable avec des ingénieurs visiteurs sur le stand · SITP Alger, novembre 2026',
      },
      {
        alt: 'Youcef Achouri et son cofondateur échangeant sur la plateforme de jumeaux numériques d’Azurid à côté de la bannière Azurid Prod au SITP Alger',
        caption: 'Présentation et échanges techniques près de la bannière Azurid Prod · SITP Alger, novembre 2026',
      },
      {
        alt: 'Youcef Achouri assis dans le hall d’exposition du 21ᵉ SITP devant le panneau officiel et le drapeau national algérien',
        caption: 'Hall d’exposition du 21ᵉ Salon international des travaux publics (SITP) · Alger, novembre 2026',
      },
    ],
    lead: 'En tant que directeur technique (CTO) et cofondateur d’Azurid, j’ai planifié, architecturé et implémenté le pipeline de traitement et le visualiseur navigateur en temps réel d’AzuridTwinUp. Ce travail couvre l’acquisition multicapteur sur sites pétroliers, usines industrielles et corridors routiers, la reconstruction photogrammétrique et l’extraction vidéo-TIFF dédiée, la réconciliation des repères de coordonnées, le rendu GPU par cubemaps et cartes de profondeur en WebGL2, ainsi que la séparation explicite entre maillages visuels et référentiels métriques vérifiés.',
    context: 'Les acquisitions industrielles couvrent le LiDAR terrestre Matterport Pro3 (550 stations sur El-Merk 02 ; 10 stations sur Four-Intérieur) et des blocs de photogrammétrie aérienne et terrestre de plusieurs milliers d’images (2 386 photos fixes + 945 TIFF vidéo sur FIAT ; 2 044 entrées mixtes sur corridor routier).',
    problem: 'Transformer des relevés physiques et des images par drone en outils d’inspection fiables dans un navigateur échoue dès que l’alignement multivues, les conventions de coordonnées, le budget mémoire GPU et l’autorité des mesures restent implicites.',
    decisions: [
      {
        title: 'Isoler les a priori photogrammétriques de la reconstruction visuelle',
        body: 'L’extraction vidéo-vers-TIFF dédiée (dji_pipeline.py) sépare les niveaux de zoom variable et les groupes d’étalonnage photo/vidéo tout en retenant l’altitude relative de décollage et les a priori grossiers de nacelle.',
      },
      {
        title: 'Préserver l’orientation exacte entre E57 Z-up et shaders WebGL2',
        body: 'Les permutations sans perte de cubemap (Set A), les vérifications géométriques d’emprise et de quaternions à l’étape D ainsi que les matrices de rotation inverses transposées alignent les panoramas terrestres et les bulles de profondeur uint16 compactées RG sur la géométrie MatterPak.',
      },
      {
        title: 'Quantifier les goulots d’encodage, de géométrie et des shaders Mali-G52',
        body: 'Les builds de production montrent que l’encodage KTX2 (étape I) représente 66 à 75 % du temps total, que Meshopt réduit la géométrie LOD1 de 88 à 92 %, et le profilage sur OPPO Mali-G52 MC2 a isolé un surcoût de ~81 ms dû à la copie par valeur d’un tableau d’uniformes dans le shader fragment.',
      },
    ],
    outcome: 'Validation de builds complets allant d’un site industriel de 550 stations (56 100 tuiles KTX2, paquet de 6 010,99 Mo, 7,42 h de calcul) à une inspection de four de 10 stations (1 020 tuiles, 128,81 Mo, 798,2 s de pipeline), avec démonstrations interactives sur ordinateur et sur OPPO A38.',
    limits: 'Les points d’appui au sol (GCP) levés topographiquement et les points de contrôle indépendants restent absents sur les scènes de démonstration présentées ; les lectures non étalonnées dans le visualiseur sont explicitement signalées comme unités indicatives du modèle tant qu’elles ne sont pas rattachées à un référentiel vérifié.',
    facts: [
      { label: 'Plus grand relevé LiDAR', value: '550 stations · 56 100 tuiles KTX2' },
      { label: 'Compression géométrique', value: '88–92 % sur GLB (Meshopt + KTX2)' },
      { label: 'Ingestion photogrammétrique', value: '3 331 images FIAT & 2 044 route' },
      { label: 'Audit GPU mobile', value: '+81 ms isolés (copie shader Mali-G52)' },
    ],
  },
  'stethospeech-silent-speech': {
    category: 'Recherche en apprentissage profond et signaux biologiques',
    title: 'Adaptation de recherche StethoSpeech',
    summary: 'Adaptation sous PyTorch des travaux StethoSpeech : projection de murmures non audibles (NAM) captés par microphone de contact vers des représentations auto-supervisées HuBERT à 768 dimensions à l’aide d’un encodeur Transformer de 19,7M de paramètres. Évalué sur 1 133 énoncés réservés.',
    role: 'Projet académique · Adaptation du modèle, entraînement et évaluation',
    status: 'Projet Deep Learning de 4ᵉ année · ESI-SBA · 2026',
    evidenceImages: [
      {
        alt: 'Architecture encodeur Transformer à 6 couches (Phase 4A) prédisant des représentations HuBERT à 768 dimensions (19,7M de paramètres, MAE de 0,23171 en test)',
        caption: 'Architecture de référence Phase 4A · 19,7M de paramètres · MAE de 0,23171 sur 1 133 énoncés de test',
      },
      {
        alt: 'Architecture expérimentale Feed-Forward Transformer dérivée de FastSpeech2 (Phase 4B) alimentant le vocodeur Unit HiFi-GAN de Meta AI',
        caption: 'Architecture expérimentale FFT (Phase 4B) et chaîne vocodeur Unit HiFi-GAN · tête de projection CTC découplée de la perte exécutée',
      },
    ],
    lead: 'Réalisé dans le cadre d’un projet de Deep Learning de 4ᵉ année à l’ESI-SBA, ce travail adapte le cadre de correspondance de représentations auto-supervisées de StethoSpeech (Shah et al., IMWUT 2024). J’ai conçu et entraîné un encodeur Transformer de 19,7M de paramètres traduisant des murmures non audibles (NAM) enregistrés par microphone de contact sur le cou vers des représentations acoustiques continues de la couche 12 de HuBERT Base figé (768 dimensions).',
    context: 'Le murmure non audible (NAM) capte les mouvements articulatoires de la parole silencieuse via un microphone de contact posé sur le cou, contournant la dégradation acoustique aérienne. Plutôt que de prédire directement la forme d’onde brute à partir de signaux biologiques bruités, les approches récentes projettent ces signaux vers des représentations auto-supervisées (HuBERT). Les cibles sont extraites d’audios de synthèse vocale (TTS) alignés sur les transcriptions sur 11 323 paires appariées.',
    problem: 'Les enregistrements de murmure présentent un faible rapport signal/bruit, une atténuation acoustique et une dérive temporelle marquée par rapport à la parole aérienne. L’optimisation directe d’un vocodeur audio est instable. L’enjeu est d’apprendre une correspondance non linéaire stable du signal capteur brut vers l’espace latent acoustique (HuBERT) tout en gérant les écarts de longueur de séquence et en établissant un protocole d’évaluation transparent.',
    decisions: [
      {
        title: 'Extraire les représentations appariées avec HuBERT Base figé',
        body: 'Extraction des vecteurs de la couche 12 à la fois sur les signaux NAM et sur l’audio cible généré par TTS via HuBERT Base figé (768 dimensions). Un encodeur Transformer prédit la séquence cible. Une interpolation linéaire aligne le nombre de trames prédites et cibles pour calculer une perte L1 masquée centrée sur l’alignement des représentations latentes.',
      },
      {
        title: 'Entraîner un encodeur Transformer de 19,7M de paramètres',
        body: 'L’architecture de référence utilise un encodeur Transformer à 6 couches (d_model=512, 8 têtes d’attention, FFN 2048, dropout 0,1) avec projections linéaires d’entrée/sortie entre 768 et 512 dimensions. L’entraînement a duré 45 époques sous perte L1 masquée avec AdamW (taux 1e-4, lot de 32), écrêtage de gradient à norme 1,0 et ReduceLROnPlateau. Le meilleur point de contrôle a été retenu à l’époque 35 selon la validation.',
      },
      {
        title: 'Évaluation sur des énoncés de locuteurs connus',
        body: 'Le jeu de données réunit 11 323 paires d’enregistrements de murmures et d’énoncés synthétiques cibles. J’ai réservé 1 133 énoncés pour le test, issus de locuteurs également présents à l’entraînement, et mesuré l’erreur absolue moyenne (MAE) entre représentations prédites et cibles.',
      },
    ],
    outcome: 'Le Transformer de 19,7M de paramètres obtient une erreur absolue moyenne (MAE) de 0,23171 sur les 1 133 énoncés réservés issus de locuteurs présents à l’entraînement, en prenant comme cibles les vecteurs HuBERT (couche 12) extraits de la synthèse vocale.',
    limits: 'L’exécution ultérieure de l’architecture FFT a été interrompue et sa tête CTC n’a pas été entraînée. Les poids du modèle de référence initial ont expiré ; les résultats archivés décrivent cette exécution. L’intelligibilité vocale synthétisée à partir des représentations prédites et la généralisation à des locuteurs inconnus restent à évaluer.',
    facts: [
      { label: 'MAE sur les traits', value: '0,23171' },
      { label: 'Énoncés de test', value: '1 133' },
      { label: 'Paramètres', value: '19,7M' },
      { label: 'Architecture', value: 'Encodeur 6 couches (d=512, 8 têtes, FFN 2048)' },
      { label: 'Entraînement', value: 'AdamW (LR 1e-4, lot 32, clip 1,0)' },
      { label: 'Fonction de perte', value: 'L1 masquée (MAE)' },
      { label: 'Époques', value: '45 (meilleure : 35)' },
      { label: 'Paires appariées', value: '11 323' },
      { label: 'Dimension latente', value: '768 (HuBERT Base L12)' },
    ],
  },
  'webgpu-spatial-engine': {
    category: 'IA spatiale et compréhension de scènes 3D',
    title: 'Aménagement virtuel d’espaces numérisés en 3D',
    summary: 'Pipeline de traitement E57 et visualiseur Babylon.js interactif déployé sur une habitation résidentielle réelle (21 points de vue Matterport Pro3), avec maquette 3D, occultations en profondeur et sortie réelle de Mask2Former + SAM.',
    role: 'Implémentation du pipeline de traitement, intégration des modèles préentraînés et développement du visualiseur',
    stack: ['LiDAR Matterport Pro3', 'E57', 'Mask2Former', 'SAM', 'PyTorch', 'Babylon.js', 'WebGPU', 'Python', 'FastAPI'],
    status: 'Prototype de recherche · 2026 · Démo interactive sur logement réel',
    demoNote: 'Visite 360° temps réel sur 21 points de vue d’une maison réelle, mode maquette 3D et placement de mobilier avec occultations.',
    evidenceImages: [
      {
        alt: 'Fauteuil virtuel orange traversant et découpé exactement selon le plan du mur réel au point de vue 047 grâce au maillage de profondeur proxy_shell.glb',
        caption: 'Occultation par tampon de profondeur au point de vue 047 · découpe exacte par le mur du salon réel',
      },
      {
        alt: 'Vue maquette 3D texturée du logement complet à deux niveaux avec mini-plan F0 interactif montrant les 21 nœuds de navigation',
        caption: 'Mode maquette 3D du logement complet · maillage Z-up et mini-plan synchronisé sur 5 pièces',
      },
      {
        alt: 'Carte vue de dessus des plans horizontaux segmentés et des 21 positions de scan LiDAR réparties dans les cinq pièces',
        caption: 'Diagnostic top-down des plans détectés et des 21 positions de capture Matterport Pro3',
      },
      {
        alt: 'Empreinte géométrique multi-pièces proxy_shell extraite séparant les cinq zones et passages de portes pour la navigation',
        caption: 'Enveloppe proxy 2D/3D générée pour les 5 pièces · gestion des transitions de portes et de la profondeur',
      },
    ],
    lead: 'J’ai développé un pipeline projetant les étiquettes sémantiques de faces panoramiques sur la géométrie métrique issue du scanner. Le visualiseur Babylon.js en ligne charge directement un relevé résidentiel Matterport Pro3 réel (21 panoramas répartis sur 5 pièces) avec mode maquette 3D, mini-plan et placement interactif de mobilier.',
    context: 'Les relevés E57 regroupent nuages de points, poses du scanner et panoramas cubiques. Le pipeline unifie ces entrées dans un repère métrique unique, génère le graphe de navigation (21 nœuds, 51 arêtes dont 4 passages de portes) ainsi que l’enveloppe d’occultation proxy_shell.glb, puis exécute la segmentation d’image hors ligne.',
    problem: 'Un rayon traversant une porte ouverte risque de frapper le mur du fond, plaçant l’étiquette de porte dans la pièce adjacente. Le visualiseur doit également exploiter une géométrie d’avant-plan fidèle pour occulter le mobilier virtuel derrière les cloisons réelles lorsque la caméra pivote ou change de point de vue.',
    decisions: [
      {
        title: 'Maintenir un repère métrique unique entre modalités',
        body: 'Les poses caméra et le maillage du scanner sont alignés dès l’ingestion vers le repère du visualiseur. Panoramas cubiques, enveloppe architecturale, maquette 3D texturée, éclairage environnemental (IBL) et mobilier virtuel partagent ainsi la même échelle métrique.',
      },
      {
        title: 'Amorcer SAM à partir des étiquettes sémantiques',
        body: 'Les classes ADE20K de Mask2Former préentraîné sont regroupées en sept catégories structurelles. Les boîtes englobantes des régions sélectionnées servent d’amorces à SAM ViT-B, retenant les propositions atteignant le seuil d’IoU de 0,30 (8 propositions acceptées sur 9 sur la face réelle du point de vue 048, modifiant 2 907 pixels autour des fenêtres et portes vitrées).',
      },
      {
        title: 'Vérifier les ouvertures par lancer de rayons 3D et profondeur',
        body: 'Le rayon caméra est intersecté avec le plan du mur candidat et la carte de profondeur rejette toute ouverture masquée par une géométrie plus proche. Dans le test de non-régression sur porte ouverte, le plan du mur est à 3 m et le rayon traversant frappe une paroi à 5 m : les échantillons restent contraints au premier mur.',
      },
      {
        title: 'Composer les panoramas avec maquette 3D et occultation en profondeur',
        body: 'Le maillage proxy_shell.glb (19 Ko) alimente le tampon de profondeur du panorama 360° tandis que la scène texturée complète permet de basculer vers la vue maquette 3D. Le fauteuil virtuel est ainsi découpé avec précision par les murs réels sans exposer de géométrie brute devant les photos.',
      },
    ],
    outcome: 'La démo publique exploite directement les 21 captures Matterport Pro3 et les 5 pièces du logement réel, avec navigation inter-pièces fluide, maquette 3D texturée, éclairage IBL et occultation réelle par les murs. Sur la face réelle du salon (point de vue 048, face ny), 8 propositions SAM sur 9 dépassent le seuil d’IoU de 0,30 et 2 907 pixels sur 409 600 sont affinés.',
    limits: 'Le mobilier déjà présent dans les panoramas Matterport et le maillage proxy n’est pas supprimé : vider les zones occupées nécessiterait un travail supplémentaire d’inpainting panoramique cohérent en 3D et de nettoyage du maillage qui n’a pas été mené, si bien que les objets virtuels sont placés sur les surfaces libres. Par ailleurs, le seuil d’IoU compare deux sorties de modèles préentraînés plutôt que des masques annotés à la main, les textures de démonstration web sont compressées à 1024 px par face et le fauteuil inséré reste un modèle GLB léger.',
    facts: [
      { label: 'Scène réelle en ligne', value: '21 points de vue · 5 pièces Matterport Pro3' },
      { label: 'Graphe de navigation', value: '21 nœuds · 51 arêtes (4 portes, 47 intra-pièce)' },
      { label: 'Modèles de vision', value: 'Mask2Former (Swin-T) + SAM (ViT-B)' },
      { label: 'Propositions acceptées (048)', value: '8 sur 9 (seuil IoU 0,30)' },
      { label: 'Pixels affinés par SAM (048)', value: '2 907 / 409 600 pixels' },
      { label: 'Occlusions temps réel', value: 'proxy_shell.glb + tampon de profondeur WebGL2' },
    ],
  },
  'operations-intelligence-hub': {
    category: 'Orchestration d’agents',
    title: 'Plateforme d’intelligence opérationnelle d’entreprise',
    summary: 'Pour l’équipe Spooka au NCS Hack 3.0, j’ai implémenté un graphe LangGraph routant chaque incident vers les départements concernés et réconciliant leurs recommandations. Notre équipe a obtenu la 3ᵉ place sur 25.',
    role: 'Architecte d’agents IA et responsable de l’orchestration',
    status: 'NCS Hack 3.0 (3ᵉ place sur 25 équipes) · Juin 2026',
    lead: 'Au sein d’une équipe de 4 ingénieurs, j’ai conçu et implémenté l’orchestration multi-agents de la plateforme d’intelligence opérationnelle d’entreprise. Développé en amont et adapté au défi NCS Hack 3.0, le système a remporté la 3ᵉ place parmi 25 équipes. J’ai conçu l’automate LangGraph, le routage conditionnel par département, le moteur de synthèse et le mode d’exécution déterministe.',
    context: 'Les incidents en entreprise touchent rarement un seul service : une crise opérationnelle concerne simultanément les politiques RH, Finance et Sécurité. La plateforme coordonne des agents spécialisés par domaine, analyse l’impact transversal et arbitre les divergences avant l’escalade vers la direction.',
    problem: 'Un même incident mobilise plusieurs départements à la fois. Chaque agent métier doit recevoir le contexte utile pour répondre de façon autonome, et le décideur doit disposer d’un mémo consolidé exposant les actions recommandées et signalant explicitement les conflits.',
    decisions: [
      {
        title: 'Router les incidents via un graphe d’états LangGraph',
        body: 'J’ai bâti un StateGraph avec routage conditionnel vers les modules RH, Finance et Sécurité. Les branches activées reçoivent un état structuré et convergent avant la phase de réconciliation, rendant les responsabilités et transitions directement inspectables.',
      },
      {
        title: 'Réconcilier les propositions contradictoires avant la synthèse',
        body: 'Un nœud de réconciliation rassemble les avis des départements, détecte les recommandations incompatibles (par exemple une action validée par les RH mais bloquée par la Sécurité) et génère un mémo exécutif structuré exposant la décision retenue et l’argumentaire de chaque pôle.',
      },
      {
        title: 'Rendre le workflow inspectable sans clé d’API',
        body: 'J’ai ajouté un mode déterministe simulé en parallèle du chemin appuyé sur Claude. Ce mode utilise des jeux de données de test pour exécuter exactement la même topologie de graphe, permettant de tracer l’exécution, d’inspecter les états intermédiaires et de lancer les tests sans appeler un LLM externe.',
      },
    ],
    outcome: 'L’équipe Spooka s’est classée 3ᵉ sur 25 équipes. Le dépôt public comprend trois scénarios déterministes et deux tests. Dans le scénario fournisseur, le mémo final consigne le désaccord entre départements et justifie la mesure recommandée.',
    limits: 'Les exemples publics reposent sur des incidents et adaptateurs simulés. Ils démontrent le routage et la réconciliation sur ces scénarios de test, sans mesurer la fiabilité d’un modèle réel en situation critique d’entreprise.',
    facts: [
      { label: 'Classement', value: '3ᵉ place sur 25 équipes' },
      { label: 'Événement', value: 'NCS Hack 3.0' },
      { label: 'Mon rôle', value: 'Orchestration d’agents' },
      { label: 'Taille de l’équipe', value: '4' },
    ],
    evidenceImages: [
      {
        alt: 'Le tableau de bord simulé recommande de bloquer une action fournisseur jusqu’à levée d’une objection contraignante, avec prochaines étapes par département.',
        caption: 'Mémo exécutif issu du scénario synthétique de conflit fournisseur · Exécution locale simulée',
      },
      {
        alt: 'L’équipe Spooka avec son trophée de troisième place au NCS Hack',
        caption: 'Équipe Spooka · NCS Hack 3.0, juin 2026',
      },
    ],
  },
  'arabic-structured-ie': {
    category: 'TAL appliqué et LLM',
    title: 'Extraction structurée d’informations en arabe',
    summary: 'Développé dans le cadre du projet pluridisciplinaire de 4ᵉ année avec un partenaire institutionnel : plateforme SIG convertissant des instructions opérationnelles en arabe en couches cartographiques structurées, avec extraction locale Qwen 2.5 7B et validation récursive JSON Schema Draft-07.',
    role: 'Chef de projet et responsable IA/SIG · Développeur du module',
    status: 'Projet pluridisciplinaire de 4ᵉ année · Partenaire institutionnel · Fév.–mai 2026',
    evidenceImages: [
      {
        alt: 'Carte SIG tactique en arabe (RTL) de PlanMilt DZ centrée sur un secteur synthétique de Sidi Bel Abbès avec symbologie OTAN APP-6',
        caption: 'Canevas SIG tactique RTL en arabe de PlanMilt DZ avec symbologie OTAN APP-6 (scénario synthétique à Sidi Bel Abbès)',
      },
      {
        alt: 'Fenêtre de saisie de commandes en arabe pour le LLM exécutant l’extraction structurée sur des scénarios synthétiques',
        caption: 'Panneau de commande en arabe alimentant l’extraction structurée locale par Qwen 2.5 7B',
      },
      {
        alt: 'Entités JSON validées affichées sur la carte SIG synthétique',
        caption: 'Entités validées selon le schéma Draft-07 rendues automatiquement sur les couches cartographiques',
      },
    ],
    lead: 'Pour le projet pluridisciplinaire de 4ᵉ année à l’ESI-SBA (février–mai 2026), j’ai coordonné l’équipe pluridisciplinaire aux côtés d’un partenaire institutionnel — répartition et suivi des tâches entre les sous-équipes IA et SIG — afin de livrer une plateforme SIG d’aide à la décision traduisant des instructions en arabe en couches cartographiques. Sur le plan technique, j’ai affiné Qwen 2.5 7B par LoRA sur le poste GPU 24 Go du partenaire avec des données confidentielles et développé le module autonome d’extraction Ollama doté d’un validateur récursif JSON Schema Draft-07.',
    context: 'PlanMilt DZ a été conçu en collaboration avec un partenaire institutionnel. Après des visites sur site, le partenaire a mis à disposition une station GPU de 24 Go de VRAM pour le fine-tuning LoRA sur des corpus arabes propriétaires (ces poids et données confidentiels restent la propriété de l’institution). Mon dépôt public isole le module d’extraction reliant les instructions en langage naturel aux couches SIG via une inférence locale Ollama et un contrat JSON Schema Draft-07 récursif (3 classes d’entités de premier niveau, 6 niveaux hiérarchiques d’unités et 4 classes d’affiliation).',
    problem: 'Des instructions opérationnelles en arabe sont lisibles par un opérateur mais difficiles à transformer en entrées applicatives déterministes. Un modèle de langue peut proposer une structure, mais sa sortie peut contenir du JSON invalide, omettre des champs obligatoires ou produire des types inattendus. L’application exige un contrat strict rejetant toute structure non conforme avant la logique métier SIG.',
    decisions: [
      {
        title: 'Affiner par LoRA et inférer localement avec Qwen 2.5 7B',
        body: 'L’équipe a affiné Qwen 2.5 7B par LoRA sur le GPU 24 Go du partenaire à partir de données métier confidentielles. Le module Python interroge le modèle via Ollama avec des prompts hiérarchiques spécialisés et des contraintes de sortie structurée. L’exécution locale garantit qu’aucune donnée confidentielle ne quitte l’infrastructure institutionnelle.',
      },
      {
        title: 'Imposer la structure par JSON Schema (Draft-07)',
        body: 'J’ai défini un JSON Schema Draft-07 spécifiant trois types d’entités racines (areas_of_operation, tactical_lines, forces) avec une définition récursive military_unit couvrant six échelons hiérarchiques (bataillon, compagnie, section, groupe, véhicule, arme lourde) et quatre affiliations (ami, ennemi, neutre, inconnu). Chaque unité porte des coordonnées optionnelles, des tâches et des sous-unités imbriquées. Le parseur exécute json.loads puis valide l’objet via Draft7Validator ; toute structure invalide est rejetée avant consommation.',
      },
      {
        title: 'Rendre le sous-système inspectable indépendamment',
        body: 'Le dépôt public contient l’extracteur autonome, le schéma complet, des entrées synthétiques en arabe et une suite de 8 tests, permettant d’évaluer le mécanisme sans accès à l’application privée de l’équipe.',
      },
    ],
    outcome: 'L’extracteur garantit la validité structurelle en rejetant les sorties mal formées ou incomplètes par rapport au schéma Draft-07. Le dépôt public fournit le schéma, les gabarits de prompts, des exemples synthétiques en arabe et les tests vérifiant ce comportement.',
    limits: 'La validation par schéma contrôle la conformité structurelle d’une réponse ; elle ne garantit pas la justesse sémantique de l’interprétation de l’instruction en arabe. Aucun benchmark quantitatif d’extraction (F1, précision, rappel) n’a été exécuté. L’application SIG intégrée reste privée.',
    facts: [
      { label: 'Inférence', value: 'Locale (Ollama)' },
      { label: 'Contrat de sortie', value: 'JSON Schema Draft-07' },
      { label: 'Modèle', value: 'Qwen 2.5 7B' },
      { label: 'Entités du schéma', value: '3 racines, 6 niveaux hiérarchiques' },
      { label: 'Validation', value: 'Deux étapes (syntaxe + schéma)' },
      { label: 'Tests publics', value: '8' },
    ],
  },
  'numpy-mlp-from-scratch': {
    category: 'Fondements du machine learning',
    title: 'Réseau de neurones implémenté de zéro en NumPy',
    summary: 'Classifieur MNIST à deux couches avec boucle d’entraînement en NumPy, rétropropagation analytique et évaluation sur cinq graines aléatoires.',
    role: 'Implémentation et évaluation indépendantes',
    status: 'Code public',
    evidenceImages: [
      {
        alt: 'Courbes de perte d’entraînement et de validation du perceptron multicouche NumPy pur (3,80 à 1,67) et progression de la précision de validation de 12,60 % à 92,32 % sur 10 époques MNIST',
        caption: 'Exécution enregistrée de main.ipynb · convergence 784 → 128 → 10 sur 10 époques face à la référence sur 5 graines (91,62 % ± 0,23 pt)',
      },
    ],
    lead: 'J’ai implémenté de zéro en NumPy les passes avant et arrière d’un classifieur de chiffres manuscrits. Pour vérifier les dérivées, j’ai comparé les gradients analytiques issus de la rétropropagation aux différences finies avant l’entraînement sur MNIST.',
    context: 'Le réseau projette 784 pixels d’entrée à travers 128 unités ReLU vers 10 classes. L’entraînement utilise la descente de gradient stochastique par mini-lots pendant 10 époques avec un taux d’apprentissage de 0,01 et des lots de 64 exemples.',
    problem: 'La perte d’entraînement peut décroître même lorsque le calcul d’un gradient comporte une légère erreur. Je voulais une vérification numérique exacte de chaque gradient et une mesure répétable de la sensibilité du score de test à l’initialisation aléatoire.',
    decisions: [
      {
        title: 'Vectoriser manuellement la passe avant en NumPy',
        body: 'Le modèle traite les mini-lots sous forme de matrices 2D. Les transformations affines (Z₁ = X·W₁, Z₂ = A₁·W₂), l’activation ReLU élément par élément et le softmax numériquement stabilisé sont implémentés de zéro avec des primitives NumPy, sans raccourci de framework.',
      },
      {
        title: 'Dériver la rétropropagation analytique à la main',
        body: 'Sans différenciation automatique (torch.autograd), j’ai dérivé les gradients analytiques exacts par calcul différentiel matriciel : dW₂ = (A₁ᵀ·dZ₂) / m et dW₁ = (Xᵀ·dZ₁) / m, avec dZ₁ = (dZ₂·W₂ᵀ) ⊙ (Z₁ > 0). La vérification par différences finies centrées donne une erreur relative inférieure à 6,2e-10.',
      },
      {
        title: 'Documenter le protocole d’évaluation',
        body: 'La référence publique sépare apprentissage (50k), validation (10k) et test (10k). Graines, taux d’apprentissage, taille de lot et nombre exact d’images consommées sont documentés dans le README : les 9 984 images évaluées (sur 10 000) résultent de la troncature du dernier mini-lot incomplet.',
      },
    ],
    outcome: 'La référence NumPy implémentée de zéro atteint une précision moyenne en test de 91,62 % avec un écart-type de 0,23 point de pourcentage sur cinq graines aléatoires (9 984 images MNIST). Le dépôt inclut 18 tests unitaires vérifiant les dimensions matricielles, l’exactitude des gradients et la boucle d’entraînement.',
    limits: 'Les cinq exécutions portent sur le même découpage de test ; leur dispersion mesure uniquement la variance liée à la graine d’entraînement. La boucle par lots traite 9 984 exemples de test et ignore les 16 derniers.',
    facts: [
      { label: 'Implémentation', value: 'NumPy et rétropropagation analytique' },
      { label: 'Précision moyenne (5 graines)', value: '91,62 % ± 0,23 pt' },
      { label: 'Architecture', value: '784 → 128 → 10' },
      { label: 'Optimiseur', value: 'SGD mini-lots (LR 0,01, lot 64)' },
      { label: 'Images de test évaluées', value: '9 984' },
      { label: 'Tests unitaires', value: '18' },
    ],
  },
  'english-french-translation': {
    category: 'TAL et fondements des Transformers',
    title: 'Modèles de traduction neuronale anglais–français',
    summary: 'Quatre architectures PyTorch implémentées de zéro (sans nn.Transformer) — étude comparative des limites et de l’évolution depuis BiLSTM vers l’attention de Bahdanau et les Transformers causaux / à attention croisée sur 239 189 paires.',
    role: 'Implémentation de zéro des modèles et analyse comparative des compromis',
    stack: ['PyTorch', 'Mécanismes d’attention', 'Transformers', 'LSTM', 'Gensim', 'Python'],
    status: 'Projet NLP de 4ᵉ année · ESI-SBA · Code public',
    evidenceImages: [
      {
        alt: 'Courbe de perte moyenne par époque du modèle BiLSTM avec attention de Bahdanau (10,80 à 1,47 sur 5 époques) et pertes finales enregistrées des variantes Transformer',
        caption: 'Journaux des notebooks exécutés · perte BiLSTM + attention de Bahdanau (époques 0–4) et pertes finales mesurées des variantes Transformer',
      },
    ],
    lead: 'Dans le cadre d’un projet NLP de 4ᵉ année à l’ESI-SBA, j’ai implémenté de zéro sous PyTorch quatre architectures de traduction et analysé leurs modes de défaillance et leur évolution : d’un encodeur-décodeur nn.LSTM à vecteur de contexte fixe jusqu’à l’attention d’alignement de Bahdanau, puis aux Transformers décodeur-seul et encodeur-décodeur.',
    context: 'Le corpus Tatoeba anglais–français (fra.txt, ~34,5 Mo, 239 189 paires de phrases) sert de jeu de référence. La tokenisation au niveau du mot repose sur Gensim avec séparation explicite de la ponctuation et un vocabulaire de 49 654 mots construit sur l’ensemble du corpus, ancré par les jetons spéciaux PAD, SOS, EOS et UNK.',
    problem: 'Comprendre concrètement l’information accessible au décodeur à chaque pas de temps, l’apport de l’attention sur la fenêtre contextuelle, et l’effet exact des masques de remplissage (padding) et des masques causaux sur le calcul.',
    decisions: [
      {
        title: 'Construire une référence récurrente avec nn.LSTM',
        body: 'Le premier notebook implémente un encodeur LSTM bidirectionnel (dimension cachée 256) sur séquences compactées et un décodeur LSTM unidirectionnel (dimension 512) initialisé par concaténation des états avant et arrière de l’encodeur, avec précision mixte FP16 et écrêtage de gradient — mettant en évidence le goulot d’étranglement du vecteur fixe unique.',
      },
      {
        title: 'Ajouter l’attention au décodeur récurrent',
        body: 'Le modèle calcule les scores d’alignement entre états décodeur et encodeur en masquant le padding source avant le softmax. À chaque pas de décodage, le vecteur de contexte pondéré est combiné à l’entrée du décodeur.',
      },
      {
        title: 'Implémenter l’attention multi-têtes et les masques des Transformers',
        body: 'Les projections d’attention, les masques causaux et l’attention croisée ont été codés directement sous PyTorch avec vérification des tenseurs et des masques. Dans l’architecture encodeur-décodeur, chaque couche du décodeur consulte les jetons cibles précédents ainsi que la représentation source avant la prédiction du mot suivant.',
      },
    ],
    outcome: 'Les notebooks incluent des tests de vérification des mises à jour sur petits lots, validant la mécanique des tenseurs et des masques. Une évaluation sur jeu de test réservé resterait nécessaire pour quantifier la qualité de traduction.',
    limits: 'Les notebooks emploient une tokenisation par mots. Le corpus complet n’a pas été entraîné jusqu’à convergence et aucun score BLEU sur jeu réservé n’a été calculé.',
    facts: [
      { label: 'Implémentation', value: 'Couches récurrentes nn.LSTM et attention personnalisée' },
      { label: 'Architectures', value: '4 (BiLSTM, +Attention, Décodeur seul, Transformer Enc-Déc)' },
      { label: 'Corpus', value: 'Tatoeba EN–FR (239 189 paires)' },
      { label: 'Vocabulaire', value: '49 654 mots' },
      { label: 'Framework', value: 'PyTorch' },
    ],
  },
  'word2vec-from-scratch': {
    category: 'Fondements du machine learning',
    title: 'Word2Vec implémenté de zéro',
    summary: 'Notebook PyTorch comparant les objectifs CBOW et Skip-gram sur un petit corpus. Les plongements sont volontairement de dimension 2 afin de tracer directement les coordonnées des mots.',
    role: 'Implémentation des fenêtres d’entraînement et des deux objectifs',
    status: 'Code public',
    evidenceImages: [
      {
        alt: 'Coordonnées 2D initiales non entraînées du vocabulaire complet dispersées autour de [-2,5 ; 2,2] avant optimisation CBOW',
        caption: 'Plongements 2D initiaux (époque 0) · initialisation aléatoire avant optimisation CBOW',
      },
      {
        alt: 'Plongements 2D CBOW entraînés étendus sur [-12 ; 11] après 200 époques sous PyTorch',
        caption: 'Géométrie des plongements CBOW après 200 époques (perte 4,2421 → 1,3810)',
      },
      {
        alt: 'Plongements 2D Skip-gram entraînés étendus sur [-10,5 ; 11,5] après 200 époques sous PyTorch',
        caption: 'Géométrie des plongements Skip-Gram après 200 époques (perte 4,3066 → 2,8083)',
      },
    ],
    lead: 'J’ai implémenté de zéro sous PyTorch la génération de fenêtres contextuelles respectant les phrases ainsi que les objectifs CBOW et Skip-gram, avec NLTK pour la tokenisation, Gensim pour le vocabulaire et des plongements en deux dimensions pour inspecter directement la position géométrique des mots.',
    problem: 'CBOW prédit un mot central à partir de son voisinage, tandis que Skip-gram prédit les voisins à partir du mot central. Je voulais suivre étape par étape comment une même phrase engendre deux jeux d’exemples distincts.',
    decisions: [
      {
        title: 'Construire un générateur de fenêtres glissantes par phrase',
        body: 'Le texte est découpé avec NLTK et indexé via un dictionnaire Gensim. J’ai codé un générateur de fenêtres contextuelles (rayon 2, 4 voisins au total) respectant strictement les frontières de phrases afin d’éviter toute fuite de contexte inter-phrases, produisant des paires (centre, contexte) pour Skip-gram et (liste_contexte, centre) pour CBOW.',
      },
      {
        title: 'Entraîner des plongements 2D pour une inspection géométrique directe',
        body: 'Plutôt que d’entraîner des espaces de grande dimension (100D–300D) nécessitant une réduction de dimension avec perte comme PCA ou t-SNE, les deux modèles apprennent directement des coordonnées (x, y) en 2D, rendant immédiatement lisible le déplacement géométrique induit par les cooccurrences.',
      },
      {
        title: 'Formuler les deux objectifs d’optimisation',
        body: 'CBOW moyenne les représentations du contexte avant la projection vers les scores du vocabulaire ; Skip-gram utilise la représentation du mot central pour prédire chaque voisin.',
      },
    ],
    outcome: 'Les exécutions conservées des notebooks suivent 200 époques avec softmax complet, réduisant la perte d’entraînement de 4,2421 à 1,3810 pour CBOW et de 4,3066 à 2,8083 pour Skip-gram tout en traçant la géométrie apprise en 2D.',
    limits: 'Les deux modèles s’appuient sur un corpus pédagogique compact avec softmax complet sans échantillonnage négatif, et aucun banc d’analogie ou de similarité en aval n’est évalué.',
    facts: [
      { label: 'Implémentation', value: 'Objectifs CBOW et Skip-gram sous PyTorch' },
      { label: 'Architectures', value: 'Skip-gram et CBOW (tous deux implémentés)' },
      { label: 'Dimension', value: '2D (visualisation directe sans PCA/t-SNE)' },
      { label: 'Pipeline', value: 'Fenêtrage manuel par frontières de phrases' },
      { label: 'Entraînement', value: '200 époques, LR 0,01' },
      { label: 'Framework', value: 'PyTorch (primitives tensorielles de base)' },
    ],
  },
  'voice-tutoring-prototype': {
    category: 'Projet d’apprentissage guidé',
    title: 'Prototype de tutorat vocal',
    summary: 'Projet d’apprentissage React Router v7 intégrant les sessions vocales Vapi, l’affichage de transcription en direct et le suivi de session dans Supabase, accompagné d’une démo interactive déployée sur Vercel.',
    role: 'Implémentation basée sur un tutoriel avec ajouts ultérieurs',
    stack: ['React', 'React Router v7', 'Vapi', 'GPT-4', 'Deepgram', 'ElevenLabs', 'Supabase', 'Clerk'],
    status: 'Dépôt privé (youcef-ach/LMS) · Vitrine live sur Vercel',
    liveUrlLabel: 'Ouvrir la démo Vercel',
    evidenceImages: [
      {
        alt: 'Tableau de bord Converso présentant les cartes de tuteurs IA populaires, l’historique des sessions récentes et l’accès au créateur',
        caption: 'Tableau de bord · grille des tuteurs IA populaires, journal de sessions et accès au générateur',
      },
      {
        alt: 'Session vocale active affichant l’animation d’ondes Lottie, le bouton de coupure micro et le flux de transcription en temps réel',
        caption: 'Session de tutorat vocal · état audio animé, contrôle micro et transcription simulée Vapi',
      },
      {
        alt: 'Bibliothèque filtrable des tuteurs couvrant sciences, mathématiques, langues, programmation, histoire et économie',
        caption: 'Bibliothèque des tuteurs · recherche instantanée, filtres par matière et favoris',
      },
      {
        alt: 'Formulaire de création permettant de configurer nom, matière, sujet du cours, voix ElevenLabs et style pédagogique',
        caption: 'Créateur de tuteur · paramétrage complet de la persona vocale et du rythme de session',
      },
    ],
    lead: 'J’ai suivi un tutoriel React Router v7 + Vapi pour développer cette plateforme de tutorat vocal (youcef-ach/LMS) avant d’en étendre les vues et le parcours. Elle réunit un catalogue de tuteurs, un générateur personnalisé, l’authentification Clerk et des appels vocaux orchestrés par Vapi (Deepgram, GPT-4 et ElevenLabs).',
    problem: 'Une interface de tutorat vocal doit traduire clairement les états de connexion et de prise de parole, afficher les échanges en temps réel et rattacher chaque session à l’utilisateur—tout en évitant d’exposer des clés tierces sensibles sur un déploiement public.',
    decisions: [
      {
        title: 'Acheminer l’audio via le pipeline géré par Vapi',
        body: 'Vapi orchestre la reconnaissance vocale, le modèle de dialogue et la synthèse. Le client React écoute les événements d’appel, de parole et de transcription finale, pilote l’animation d’onde Lottie et nettoie les écouteurs au démontage.',
      },
      {
        title: 'Enregistrer les sessions terminées séparément de la transcription',
        body: 'Dans la base React Router v7 SSR d’origine, la fin de session écrit companion_id et user_id dans Supabase avec jeton Clerk, tandis que la transcription reste en état React durant l’appel.',
      },
      {
        title: 'Déployer une vitrine interactive sans secret sur Vercel',
        body: 'Aucun déploiement public n’existait sur Vercel et le fichier .env local utilisait un hôte Supabase fictif derrière une authentification Clerk obligatoire. J’ai préparé et déployé sur Vercel une vitrine interactive autonome simulant Clerk, Supabase et le flux Vapi afin de tester immédiatement tout le parcours.',
      },
    ],
    outcome: 'Le code source implémente tuteurs configurables, filtrage par discipline, favoris, créateur personnalisé et contrôles d’appel. Le déploiement Vercel voice-tutoring-demo.vercel.app expose toute l’interface interactive, avec audio Vapi et base simulés côté client.',
    limits: 'Les clés Clerk, Supabase et Vapi n’étant pas intégrées à la démo publique, la synthèse WebRTC et l’écriture en base restent simulées côté navigateur ; la latence vocale réelle et l’impact pédagogique ne sont pas mesurés.',
    facts: [
      { label: 'Vitrine live Vercel', value: 'voice-tutoring-demo.vercel.app' },
      { label: 'Reconnaissance vocale', value: 'Deepgram (via SDK Vapi)' },
      { label: 'Dialogue et synthèse', value: 'GPT-4 + ElevenLabs' },
      { label: 'Auth et base (dépôt SSR)', value: 'Clerk + Supabase' },
      { label: 'Code source privé', value: 'youcef-ach/LMS' },
    ],
  },
  'clinical-consultation-workflow': {
    category: 'Architecture frontend',
    title: 'Interface de consultation clinique e-RCP',
    summary: 'Client React destiné aux réunions de concertation pluridisciplinaires (RCP). J’ai pris en charge l’architecture et le développement frontend, en intégrant formulaires configurables, vues dossiers et gestion documentaire avec l’API Django REST de l’équipe.',
    role: 'Architecture et développement frontend ; backend développé par l’équipe',
    stack: ['React', 'JavaScript', 'API REST', 'Formulaires configurables'],
    status: 'Prototype privé',
    evidenceImages: [
      {
        alt: 'Moteur de rendu de formulaire clinique configurable dans e-RCP à partir de dossiers synthétiques',
        caption: 'Formulaire d’admission pluridisciplinaire configurable · Démonstration locale synthétique',
      },
      {
        alt: 'Vue détaillée d’un patient et tableau des dossiers médicaux associés dans le client React e-RCP',
        caption: 'Dossier patient et liste des cas associés · Patient fictif de démonstration',
      },
      {
        alt: 'Écran de réunion de concertation pluridisciplinaire (RCP) dans e-RCP',
        caption: 'Vue de réunion de concertation pluridisciplinaire planifiée · Aperçu local en lecture seule',
      },
    ],
    lead: 'J’ai assumé la responsabilité du frontend, des choix d’architecture jusqu’à l’implémentation. L’application React accompagne la revue de dossiers en concertation pluridisciplinaire et les formulaires configurables, en s’interfaçant avec un backend Django REST développé par l’équipe.',
    problem: 'Les spécialistes doivent consulter un dossier, parcourir les documents associés et remplir le formulaire adapté sans perdre le fil. Le frontend doit traduire des structures d’API imbriquées en écrans clairs et gérer proprement chargement, validation et erreurs d’accès.',
    decisions: [
      {
        title: 'Structurer l’interface autour du parcours de concertation',
        body: 'Les vues dossier, réunion et documents partagent une architecture React unifiée. Le frontend met en forme le workflow de l’équipe et consomme son API ; les contrôles d’autorisation côté serveur et les décisions médicales relèvent du backend.',
      },
      {
        title: 'Générer des formulaires configurables au lieu de dupliquer les écrans',
        body: 'Le client interprète des schémas de formulaires configurables afin de recueillir des champs différents selon le type de consultation dans une même base de code. La présentation des structures imbriquées et les retours de validation sont gérés côté client.',
      },
      {
        title: 'Délimiter clairement la contribution et le périmètre',
        body: 'Ma contribution porte sur l’architecture et l’implémentation frontend. Le dépôt privé d’organisation inclut le travail backend de l’équipe et n’est pas republié comme projet individuel ; toute démonstration s’appuie sur des données patients synthétiques.',
      },
    ],
    outcome: 'Un parcours local exerce le dossier patient, la vue de réunion liée au cas, l’éditeur/moteur de formulaires configurables et une soumission pré-remplie, sur des données fictives et une API locale en lecture seule. Les trois tests de schéma existants ainsi que les builds standard et démonstration ont réussi.',
    limits: 'Ce prototype privé ne constitue ni un déploiement clinique ni un dispositif médical certifié. Le parcours démontre le comportement de l’interface avec des réponses simulées, sans prouver la persistance backend, l’autorisation en production ou des résultats cliniques ; la parité avec la dernière révision du dépôt d’organisation reste non confirmée.',
    facts: [
      { label: 'Mon périmètre', value: 'Architecture frontend → implémentation' },
      { label: 'Client', value: 'React' },
      { label: 'Intégration', value: 'API Django REST de l’équipe' },
      { label: 'Source', value: 'Dépôt privé d’organisation' },
    ],
  },
  'panoriha-advanced': {
    category: 'Systèmes spatiaux web',
    title: 'Panoriha 360 et Panoriha Advanced',
    summary: 'De ma plateforme de visite virtuelle issue du projet pluridisciplinaire de 2ᵉ année réalisée sans caméra 360°—assemblage sous Autopanogiga de prises trépied Canon EOS M50 / M6 Mark II stockées dans Supabase (panoriha)—jusqu’à son évolution backend NestJS, Prisma et MinIO (panoriha_advanced).',
    role: 'Développeur full-stack & WebGL 3D (2CP puis évolution v2)',
    stack: ['Autopanogiga', 'Canon EOS M50 / M6 II', 'Three.js', 'GSAP', 'React', 'Supabase', 'NestJS', 'Prisma', 'MinIO'],
    status: 'Projet de 2ᵉ année (2024–2025) & refonte 2026 · Démo 360° live',
    demoNote: 'Visite interactive à 360° des 6 lieux du campus ESI-SBA assemblés sous Autopanogiga, avec inspecteur raycaster /admin.',
    liveUrlLabel: 'URL Vercel d’origine',
    evidenceImages: [
      {
        alt: 'Visionneuse sphérique Three.js 360° de la cour centrale de l’ESI-SBA issue d’un panorama Canon EOS M50 assemblé dans Autopanogiga',
        caption: 'Scène 01 · Cour de l’ESI-SBA dans le visualiseur sphérique Three.js (assemblage Autopanogiga 6518×3259)',
      },
      {
        alt: 'Hall central montrant le point d’ancrage flottant CSS2D et les coordonnées échantillonnées par le raycaster /admin sur la sphère 3D',
        caption: 'Marqueur de navigation CSS2D et mode raycaster /admin échantillonnant les coordonnées (x, y, z)',
      },
      {
        alt: 'Amphithéâtre principal à fauteuils rouges de l’ESI-SBA exploré dans la visionneuse WebGL Panoriha',
        caption: 'Scène 06 · Amphithéâtre principal capturé au réflex sur trépied sans caméra 360°',
      },
      {
        alt: 'Projection équirectangulaire 2:1 brute produite dans Autopanogiga avant projection sphérique WebGL',
        caption: 'Canevas équirectangulaire 2:1 exporté depuis Autopanogiga (Canon EOS M50 multi-angles sur trépied)',
      },
    ],
    lead: 'Panoriha est né lors de mon projet pluridisciplinaire de 2ᵉ année (2CP) à l’ESI-SBA pour créer une plateforme de visite virtuelle du campus—en partant d’images réflex sur trépied assemblées dans Autopanogiga et hébergées sur Supabase (youcef-ach/panoriha), puis en évoluant vers une architecture NestJS, Prisma et MinIO (youcef-ach/panoriha_advanced).',
    context: 'Sans caméra Insta360 ni matériel 360° dédié en 2ᵉ année, notre équipe a fixé des appareils Canon EOS M50 et Canon EOS M6 Mark II sur trépied pour capturer des grilles multi-angles sur 6 lieux de l’ESI-SBA, puis les aligner en projections équirectangulaires 2:1 (de 5306×2653 à 6518×3259 pixels) avec Autopanogiga.',
    problem: 'Construire une visite fluide à partir de prises manuelles nécessitait un placage sphérique propre, un outil visuel pour poser les points de passage sans coder les coordonnées en dur, puis une refonte serveur structurée au-delà des premières tables Supabase.',
    decisions: [
      {
        title: 'Panoriha v1 · Assembler des clichés réflex en visites équirectangulaires 2:1',
        body: 'Les rafales multi-angles Canon EOS M50 et M6 Mark II de mai 2024 ont été alignées dans Autopanogiga en panoramas 2:1, projetés dans Three.js (SphereGeometry inversée, OrbitControls, marqueurs CSS2DRenderer et transitions animées GSAP).',
      },
      {
        title: 'Outil visuel /admin par lancer de rayons et stockage Supabase',
        body: 'Pour éviter de saisir les coordonnées sphériques à la main, j’ai développé un éditeur /admin (AdminModel.jsx) fondé sur Three.Raycaster permettant de double-cliquer dans la scène pour relever (x, y, z) et persister les visites dans Supabase (déployé sur panoriha.vercel.app).',
      },
      {
        title: 'Préserver la démonstration complète après expiration de la base Supabase',
        body: 'Lors de la vérification pour ce portfolio, panoriha.vercel.app affichait toujours le sélecteur d’entrée tandis que le domaine Supabase gratuit avait expiré. J’ai donc embarqué une démo statique complète des 6 scènes du campus sous demos/panoriha/ fidèle au moteur Three.js/GSAP d’origine.',
      },
      {
        title: 'Panoriha Advanced · Refondre le backend sous NestJS, Prisma et MinIO',
        body: 'Dans le dépôt ultérieur panoriha_advanced (2026), j’ai découplé métadonnées et médias lourds via une API NestJS, un schéma Prisma (User, Tour, Panorama, Scan, Tag) et des téléversements présignés MinIO—préparant l’architecture réutilisée plus tard chez Azurid.',
      },
    ],
    outcome: 'Les visiteurs peuvent parcourir interactivement les 6 lieux réels du campus ESI-SBA dans demos/panoriha/ (cour, galeries, hall d’escalier, couloirs et deux amphithéâtres) et tester l’outil raycaster /admin, illustrant la trajectoire complète depuis Autopanogiga jusqu’à NestJS + MinIO.',
    limits: 'L’instance Supabase gratuite reliée à l’URL externe panoriha.vercel.app n’est plus active (les chargements distants échouent sur DNS), d’où l’hébergement autonome dans demos/panoriha/. Les téléversements présignés de panoriha_advanced restent une brique backend sans banc de charge.',
    facts: [
      { label: 'Dépôt d’origine', value: 'youcef-ach/panoriha (projet 2CP · Supabase)' },
      { label: 'Chaîne d’acquisition', value: 'Canon EOS M50 / M6 II + Autopanogiga (6518×3259)' },
      { label: 'Moteur de visite', value: 'Three.js + CSS2DRenderer + GSAP + /admin Raycaster' },
      { label: 'Évolution backend v2', value: 'panoriha_advanced (NestJS · Prisma · MinIO)' },
    ],
  },
  'deep-q-learning': {
    category: 'Apprentissage par renforcement',
    title: 'Expériences en Deep Q-Learning',
    summary: 'DQN, Double DQN et réseaux Dueling sous PyTorch, avec 90 exécutions archivées sur des environnements de contrôle, Atari et grilles personnalisées. L’étude présente avec transparence les politiques réussies comme les échecs.',
    role: 'Implémentation académique et étude expérimentale',
    status: 'Projet de cours · 2026 · Journaux d’exécution archivés',
    evidenceImages: [
      {
        alt: 'Courbes de retour moyen glissant sur 20 épisodes sur CartPole-v1 comparant DQN de base, Double DQN, Dueling DQN et Dueling Double DQN face au seuil résolu de 475',
        caption: 'Courbes d’apprentissage CartPole-v1 · comparaison multi-graines DQN, Double DQN et Dueling',
      },
      {
        alt: 'Courbes de retour moyen glissant sur 20 épisodes sur LunarLander-v3 sur 250 épisodes face au seuil résolu de 200',
        caption: 'Courbes d’apprentissage LunarLander-v3 · progression de Dueling Double DQN en fin d’entraînement',
      },
      {
        alt: 'Ablations DQN sur ALE/Pong-v5 pour les graines 0, 1 et 2 restant proches d’un retour de -20 face au seuil de 18',
        caption: 'Ablations ALE/Pong-v5 (graines 0, 1, 2) · analyse documentée d’échec autour de −20',
      },
    ],
    lead: 'J’ai implémenté et comparé plusieurs variantes de Deep Q-Learning sur CartPole, LunarLander, Pong et TreasureGrid. L’étude examine l’effet du tampon de rejeu, des mises à jour du réseau cible et de la structure du réseau en conservant l’ensemble des configurations et scores d’évaluation.',
    problem: 'Une boucle d’entraînement qui s’exécute ne prouve pas qu’une politique fiable a été apprise. L’étude exige des variantes comparables, des budgets explicites, plusieurs graines aléatoires et une évaluation gloutonne sans bruit d’exploration.',
    decisions: [
      {
        title: 'Séparer les briques algorithmiques du moteur d’expérimentation',
        body: 'Le cœur regroupe les réseaux Q vectoriels et convolutifs, le tampon de rejeu, les mises à jour dures/douces du réseau cible, la sélection d’action Double DQN et les têtes valeur/avantage Dueling. Le lanceur gère entraînement, points de contrôle et évaluation gloutonne selon des fichiers de configuration explicites.',
      },
      {
        title: 'Conserver chaque exécution et agréger sur trois graines',
        body: 'L’archive rassemble 90 exécutions : 30 configurations environnement/variante, trois graines aléatoires chacune et 20 épisodes d’évaluation gloutonne par exécution. Le bilan rapporte la moyenne et l’écart-type empirique sur les trois moyennes de graines (sans intervalles de confiance).',
      },
      {
        title: 'Corriger les conclusions lorsque les traces archivées divergent',
        body: 'Le compte rendu initial présentait TreasureGrid comme résolu. En inspectant les évaluations archivées, j’ai constaté zéro réussite sur v0 ; sur v1, la meilleure variante Dueling n’atteint le but que dans 7 épisodes d’évaluation sur 60 sur trois graines. Le dépôt conserve le rapport initial et son erratum.',
      },
    ],
    outcome: 'Les 90 fichiers archivés passent les vérifications de traçabilité, de nombre d’épisodes et de moyennes stockées, et cinq tests exercent le cœur d’implémentation. Les performances en contrôle dépendent des configurations ; Pong reste proche d’un retour de −21 et TreasureGrid demeure faible sous les budgets enregistrés.',
    limits: 'L’étude complète n’a pas été réexécutée pour cette publication et les poids des modèles ne sont pas distribués. Trois graines donnent une mesure partielle de la variance ; aucune revendication d’état de l’art ou de résolution de Pong n’est formulée.',
    facts: [
      { label: 'Exécutions archivées', value: '90' },
      { label: 'Configurations', value: '30' },
      { label: 'Graines aléatoires', value: '3 par configuration' },
      { label: 'Évaluation', value: '20 épisodes gloutons par exécution' },
    ],
  },
  'majara-frontend': {
    category: 'Ingénierie de plateforme frontend',
    title: 'Plateforme frontend Majara',
    summary: 'Interface React et TypeScript de la plateforme communautaire d’ACS : découverte, profils, escouades, guildes, quêtes et primes. J’ai pris en charge l’architecture frontend, les choix techniques et l’implémentation.',
    role: 'Frontend complet : architecture, décisions techniques et implémentation',
    status: 'Projet privé ACS · 2026',
    evidenceImages: [
      {
        alt: 'Tableau de bord Majara Discover affichant les cartes de quêtes et luminaires de saison à partir de données synthétiques',
        caption: 'Univers Discover, fil de quêtes et barre de progression XP · Aperçu synthétique',
      },
      {
        alt: 'Vue de profil Majara Base présentant les accréditations et appartenances aux guildes',
        caption: 'Fiche de profil Base et affiliations aux guildes · Aperçu synthétique',
      },
    ],
    lead: 'J’ai conçu et développé le frontend de Majara pour Advanced Computing Society (ACS). L’application réunit découverte communautaire, profils de membres et défis collaboratifs au sein d’un socle commun avec contrats de domaine explicites, interfacé avec un backend Go maintenu par l’équipe.',
    problem: 'Une application communautaire modulaire exige un routage et une gestion d’état cohérents entre domaines. Ajouter une fonctionnalité ne doit ni dupliquer l’état de navigation, ni coupler l’interface au transport réseau, ni rendre des extensions optionnelles indispensables au cœur applicatif.',
    decisions: [
      {
        title: 'Attribuer un propriétaire unique à chaque route',
        body: 'Un registre canonique RouteMatch et un catalogue d’univers déterminent l’appartenance et la navigation, tandis qu’une table de composition résout chaque route vers des pages React chargées paresseusement : découverte/cartes vers Discover, profils/équipes vers Base, quêtes/primes vers Playground (Academy et Horizon n’ont pas de route d’accueil implémentée).',
      },
      {
        title: 'Séparer contrats, transport et présentation',
        body: 'Les schémas TypeBox définissent et valident les charges d’API. Des couches transport par domaine exécutent les requêtes, la couche applicative coordonne l’état et les composants de présentation affichent les modèles de vue. Des tests d’architecture vérifient directement les imports pour préserver ces frontières.',
      },
      {
        title: 'Modéliser explicitement le cycle de session',
        body: 'XState orchestre les transitions de session et d’application. Le client intègre les flux navigateur d’Ory Kratos via le proxy configuré, incluant les champs CSRF et retours de validation. Des tests de non-régression vérifient qu’une erreur réseau du service d’authentification ne crée aucune identité fictive.',
      },
      {
        title: 'Garantir un socle utilisable sans extensions optionnelles',
        body: 'Les paquets plateforme isolent thèmes, mise en page et contrats d’extension des modules métier. Il s’agit d’une architecture SPA web ; la présence d’une stratégie de conteneur mobile ne vaut pas publication d’une application native.',
      },
    ],
    outcome: 'Le parcours local exerce Discover et Followings, la recherche/consultation de quêtes côté client et les onglets du journal de profil sur des réponses synthétiques validées par contrat. La vérification de types et les 283 tests existants ont tous réussi. Ma contribution couvre l’architecture et l’implémentation frontend ; le backend Go appartient à l’équipe.',
    limits: 'Application web SPA et non application native publiée. Le parcours en lecture seule repose sur des identités et données synthétiques et ne valide ni le backend Go ni l’authentification en production. Certains contenus de quêtes sont des maquettes d’attente, plusieurs actions de guildes/quêtes restent inachevées, et Academy/Horizon n’ont pas de routes dédiées ; performance, accessibilité complète et comportement multi-appareils demandent une validation approfondie.',
    facts: [
      { label: 'Mon périmètre', value: 'Architecture frontend → implémentation' },
      { label: 'Organisation', value: 'Advanced Computing Society' },
      { label: 'Domaines cœur', value: 'Discover · Base · Playground' },
      { label: 'Livrable', value: 'SPA web React / TypeScript' },
    ],
  },
  'tourvisto-ai-travel': {
    category: 'Développement web full-stack',
    title: 'Planificateur de voyage IA Tourvisto',
    summary: 'Application full-stack d’agence de voyages et de planification d’itinéraires IA en React 19, Django REST, graphiques Syncfusion et génération Gemini côté serveur sous authentification JWT.',
    role: 'Développeur full-stack — Backend Django REST, proxy API Gemini et tableau de bord React',
    status: 'Code public · Frontend en ligne · 2025–2026',
    liveUrlLabel: 'Ouvrir la connexion frontend',
    evidenceImages: [
      {
        alt: 'Aperçu de la page d’accueil et du tableau de bord analytique d’administration de la plateforme Tourvisto',
        caption: 'Vue d’ensemble du frontend et du tableau de bord analytique Tourvisto',
      },
    ],
    lead: 'J’ai implémenté Tourvisto à partir d’une maquette fournie puis analysé le tutoriel de référence pour comparer les choix. Mon implémentation relie un tableau de bord React à un backend Django REST gérant les voyages enregistrés et la génération authentifiée d’itinéraires.',
    problem: 'Exposer des clés de fournisseur LLM dans une SPA cliente compromet les secrets, et les réponses brutes d’un modèle rompent souvent les écritures relationnelles jour par jour si elles ne sont pas validées.',
    decisions: [
      {
        title: 'Isoler les clés IA et la validation dans Django REST',
        body: 'Le frontend React transmet les préférences vers POST /trips/generate/ sous jeton JWT. Le backend Django conserve GEMINI_API_KEY et UNSPLASH_ACCESS_KEY côté serveur, borne la durée (1 à 21 jours), valide la structure JSON et enregistre atomiquement voyage, journées et activités.',
      },
      {
        title: 'Associer parcours voyageur et tableau de bord analytique',
        body: 'Le client propose à la fois un explorateur public de séjours et une interface d’administration bâtie avec les grilles/graphiques Syncfusion et les composants Ant Design.',
      },
    ],
    outcome: 'Plateforme full-stack React 19 + Django REST gérant inscription, authentification JWT, consultation des voyages sauvegardés et création d’itinéraires validée côté serveur.',
    limits: 'Le lien hébergé ouvre l’écran de connexion du frontend ; l’exécution de la génération d’itinéraires requiert un backend configuré et un accès à l’API Gemini.',
    facts: [
      { label: 'Frontend', value: 'React 19 + Vite + Syncfusion/AntD' },
      { label: 'Backend', value: 'Django REST + SimpleJWT' },
      { label: 'Périmètre IA', value: 'Gemini côté serveur + écritures atomiques' },
    ],
  },
  'apple-iphone-3d-showcase': {
    category: 'Graphisme web 3D interactif',
    title: 'Expérience Web 3D iPhone 15 Pro',
    summary: 'Vitrine WebGL interactive réalisée avec React 18, Three.js, React Three Fiber, Drei Views et GSAP ScrollTrigger, intégrant un éclairage PBR titane et deux formats d’appareil.',
    role: 'Développeur frontend 3D et animation',
    status: 'Code public · Étude d’interface · 2024–2025',
    evidenceImages: [
      {
        alt: 'Capture du build local de la vitrine iPhone 15 Pro montrant l’en-tête de navigation et la scène d’ouverture Titanium',
        caption: 'Scène d’ouverture issue du build local · vue React 18 + GSAP réactive',
      },
      {
        alt: 'Capture WebGL du configurateur 3D interactif affichant l’iPhone 15 Pro en finition titane naturel',
        caption: 'Vue du configurateur 3D Three.js / React Three Fiber · finition titane naturel',
      },
    ],
    lead: 'J’ai réalisé cette interface à partir d’une maquette iPhone fournie, puis étudié le tutoriel correspondant pour comparer les approches. React Three Fiber et Drei gèrent les deux vues d’appareil tandis que GSAP orchestre les transitions au défilement et les changements de format.',
    problem: 'Afficher plusieurs vues 3D interactives synchronisées avec la chronologie de défilement du DOM sans détruire les contextes shaders WebGL ni bloquer les interactions d’interface.',
    decisions: [
      {
        title: 'Séparer deux vues Drei sous un Canvas R3F partagé',
        body: 'Plutôt que de créer des contextes WebGL distincts par taille (6,1 pouces et 6,7 pouces), un Canvas unique avec portails Drei rend fluidement les deux modèles tout en gardant les contrôles React réactifs.',
      },
      {
        title: 'Renforcer l’accessibilité clavier et le contrôle de télémétrie',
        body: 'Les sélecteurs de finition et de taille ont été convertis en boutons sémantiques dotés d’états de focus clavier visibles, et le suivi optionnel Sentry reste subordonné à une configuration explicite.',
      },
    ],
    outcome: 'Scène produit 3D interactive permettant le changement de matériaux/finitions, les transitions de format, le contrôle du carrousel vidéo et une mise en page réactive Tailwind.',
    limits: 'Cette étude non officielle s’appuie sur un design et des ressources visuelles tierces. Le code inclut les contrôles de taille et de finition ainsi que la lecture de configuration ; la fréquence d’images (FPS) n’a pas été mesurée.',
    facts: [
      { label: 'Pile 3D', value: 'Three.js r168 + React Three Fiber' },
      { label: 'Animation', value: 'Timelines GSAP ScrollTrigger' },
      { label: 'Améliorations', value: 'Contrôles ARIA et télémétrie optionnelle' },
    ],
  },
};

export const projectsFr: readonly Project[] = projectsRaw.map(project => {
  const tr = projectsFrBySlug[project.slug];
  const baseProject: Project = project;
  return {
    ...baseProject,
    category: tr.category,
    title: tr.title,
    summary: tr.summary,
    role: tr.role,
    stack: tr.stack ?? baseProject.stack,
    status: tr.status,
    liveUrl: baseProject.liveUrl
      ? { url: baseProject.liveUrl.url, label: tr.liveUrlLabel ?? baseProject.liveUrl.label }
      : undefined,
    demo: baseProject.demo
      ? { path: baseProject.demo.path, note: tr.demoNote ?? baseProject.demo.note }
      : undefined,
    exhibitionMedia: baseProject.exhibitionMedia && tr.exhibitionMedia
      ? { ...baseProject.exhibitionMedia, ...tr.exhibitionMedia }
      : baseProject.exhibitionMedia,
    evidenceImages: baseProject.evidenceImages && tr.evidenceImages
      ? baseProject.evidenceImages.map((img, i) => ({
          ...img,
          alt: tr.evidenceImages![i].alt,
          caption: tr.evidenceImages![i].caption,
        }))
      : baseProject.evidenceImages,
    lead: tr.lead,
    context: tr.context,
    problem: tr.problem,
    decisions: tr.decisions,
    outcome: tr.outcome,
    limits: tr.limits,
    facts: tr.facts,
  };
});

type CommunityFr = {
  readonly group: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  readonly alt: string;
};

const communityFrByImage: Record<CommunityImage, CommunityFr> = {
  'media/evidence/welcome_day_speaking.webp': {
    group: 'Responsabilités associatives',
    eyebrow: 'INGENIUMS · 2024–2025',
    title: 'Vice-président du club INGENIUMS',
    body: 'Codirection du bureau exécutif et des opérations du club aux côtés du président sur le campus et lors d’événements nationaux : présentation aux nouveaux étudiants lors du Welcome Day, coordination logistique, invitation et accueil des intervenants, et organisation de dix événements techniques et culturels durant le mandat.',
    alt: 'Youcef présentant le club aux nouveaux étudiants lors du Welcome Day',
  },
  'media/evidence/ingehack_youth_center.webp': {
    group: 'Responsabilités associatives',
    eyebrow: 'IngeHack 4 · Alger · Février 2025',
    title: 'Déploiement d’IngeHack à l’échelle nationale à Alger',
    body: 'Avec le président du club, j’ai initié notre collaboration durable à Alger avec la Maison de Jeunes Abderrahmane Laâla et coorganisé des événements nationaux aux côtés de la DJS d’Alger et du ministère de la Jeunesse (à commencer par IngeHack 4) — un partenariat toujours actif, où le club organise encore régulièrement des événements.',
    alt: 'Youcef sur le lieu d’accueil d’IngeHack à Alger',
  },
  'media/evidence/alphabit_workshop.webp': {
    group: 'Ateliers et transmission',
    eyebrow: 'AlphaBit & INGENIUMS · 2023–2026',
    title: 'Ateliers techniques et mentorat en IA',
    body: 'Au sein des clubs techniques de l’école (AlphaBit et INGENIUMS), j’anime régulièrement des ateliers pratiques et des sessions d’intégration — notamment un atelier d’initiation au machine learning pour le club AlphaBit (nov. 2026) couvrant la régression, les arbres de décision, la propagation avant, la rétropropagation et une introduction aux réseaux convolutifs et récurrents.',
    alt: 'Youcef expliquant des concepts d’introduction à l’IA au tableau lors d’un atelier AlphaBit',
  },
  'media/evidence/ingeneer_first_demo.webp': {
    group: 'Ateliers et transmission',
    eyebrow: 'INGENIUMS Learning Community · 2023–2024',
    title: 'Bootcamps et démonstrations de projets étudiants',
    body: 'En tant que membre de la Learning Community, j’ai contribué à l’organisation des bootcamps et à l’invitation de mentors, et présenté des projets étudiants aux visiteurs lors d’Ingeneer 1.0 et de l’ESI Showcase.',
    alt: 'Youcef présentant un projet à des visiteurs lors d’Ingeneer 1.0',
  },
  'media/evidence/lc_hack_team.webp': {
    group: 'Responsabilités associatives',
    eyebrow: 'INGENIUMS · Hackathon interne',
    title: 'LCHack',
    body: 'Participation à l’organisation de ce hackathon interne destiné aux élèves-ingénieurs de l’ESI-SBA.',
    alt: 'L’équipe organisatrice du club lors de LCHack',
  },
  'media/evidence/ingecode_sponsor_ceo.webp': {
    group: 'Responsabilités associatives',
    eyebrow: 'INGENIUMS · Concours de programmation',
    title: 'IngeCode et partenariat DC Security',
    body: 'Présentation du concours au sponsor DC Security et remise du deuxième prix à l’équipe lauréate de cette catégorie.',
    alt: 'Échange lors d’IngeCode avec un représentant de DC Security',
  },
  'media/evidence/ingeneer_second_board.webp': {
    group: 'Responsabilités associatives',
    eyebrow: 'INGENIUMS et Transformatek',
    title: 'Ingeneer 2.0',
    body: 'Notre bureau exécutif a coorganisé ce salon d’ingénierie phare avec Transformatek ; j’y ai remis une distinction à l’équipe Double 7 lors de la cérémonie de clôture.',
    alt: 'Membres du bureau organisateur lors d’Ingeneer 2.0',
  },
  'media/evidence/amazigh_day_director.webp': {
    group: 'Actions culturelles et citoyennes',
    eyebrow: 'INGENIUMS · Janvier 2025',
    title: 'Amazigh Day',
    body: 'Invitation d’étudiants issus de différentes régions amazighes pour présenter leurs cultures et accompagnement de l’équipe de direction de l’école lors de la visite des stands.',
    alt: 'Visite des stands étudiants lors de la journée Amazigh Day',
  },
  'media/evidence/art_manchour_exhibition.webp': {
    group: 'Actions culturelles et citoyennes',
    eyebrow: 'INGENIUMS · Exposition artistique',
    title: 'Art Manchour',
    body: 'Prise de contact et invitation d’artistes exposants, suivies de l’accueil et de l’accompagnement des visiteurs à travers l’exposition.',
    alt: 'Un artiste présentant ses œuvres lors d’Art Manchour',
  },
  'media/evidence/abderrahmane_laala_platform.webp': {
    group: 'Actions culturelles et citoyennes',
    eyebrow: 'Maison de Jeunes Abderrahmane Laâla · Alger',
    title: 'Collaboration avec le pôle jeunesse à Alger',
    body: 'Lancement d’une collaboration pérenne avec la Maison de Jeunes Abderrahmane Laâla, la DJS d’Alger et le ministère de la Jeunesse pour tenir des activités régulières dans la capitale — avec des séances de travail sur une plateforme dédiée à la jeunesse et des initiatives techniques nationales autour d’Afrobot, Jisr Noumouw et Sahra Tech.',
    alt: 'Séance de travail avec l’équipe de la Maison de Jeunes à Alger',
  },
};

export const communityFr: readonly CommunityStory[] = communityRaw.map(story => ({
  ...story,
  ...communityFrByImage[story.image],
}));

type AwardFr = {
  readonly title: string;
  readonly result: string;
  readonly detail: string;
};

const awardsFrByImage: Record<AwardImage, AwardFr> = {
  'media/evidence/ncs_hack_spooka_poster.webp': {
    title: 'NCS Hack 3.0',
    result: '3ᵉ place',
    detail: 'L’équipe Spooka s’est classée troisième sur 25 équipes. J’ai implémenté l’orchestration multi-agents de la plateforme.',
  },
  'media/evidence/forsatik_team.webp': {
    title: 'Datathon ForsaTIC',
    result: '2ᵉ place',
    detail: 'Datathon ForsaTIC 2025 · 2ᵉ place (DziriBERT) : classification en 9 classes de retours clients sur réseaux sociaux à partir d’environ 2 000 phrases brutes (Algérie Télécom, Sidi Abdellah).',
  },
  'media/evidence/dev_fest_team.webp': {
    title: 'DevFest Hackathon',
    result: '2ᵉ place',
    detail: 'Équipe Infinity · GDG Sidi Bel Abbès',
  },
};

export const awardsFr: readonly Award[] = awardsRaw.map(award => ({
  ...award,
  ...awardsFrByImage[award.image],
}));
