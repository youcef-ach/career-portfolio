import { FieldImage } from './field-evidence';
import type { Project } from './data';
import type { Lang } from './profiles';

function Network() {
  const layers = [[55, [48, 82, 116, 150, 184]], [160, [32, 66, 100, 134, 168, 202]], [265, [64, 116, 168]] ] as const;
  return <svg viewBox="0 0 320 232" aria-hidden="true" className="network">
    {layers.slice(0, -1).flatMap(([x, ys], i) => ys.flatMap(y => layers[i + 1][1].map(end =>
      <line key={`${x}-${y}-${end}`} x1={x} y1={y} x2={layers[i + 1][0]} y2={end} />)))}
    {layers.flatMap(([x, ys], i) => ys.map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r={i === 2 ? 7 : 5} className={i === 2 ? 'node-output' : ''} />))}
  </svg>;
}

function Signal() {
  const points = Array.from({ length: 131 }, (_, i) => {
    const amplitude = Math.sin(i / 13) ** 2 * 40 + 4;
    return `${i * 3},${62 + Math.sin(i * 1.81) * Math.cos(i * .37) * amplitude}`;
  }).join(' ');
  return <svg viewBox="0 0 390 124" aria-hidden="true" className="signal">
    {[23, 42, 62, 82, 101].map(y => <line key={y} x1="0" x2="390" y1={y} y2={y} />)}
    <polyline points={points} fill="none" />
  </svg>;
}

const workflowsByLang: Record<Lang, Record<string, [string, string][]>> = {
  en: {
    'majara-frontend': [['Contracts', 'TypeBox schemas and canonical routes'], ['Application', 'Session state and domain transports'], ['Interface', 'React features and shared shell']],
    'clinical-consultation-workflow': [['Case', 'Review context and documents'], ['Consultation', 'Complete configurable forms'], ['Team API', 'Persist through the shared backend']],
    'english-french-translation': [['Corpus', 'Prepare paired English and French text'], ['Architectures', 'Recurrent and Transformer models'], ['Evaluation', 'Compare under a stated protocol']],
    'word2vec-from-scratch': [['Context', 'Build training windows'], ['Objective', 'CBOW and Skip-gram'], ['Representation', 'Learn word embeddings']],
    'voice-tutoring-prototype': [['Tutor UI', 'Choose a learning session'], ['Voice session', 'Connect through Vapi'], ['Session record', 'User and tutor identifiers']],
    'panoriha-advanced': [['Manage tours', 'Panoramas, scans and tags'], ['API', 'NestJS and Prisma'], ['Storage', 'Assets in MinIO']],
    'tourvisto-ai-travel': [['Preferences', 'Destinations, interests and budget'], ['Backend AI', 'Django REST + Gemini validator'], ['Persistence', 'JWT auth + Postgres/SQLite trips']],
    'apple-iphone-3d-showcase': [['Scroll stage', 'GSAP timelines & ScrollTrigger'], ['Dual WebGL', 'React Three Fiber + Drei Views'], ['Lighting rig', 'Titanium PBR & Lightformers']],
  },
  fr: {
    'majara-frontend': [['Contrats', 'Schémas TypeBox et routes canoniques'], ['Application', 'État de session et transports métier'], ['Interface', 'Pages React et socle commun']],
    'clinical-consultation-workflow': [['Dossier', 'Consulter le contexte et les pièces'], ['Consultation', 'Remplir les formulaires configurables'], ['API équipe', 'Enregistrer via le backend partagé']],
    'english-french-translation': [['Corpus', 'Préparer les paires anglais–français'], ['Architectures', 'Modèles récurrents et Transformers'], ['Évaluation', 'Comparer selon un protocole défini']],
    'word2vec-from-scratch': [['Contexte', 'Construire les fenêtres d’entraînement'], ['Objectif', 'CBOW et Skip-gram'], ['Représentation', 'Apprendre les plongements lexicaux']],
    'voice-tutoring-prototype': [['Interface tuteur', 'Choisir une session d’apprentissage'], ['Session vocale', 'Connexion via Vapi'], ['Journal de session', 'Identifiants utilisateur et tuteur']],
    'panoriha-advanced': [['Gestion de visites', 'Panoramas, scans et repères'], ['API', 'NestJS et Prisma'], ['Stockage', 'Ressources sous MinIO']],
    'tourvisto-ai-travel': [['Préférences', 'Destinations, centres d’intérêt et budget'], ['IA backend', 'Django REST + validateur Gemini'], ['Persistance', 'Auth JWT + voyages Postgres/SQLite']],
    'apple-iphone-3d-showcase': [['Scène au défilement', 'Timelines GSAP & ScrollTrigger'], ['Double WebGL', 'React Three Fiber + Drei Views'], ['Éclairage', 'PBR titane & Lightformers']],
  },
};

export function Figure({ project, base, lang = 'en', detail = false }: { project: Project; base: string; lang?: Lang; detail?: boolean }) {
  const fr = lang === 'fr';

  if (project.slug === 'azuridtwinup') {
    return <figure className={`project-figure visual-azurid${detail ? ' figure-detail' : ''}`}>
      <picture><FieldImage base={base} lang={lang} name="facility" sizes={detail ? '(max-width: 1200px) 92vw, 1120px' : '(max-width: 760px) 92vw, 500px'} priority={detail} /></picture>
      <figcaption><span>{fr ? 'Site industriel · scan terrestre' : 'Industrial facility · terrestrial scan'}</span><span>{fr ? 'Vue maquette' : 'Dollhouse view'}</span></figcaption>
    </figure>;
  }

  if (project.slug === 'operations-intelligence-hub') {
    return <figure className={`project-figure visual-operations${detail ? ' figure-detail' : ''}`}>
      <div className="operations-diagram">
        <div><small>{fr ? '01 / Réception' : '01 / Intake'}</small><strong>{fr ? 'Incident' : 'Incident'}</strong><span>{fr ? 'Router par département' : 'Route by department'}</span></div>
        <div><small>{fr ? '02 / Analyse' : '02 / Review'}</small><strong>{fr ? 'Agents spécialisés' : 'Specialist agents'}</strong><span>{fr ? 'Exécuter les modules et collecter les avis' : 'Run modules and collect proposals'}</span></div>
        <div><small>{fr ? '03 / Décision' : '03 / Decide'}</small><strong>{fr ? 'Mémo exécutif' : 'Executive brief'}</strong><span>{fr ? 'Réconcilier les actions conflictuelles' : 'Reconcile conflicting actions'}</span></div>
      </div>
      <figcaption><span>{fr ? 'Flux de réponse aux incidents' : 'Incident response workflow'}</span><span>{fr ? 'Schéma d’architecture' : 'Architecture diagram'}</span></figcaption>
    </figure>;
  }

  if (project.slug === 'webgpu-spatial-engine') {
    return <figure className={`project-figure visual-spatial${detail ? ' figure-detail' : ''}`}>
      <img src={`${base}media/virtual-staging/real-viewer-hero.webp`} width="1034" height="620" loading={detail ? 'eager' : 'lazy'} decoding="async" alt={fr ? 'Fauteuil virtuel placé sur une zone de sol dégagée du salon scanné par Matterport Pro3' : 'Virtual armchair staged on an open travertine floor area inside the Matterport Pro3 living room scan'} />
      <figcaption><span>{fr ? 'Placement sur sol libre' : 'Open-floor placement'}</span><span>{fr ? 'Scan réel · Point de vue 048' : 'Real scan · Viewpoint 048'}</span></figcaption>
    </figure>;
  }

  if (project.slug === 'arabic-structured-ie') {
    return <figure className={`project-figure visual-arabic${detail ? ' figure-detail' : ''}`}>
      <div className="extract-visual">
        <div className="extract-input"><small>{fr ? '01 · Entrée en arabe' : '01 · Arabic input'}</small><p lang="ar" dir="rtl">حدّد منطقة العمليات</p></div>
        <span className="extract-arrow" aria-hidden="true">↓</span>
        <div className="extract-output"><small>{fr ? '02 · Validation du schéma' : '02 · Schema validation'}</small><code><span>{'{'}</span><br />{'  '}"areas_of_operation": […],<br />{'  '}"tactical_lines": […],<br />{'  '}"forces": […]<br /><span>{'}'}</span></code></div>
      </div>
      <figcaption><span>{fr ? 'Entrée → données structurées' : 'Input → structured data'}</span><span>Illustration</span></figcaption>
    </figure>;
  }

  if (project.slug === 'numpy-mlp-from-scratch') {
    return <figure className={`project-figure visual-network${detail ? ' figure-detail' : ''}`}>
      <div className="network-area"><Network /><div className="network-key"><span>Pixels</span><span>{fr ? 'Couche cachée' : 'Hidden layer'}</span><span>{fr ? 'Scores de classes' : 'Class scores'}</span></div></div>
      <figcaption><span>{fr ? 'Réseau de neurones dense' : 'Dense neural network'}</span><span>{fr ? 'Schéma' : 'Schematic'}</span></figcaption>
    </figure>;
  }

  if (project.slug === 'stethospeech-silent-speech') return <figure className={`project-figure visual-signal${detail ? ' figure-detail' : ''}`}>
    <div className="signal-area"><span className="signal-label">{fr ? 'Murmure non audible' : 'Non-audible murmur'}</span><Signal /><div className="signal-key"><span>{fr ? 'Microphone de contact' : 'Contact microphone'}</span><span>→</span><span>{fr ? 'Représentation vocale' : 'Speech representation'}</span></div></div>
    <figcaption><span>{fr ? 'Pipeline de parole silencieuse' : 'Silent speech pipeline'}</span><span>Illustration</span></figcaption>
  </figure>;

  if (project.slug === 'deep-q-learning') return <figure className={`project-figure visual-research${detail ? ' figure-detail' : ''}`}>
    <img src={`${base}media/dqn-results.png`} width="1400" height="780" loading="lazy" decoding="async" alt={fr ? 'Retours d’évaluation moyens sur trois graines pour DQN, Double DQN et réseaux Dueling sur six environnements. Pong reste proche de −21 ; les scores sur TreasureGrid restent faibles.' : 'Three-seed mean evaluation returns for DQN, Double DQN and dueling networks across six environments. Pong remains near minus 21; TreasureGrid returns remain low.'} />
    <figcaption><span>{fr ? 'Exécutions d’origine · moyenne ± écart-type empirique' : 'Original runs · seed mean ± sample SD'}</span><a href={`${base}media/dqn-results.png`}>{fr ? 'Ouvrir le graphique en grand format' : 'Open full-size chart'}</a></figcaption>
  </figure>;

  if (project.slug === 'panoriha-advanced') return <figure className={`project-figure visual-spatial${detail ? ' figure-detail' : ''}`}>
    <img src={`${base}media/evidence/panoriha_courtyard.webp`} width="1280" height="800" loading={detail ? 'eager' : 'lazy'} decoding="async" alt={fr ? 'Visite virtuelle 360° Three.js de la cour de l’ESI-SBA issue d’un assemblage Autopanogiga Canon EOS M50' : 'Panoriha Three.js 360-degree viewer of the ESI-SBA courtyard stitched with Autopanogiga from Canon EOS M50 captures'} />
    <figcaption><span>{fr ? 'Panoriha 360 · Visite campus ESI-SBA' : 'Panoriha 360 · ESI-SBA campus tour'}</span><span>{fr ? 'Canon EOS M50 + Autopanogiga' : 'Canon EOS M50 + Autopanogiga'}</span></figcaption>
  </figure>;

  if (project.slug === 'voice-tutoring-prototype') return <figure className={`project-figure visual-research${detail ? ' figure-detail' : ''}`}>
    <img src={`${base}media/evidence/lms_home.webp`} width="1280" height="800" loading={detail ? 'eager' : 'lazy'} decoding="async" alt={fr ? 'Tableau de bord Converso du prototype de tutorat vocal montrant les tuteurs IA et le journal de sessions' : 'Converso Voice Tutoring dashboard showing AI tutor cards, recent sessions, and companion builder CTA'} />
    <figcaption><span>{fr ? 'Tutorat vocal Converso' : 'Converso Voice Tutoring'}</span><span>{fr ? 'Vitrine React + Vapi en ligne' : 'Live React + Vapi UI showcase'}</span></figcaption>
  </figure>;

  const workflows = workflowsByLang[lang];
  const steps = workflows[project.slug] ?? [
    [fr ? 'Problème' : 'Problem', project.category],
    [fr ? 'Implémentation' : 'Implementation', project.stack.slice(0, 2).join(' · ')],
    [fr ? 'Preuves' : 'Evidence', project.status],
  ];
  return <figure className={`project-figure visual-system${detail ? ' figure-detail' : ''}`}>
    <div className="operations-diagram">{steps.map(([title, body], i) => <div key={title}><small>0{i + 1}</small><strong>{title}</strong><span>{body}</span></div>)}</div>
    <figcaption><span>{project.title}</span><span>{fr ? 'Schéma d’architecture' : 'Architecture schematic'}</span></figcaption>
  </figure>;
}
