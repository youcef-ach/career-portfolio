export type Lang = 'en' | 'fr';

export const identity = {
  name: 'Achouri Youcef Islem',
  school: 'École Nationale Supérieure d’Informatique de Sidi Bel Abbès (ESI-SBA)',
  specialty: 'Artificial Intelligence and Data Sciences',
  email: 'yi.achouri@esi-sba.dz',
  github: 'https://github.com/youcef-ach',
  linkedin: 'https://www.linkedin.com/in/youcef-achouri/',
};

export interface ProfileDef {
  readonly slug: string;
  readonly label: string;
  readonly title: string;
  readonly statement: string;
  readonly description: string;
  readonly projects: readonly string[];
  readonly pdf: string;
}

export const profiles = [
  {
    slug: '',
    label: 'Overview',
    title: 'Engineering portfolio',
    statement: 'At Azurid, I build tools for inspecting 3D models made from drone imagery and terrestrial scans. I’m interested in how the choice of camera views affects the measurements we can trust.',
    description: 'Industrial digital twins, 3D vision, agent orchestration, numerical machine learning, and student leadership at ESI-SBA.',
    projects: ['azuridtwinup', 'webgpu-spatial-engine', 'stethospeech-silent-speech', 'operations-intelligence-hub'],
    pdf: 'Youcef_Achouri_CV_English.pdf',
  },
  {
    slug: 'applied-ai',
    label: 'Applied AI',
    title: 'Applied AI engineering',
    statement: 'I build workflows around models, from agents that coordinate an incident response to Arabic text extraction with a defined output contract.',
    description: 'Agent orchestration, local LLMs, model integration and computer vision.',
    projects: ['operations-intelligence-hub', 'arabic-structured-ie', 'webgpu-spatial-engine', 'stethospeech-silent-speech'],
    pdf: 'Youcef_Achouri_CV_English.pdf',
  },
  {
    slug: 'research',
    label: 'Research',
    title: 'Research engineering',
    statement: 'I’m interested in how models learn, what their metrics actually tell us, and how to make the experiments reproducible.',
    description: 'Silent speech research, numerical ML, architecture studies, and evaluation from first principles.',
    projects: ['stethospeech-silent-speech', 'deep-q-learning', 'english-french-translation', 'numpy-mlp-from-scratch'],
    pdf: 'Youcef_Achouri_CV_English.pdf',
  },
  {
    slug: 'software-spatial',
    label: 'Digital Twins & Spatial',
    title: 'Digital Twins & Spatial Systems',
    statement: 'I work on industrial digital twins—from scanning sites with LiDAR and drones, through alignment and reconstruction, to the browser viewer and backend that deliver the result.',
    description: 'Industrial digital twins, spatial pipelines, 3D viewing and backend integration.',
    projects: ['azuridtwinup', 'webgpu-spatial-engine', 'majara-frontend', 'clinical-consultation-workflow'],
    pdf: 'Youcef_Achouri_CV_English.pdf',
  },
] as const satisfies readonly ProfileDef[];

export type Profile = ProfileDef;
export type ProfileSlug = (typeof profiles)[number]['slug'];

export interface SupportingProject {
  title: string;
  description: string;
  category: string;
  href?: string;
  projectSlug?: string;
}

const voicePrototype: SupportingProject = {
  title: 'Voice tutoring prototype',
  description: 'React Router v7 & Vapi conversational tutor (youcef-ach/LMS) paired with a public live interactive showcase on Vercel.',
  projectSlug: 'voice-tutoring-prototype',
  category: 'Applied AI software',
};

const clinicalWorkflow: SupportingProject = {
  title: 'Clinical consultation workflow',
  description: 'Frontend architecture and implementation for a clinical consultation platform, integrating configurable forms and case views with the team’s Django REST API.',
  projectSlug: 'clinical-consultation-workflow',
  category: 'Workflow software',
};

const panoriha: SupportingProject = {
  title: 'Panoriha 360 & Panoriha Advanced',
  description: '2nd-year 360° campus tour built with tripod Canon DSLR + Autopanogiga on Supabase (panoriha), later refactored to NestJS, Prisma, and MinIO (panoriha_advanced).',
  projectSlug: 'panoriha-advanced',
  category: 'Spatial web systems',
};

export interface ArchiveEntry {
  readonly title: string;
  readonly year: string;
  readonly scope: string;
  readonly stack: string;
  readonly description: string;
  readonly projectSlug?: string;
  readonly repo?: string;
  readonly liveHref?: string;
}

export interface ArchiveGroup {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly items: readonly ArchiveEntry[];
}

export const archiveGroupsRaw = [
  {
    id: 'spatial-3d',
    eyebrow: 'Track 01 · 2024 – 2026',
    title: 'Spatial Computing, 3D Vision & Interactive WebGL',
    summary: 'Progression from early React Three Fiber scenes and GLB/FBX showcases to LiDAR E57 parsing, semantic foundation models, photogrammetry pipelines, and industrial digital twins.',
    items: [
      {
        title: 'AzuridTwinUp · Industrial Digital Twin Platform',
        year: '2026',
        scope: 'Industrial project · Private platform',
        stack: 'Python · Metashape Pro · RealityScan · QGIS · React · Three.js · NestJS · Prisma',
        description: 'I developed AzuridTwinUp’s inspection tools for E57-derived point clouds and tiled 3D assets, including panoramic navigation, tags, metric measurements, and elevation and slope heatmaps. I demonstrated the workflow at SITP in Algiers in November 2026.',
        projectSlug: 'azuridtwinup',
      },
      {
        title: 'Virtual Staging on 3D LiDAR Scans',
        year: '2026',
        scope: 'Research Prototype · Live Demo',
        stack: 'Matterport Pro3 E57 · Mask2Former · SAM ViT-B · Babylon.js WebGPU · FastAPI',
        description: 'Integrated pretrained Mask2Former and SAM with a 2D-to-3D projection pipeline. The live 21-viewpoint Matterport house demo renders interactive furniture staging, 3D cutaway mode, wall occlusion, and segmentation outputs.',
        projectSlug: 'webgpu-spatial-engine',
        liveHref: 'demos/virtual-staging/',
      },
      {
        title: 'Panoriha Advanced · Spatial Tour Platform',
        year: '2024 – 2026',
        scope: '2nd-Year Campus Tour + NestJS v2 · Live 360° Demo',
        stack: 'Autopanogiga · Canon EOS M50 · Three.js · GSAP · Supabase · NestJS · Prisma · MinIO',
        description: 'Started as 2nd-year multidisciplinary project panoriha (tripod Canon DSLR shots stitched in Autopanogiga and stored in Supabase, panoriha.vercel.app), later evolved into panoriha_advanced (NestJS + Prisma + MinIO). Live 6-scene ESI-SBA tour self-hosted.',
        projectSlug: 'panoriha-advanced',
        liveHref: 'demos/panoriha/',
      },
      {
        title: 'Early 3D GIS and viewer prototypes',
        year: '2025 – 2026',
        scope: 'Private / Historical Foundation',
        stack: 'Docker Compose · Nginx · Three.js · Draco · MinIO',
        description: 'Earlier Three.js viewers and terrain cross-section prototypes that informed my work on AzuridTwinUp.',
      },
      {
        title: 'iPhone 15 Pro 3D Web Experience',
        year: '2024 – 2025',
        scope: 'Public Repo',
        stack: 'React 18 · Three.js r168 · React Three Fiber · Drei · GSAP ScrollTrigger',
        description: 'I implemented the interactive product page from a supplied design, then reviewed the tutorial to compare approaches. The interface combines two 3D views with finish and size controls.',
        projectSlug: 'apple-iphone-3d-showcase',
        repo: 'https://github.com/youcef-ach/apple',
      },
      {
        title: 'Early Interactive 3D Developer Portfolio',
        year: '2025',
        scope: 'Public Repo · Live Vercel Deployment',
        stack: 'React · Three.js · React Three Fiber · Drei · GLB / FBX · Ant Design · GSAP',
        description: 'My earlier 3D web portfolio rendering animated custom GLB/FBX characters alongside interactive project cards for Sofi, E-commerce, ESI-SBA 360 Tour, and Admin Dashboard.',
        repo: 'https://github.com/youcef-ach/portfolio',
        liveHref: 'https://three-js-project-blond.vercel.app',
      },
      {
        title: 'Three-Fiber 3D Keyboard Study',
        year: '2025',
        scope: 'Private Exploration',
        stack: 'React Three Fiber · Three.js',
        description: 'Early WebGL component exercise exploring 3D keycap geometry and interactive pointer events inside a browser scene.',
      },
    ],
  },
  {
    id: 'ai-ml-data',
    eyebrow: 'Track 02 · 2024 – 2026',
    title: 'AI Research, NLP, Reinforcement Learning & Foundations',
    summary: 'From university ML/DL coursework and from-scratch NumPy/PyTorch derivations up to self-supervised speech adaptation, constrained LLMs, and multi-agent systems.',
    items: [
      {
        title: 'StethoSpeech Silent Speech Research Adaptation',
        year: '2026',
        scope: '4th-Year DL Project · Audited Codebase',
        stack: 'PyTorch · HuBERT Base L12 · mHuBERT L11 · Unit HiFi-GAN · MFA',
        description: 'A 19.7M-parameter Transformer predicted HuBERT layer-12 features from contact-microphone input. Feature MAE was 0.23171 on 1,133 held-out utterances from speakers present during training. The later FFT experiment was interrupted.',
        projectSlug: 'stethospeech-silent-speech',
        repo: 'https://github.com/youcef-ach/stethospeech-nam-reproduction',
      },
      {
        title: 'Arabic Structured IE · PlanMilt DZ',
        year: '2026',
        scope: '4th-Year Multidisciplinary Project · Public Validator',
        stack: 'Qwen 2.5 7B · LoRA · Ollama · JSON Schema Draft 7 · Python · Leaflet GIS',
        description: 'I led the fourth-year AI/GIS project team. The public module validates structured Arabic text extraction against a JSON Schema. The partner data and fine-tuned weights are private.',
        projectSlug: 'arabic-structured-ie',
        repo: 'https://github.com/youcef-ach/arabic-structured-llm-extractor',
      },
      {
        title: 'Enterprise Operations Intelligence Hub',
        year: '2026',
        scope: '3rd Place / 25 Teams (NCS Hack 3.0) · Public Repo',
        stack: 'Python · LangGraph · Claude · FastAPI · Deterministic Replay',
        description: 'StateGraph multi-agent orchestrator routing incidents across HR, Finance, and Security modules and reconciling conflicting recommendations into executive briefs.',
        projectSlug: 'operations-intelligence-hub',
        repo: 'https://github.com/youcef-ach/ncs-hack-operations-intelligence-hub',
      },
      {
        title: 'Deep Q-Learning Experiments (90 Archived Runs)',
        year: '2026',
        scope: 'Course Research Study · Public Repo',
        stack: 'PyTorch · Gymnasium · NumPy · CartPole · LunarLander · Pong · TreasureGrid',
        description: 'Comparative 3-seed study across DQN, Double DQN, and Dueling networks with provenance checks, honest negative-result reporting, and greedy evaluation plots.',
        projectSlug: 'deep-q-learning',
        repo: 'https://github.com/youcef-ach/deep-reinforcement-learning-dqn-benchmarks',
      },
      {
        title: 'English–French translation models',
        year: '2026',
        scope: '4th-Year NLP Capstone · Public Repo',
        stack: 'PyTorch · BiLSTM · Bahdanau attention · Transformers · Gensim',
        description: 'Compared recurrent and Transformer architectures in coursework. The recurrent models use PyTorch LSTM layers. The repository includes custom attention projections and masking code.',
        projectSlug: 'english-french-translation',
        repo: 'https://github.com/youcef-ach/english-to-frensh-translation-model',
      },
      {
        title: 'Neural Network from Scratch in Pure NumPy',
        year: '2026',
        scope: 'Public Repo · 18 Unit Tests',
        stack: 'Python · NumPy · Analytical Calculus Backprop · Softmax Jacobian',
        description: 'Two-layer 784–128–10 MNIST classifier written completely by hand with finite-difference gradient checks (< 6.2e-10 error) and a reproducible 5-seed baseline (91.62% ± 0.23pp).',
        projectSlug: 'numpy-mlp-from-scratch',
        repo: 'https://github.com/youcef-ach/training-mlp-from-scratch-lab',
      },
      {
        title: 'Word2Vec CBOW & Skip-Gram from Scratch',
        year: '2026',
        scope: 'Public Repo',
        stack: 'Python · PyTorch Primitives · NLTK · Gensim Dictionary',
        description: 'Hand-coded sentence-aware context windowing paired with 2D embedding projection training to inspect semantic geometry directly.',
        projectSlug: 'word2vec-from-scratch',
        repo: 'https://github.com/youcef-ach/word2vec_from_scratch',
      },
      {
        title: 'NLP Preprocessing & Semantic Normalization (nlp-lab1)',
        year: '2026',
        scope: '4th-Year NLP Lab · Public Repo + pytest',
        stack: 'Python · NLTK · Hugging Face BERT Tokenizer · pytest',
        description: 'Modular text normalization pipeline combining contraction expansion, regex cleaning, lemmatization, BERT subword tokenization, and unit tests on the Spooky Author corpus.',
        repo: 'https://github.com/youcef-ach/nlp-lab1',
      },
      {
        title: 'Big Data Distributed Computing (MapReduce & Spark)',
        year: '2026',
        scope: 'Public Repo · 9 Subprocess Tests',
        stack: 'Python Streaming · Java Hadoop MapReduce · Apache Spark · MLlib',
        description: 'Hadoop streaming mappers/reducers (word count, sales aggregation, anagram grouping), Maven Java MapReduce jobs, PySpark notebooks, and subprocess edge-case tests.',
        repo: 'https://github.com/youcef-ach/big-data-distributed-computing',
      },
      {
        title: 'Deep Learning CNN & Statistical ML Labs',
        year: '2024 – 2026',
        scope: 'University Coursework · Public & Local',
        stack: 'TensorFlow/Keras · Scikit-Learn · Pandas · OpenCV · Streamlit · Gradio',
        description: 'ESI-SBA engineering labs: CIFAR-10 CNN training (deep_learning_lab_3), factor analysis & PCA notebooks, OpenCV grayscale image filtering, SEDS data packages, and modeling/simulation exercises.',
        repo: 'https://github.com/youcef-ach/deep_learning_lab_3',
      },
    ],
  },
  {
    id: 'fullstack-ui',
    eyebrow: 'Track 03 · 2023 – 2026',
    title: 'Full-stack platforms and frontend development',
    summary: 'Work on team platforms, independent implementations of supplied designs and early responsive interfaces.',
    items: [
      {
        title: 'Majara Community Frontend Platform (ACS)',
        year: '2026',
        scope: 'Private Organisation · 283 Passing Tests',
        stack: 'React · TypeScript · Vite · TypeBox · XState · Vanilla Extract',
        description: 'Frontend architecture separating TypeBox API contracts, Ory Kratos XState auth/session state machines, and lazy-loaded world routes (Discover, Base, Playground).',
        projectSlug: 'majara-frontend',
      },
      {
        title: 'e-RCP Multidisciplinary Clinical Consultation Client',
        year: '2026',
        scope: 'Private Organisation · Case Study',
        stack: 'React · JavaScript · Django REST API · Configurable Schemas',
        description: 'Owned the React architecture supporting patient dossiers, multidisciplinary RCP case meetings, document workflows, and dynamic schema-driven medical forms.',
        projectSlug: 'clinical-consultation-workflow',
      },
      {
        title: 'Tourvisto · Full-Stack AI Travel Planner',
        year: '2025 – 2026',
        scope: 'Public repository · Sign-in required',
        stack: 'React 19 · Syncfusion · Ant Design · Django REST · SimpleJWT · Gemini API',
        description: 'I implemented the travel dashboard from a supplied design, then compared my approach with the tutorial. The application uses a Django REST backend for itinerary generation and storage.',
        projectSlug: 'tourvisto-ai-travel',
        repo: 'https://github.com/youcef-ach/touristic-agency-dashboard',
        liveHref: 'https://touristic-agency-dashboard.vercel.app',
      },
      {
        title: 'TranscribeFlow · Synchronized Media Transcription Platform',
        year: '2025 – 2026',
        scope: 'Public Repo · Live App',
        stack: 'React 19 · Material UI · Ant Design · Django 5 ASGI Proxy · JWT',
        description: 'Audio/video transcription workspace featuring interactive word-level timestamp scrubbing, silent JWT renewal, and a CORS-isolated Django ASGI proxy gateway.',
        repo: 'https://github.com/youcef-ach/transcriptions-website',
        liveHref: 'https://transcriptions-website.vercel.app',
      },
      {
        title: 'Enterprise Operations & Analytics Admin Dashboard',
        year: '2025',
        scope: 'Public Repo · Live App',
        stack: 'React · AntV G2 · Vite',
        description: 'A React dashboard with charts and navigation between administrative screens.',
        repo: 'https://github.com/youcef-ach/entreprise-admin-dashboard',
        liveHref: 'https://entreprise-admin-dashboard-1grh.vercel.app',
      },
      {
        title: 'Hdeco · Luxury Interior & Furniture Showcase',
        year: '2025',
        scope: 'Public Repo',
        stack: 'React 19 · React Router v7 · Custom Typography · Node Tests',
        description: 'A responsive furniture catalogue prototype in React with product detail routes and sample listings.',
        repo: 'https://github.com/youcef-ach/Hdeco_decoration_entreprise_website',
      },
      {
        title: 'LMS Educational Platform & Voice Tutoring Prototype',
        year: '2025 – 2026',
        scope: 'Private Repo (youcef-ach/LMS) · Live Vercel Showcase',
        stack: 'React Router v7 · TypeScript · Vapi · Deepgram · ElevenLabs · Supabase · Clerk',
        description: 'Conversational AI tutoring client connecting Clerk auth, Vapi voice calls, companion creation, and Supabase session records—paired with a live public Vercel frontend showcase.',
        projectSlug: 'voice-tutoring-prototype',
        liveHref: 'https://voice-tutoring-demo.vercel.app',
      },
      {
        title: 'Django + React Full-Stack Auth & Multi-Tenant Starter',
        year: '2025',
        scope: 'Public Repo',
        stack: 'Python · Django REST · SimpleJWT · React · Vite',
        description: 'Reusable full-stack template pairing protected client routing and JWT interceptor refresh flows with Django API serializers and unit checks.',
        repo: 'https://github.com/youcef-ach/django-react-project',
      },
      {
        title: 'Ibtikar Tatawo3 · Volunteer Platform & Earlier Mobile Apps',
        year: '2024 – 2026',
        scope: 'Private Team & Early Explorations',
        stack: 'Flutter / Dart · React Native (Expo) · TypeScript',
        description: 'Cross-platform volunteer mobilization client (Ibtikar Tatawo3 in Flutter) alongside earlier React Native (Expo) live-streaming and mobile UI experiments.',
      },
      {
        title: 'Nike landing page and early CSS exercises',
        year: '2023 – 2025',
        scope: 'Public repository · Implementation study · Live site',
        stack: 'React 18 · Tailwind CSS · HTML5 · Responsive Grids',
        description: 'I implemented the Nike page from a supplied design, then reviewed the tutorial. It includes a product colour selector and responsive layouts. Other early exercises included a coffee-shop page and a farm dashboard.',
        repo: 'https://github.com/youcef-ach/Nike-landing-page',
        liveHref: 'https://nike-website-topaz.vercel.app',
      },
    ],
  },
] as const satisfies readonly ArchiveGroup[];

export const archiveGroups: readonly ArchiveGroup[] = archiveGroupsRaw;
export type ArchiveGroupId = (typeof archiveGroupsRaw)[number]['id'];
export type ArchiveItemTitle<G extends ArchiveGroupId> = Extract<(typeof archiveGroupsRaw)[number], { id: G }>['items'][number]['title'];

export const spatialWork: readonly SupportingProject[] = [panoriha, clinicalWorkflow, voicePrototype];
export const appliedAiWork: readonly SupportingProject[] = [voicePrototype];
