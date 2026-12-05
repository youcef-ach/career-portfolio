import type { Lang } from './profiles';

const directory = 'media/azurid-field/';
const showPlaceholders = process.env.SITE_PUBLIC === 'false';

const stillsMeta = {
  facility: { large: 1440, small: 720, height: 656 },
  measurement: { large: 1440, small: 720, height: 655 },
  elevation: { large: 1440, small: 720, height: 657 },
  slope: { large: 1440, small: 720, height: 657 },
} as const;

const stillsAlt: Record<Lang, Record<keyof typeof stillsMeta, string>> = {
  en: {
    facility: 'AzuridTwinUp desktop browser viewer displaying the 550-station terrestrial industrial plant dollhouse with 3D/360 switcher and GIS sidebar controls.',
    measurement: 'AzuridTwinUp browser viewer in 360-degree mode with the left measurement drawer open: two points on a walkway span 3.31 indicative uncalibrated model units.',
    elevation: 'AzuridTwinUp drone survey browser viewer showing elevation gradient and contour rings across the reconstructed road corridor and hillside.',
    slope: 'AzuridTwinUp drone survey browser viewer showing the 0–60°+ slope heatmap and red critical (>=35°) steep-bank overlay with legend.',
  },
  fr: {
    facility: 'Visualiseur navigateur AzuridTwinUp affichant la vue maquette du site industriel terrestre à 550 stations avec sélecteur 3D/360° et panneau latéral SIG.',
    measurement: 'Visualiseur navigateur AzuridTwinUp en mode 360° avec le tiroir de mesure gauche ouvert : deux points sur une passerelle indiquent 3,31 unités indicatives non étalonnées du modèle.',
    elevation: 'Visualiseur navigateur de levé par drone AzuridTwinUp affichant le dégradé d’altitude et les courbes de niveau sur le corridor routier et le versant reconstruits.',
    slope: 'Visualiseur navigateur de levé par drone AzuridTwinUp affichant la carte thermique de pente 0–60°+ et la superposition rouge critique (≥ 35°) avec légende.',
  },
};

const clipsMeta = {
  industrial: { width: 1280, height: 584, duration: 27 },
  mobile: { width: 450, height: 1008, duration: 29 },
  corridor: { width: 1280, height: 584, duration: 15 },
} as const;

const rawDroneFrames = [
  { id: '0313', time: '12:42:18', yaw: '-1.4°', noteEn: 'Entry sweep over southern bend approach', noteFr: 'Approche d’entrée sur l’arc sud du virage' },
  { id: '0314', time: '12:42:20', yaw: '-2.8°', noteEn: 'Lateral step +2 s · moving cars shift along curve', noteFr: 'Pas latéral +2 s · véhicules en mouvement dans la courbe' },
  { id: '0315', time: '12:42:22', yaw: '-8.3°', noteEn: 'Apex framing over roadside compound and berm', noteFr: 'Cadrage au sommet au-dessus du bâtiment et du talus' },
  { id: '0316', time: '12:42:24', yaw: '-10.6°', noteEn: 'Eastbound progression · stepped retaining wall', noteFr: 'Progression est · mur de soutènement en gradins' },
  { id: '0317', time: '12:42:26', yaw: '-14.7°', noteEn: 'Exit baseline closing full hairpin overlap', noteFr: 'Ligne de base de sortie fermant le recouvrement du lacet' },
] as const;

const clipsCopy: Record<Lang, Record<keyof typeof clipsMeta, { label: string; caption: string }>> = {
  en: {
    industrial: {
      label: 'Desktop browser inspection',
      caption: 'Desktop browser session: orbiting the 3D dollhouse, entering a registered 360° panorama while safety zones remain anchored, and panning across structural piping.',
    },
    mobile: {
      label: 'Mobile Chrome session (OPPO A38)',
      caption: 'Mobile Chromium capture on OPPO A38: touch orbit around the industrial dollhouse, descending to ground level, and inspecting the equipment safety tag.',
    },
    corridor: {
      label: 'Aerial corridor navigation',
      caption: 'Browser drone survey view: orbiting along the hillside road bend with streamed 3D Tiles geometry and live scene coordinates.',
    },
  },
  fr: {
    industrial: {
      label: 'Inspection navigateur sur ordinateur',
      caption: 'Session navigateur sur ordinateur : orbite autour de la maquette 3D, entrée dans un panorama 360° recalé avec maintien des zones de sécurité, puis panoramique le long de la tuyauterie structurelle.',
    },
    mobile: {
      label: 'Session Chrome mobile (OPPO A38)',
      caption: 'Capture Chromium mobile sur OPPO A38 : orbite tactile autour de la maquette industrielle, descente au niveau du sol et inspection de l’étiquette de sécurité d’un équipement.',
    },
    corridor: {
      label: 'Navigation sur corridor aérien',
      caption: 'Vue navigateur de levé par drone : orbite le long du virage routier à flanc de colline avec géométrie 3D Tiles en streaming et coordonnées de scène en direct.',
    },
  },
};

export const fieldAssets = [
  ...Object.entries(stillsMeta).flatMap(([name, size]) =>
    [size.small, size.large].map(width => directory + name + '-' + width + '.webp'),
  ),
  ...rawDroneFrames.flatMap(frame =>
    [640, 1280].map(width => `${directory}corridor-raw-${frame.id}-${width}.webp`),
  ),
  ...[640, 1280].flatMap(width => [
    `${directory}fiat-aerial-0801-${width}.webp`,
    `${directory}fiat-ground-111547-${width}.webp`,
  ]),
  ...Object.keys(clipsMeta).flatMap(name => ['.mp4', '-poster.webp', '.vtt'].map(suffix => directory + name + suffix)),
  `${directory}azurid-registration-geometry.png`,
  `${directory}azurid-pipeline-benchmarks.png`,
];

export function FieldImage({ base, lang = 'en', name, sizes, priority = false }: {
  base: string; lang?: Lang; name: keyof typeof stillsMeta; sizes: string; priority?: boolean;
}) {
  const { large, small, height } = stillsMeta[name];
  const alt = stillsAlt[lang][name];
  const prefix = base + directory + name + '-';
  return <img src={prefix + large + '.webp'} srcSet={`${prefix}${small}.webp ${small}w, ${prefix}${large}.webp ${large}w`}
    sizes={sizes} width={large} height={height} alt={alt} decoding="async"
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />;
}

function Recording({ base, lang = 'en', name }: { base: string; lang?: Lang; name: keyof typeof clipsMeta }) {
  const meta = clipsMeta[name];
  const copy = clipsCopy[lang][name];
  const prefix = base + directory + name;
  return <figure className={'case-evidence field-clip clip-' + name}>
    <video width={meta.width} height={meta.height} controls playsInline preload="none"
      poster={prefix + '-poster.webp'} aria-label={copy.label} aria-describedby={name + '-description'}>
      <source src={prefix + '.mp4'} type="video/mp4" />
      <track kind="captions" src={prefix + '.vtt'} srcLang="en" label={lang === 'fr' ? 'Légendes visuelles (en anglais)' : 'English visual captions'} />
    </video>
    <figcaption id={name + '-description'}><strong>{copy.label} · {meta.duration} s</strong>{copy.caption}</figcaption>
  </figure>;
}

function CapturePlaceholder({ lang = 'en', slotId, tool, title, suggestedSource, targetFile }: {
  lang?: Lang;
  slotId: string;
  tool: string;
  title: string;
  suggestedSource: string;
  targetFile: string;
}) {
  if (!showPlaceholders) return null;
  const fr = lang === 'fr';
  return <aside className="capture-placeholder" aria-label={fr ? `Emplacement de capture en attente ${slotId}` : `Pending capture slot ${slotId}`}>
    <div className="capture-placeholder-head">
      <span className="capture-placeholder-badge">{fr ? `Emplacement ${slotId} · Capture en attente` : `Capture slot ${slotId} · Pending screenshot`}</span>
      <span className="capture-placeholder-tool">{tool}</span>
    </div>
    <h4>{title}</h4>
    <p>{suggestedSource}</p>
    <code>{fr ? `Cible de ressource : public/${directory}${targetFile}` : `Target asset hook: public/${directory}${targetFile}`}</code>
  </aside>;
}

function RawDroneSequence({ base, lang = 'en' }: { base: string; lang?: Lang }) {
  const fr = lang === 'fr';
  const [lead, ...rest] = rawDroneFrames;
  const imgProps = (frame: (typeof rawDroneFrames)[number], sizes: string, eager = false) => ({
    src: `${base}${directory}corridor-raw-${frame.id}-1280.webp`,
    srcSet: `${base}${directory}corridor-raw-${frame.id}-640.webp 640w, ${base}${directory}corridor-raw-${frame.id}-1280.webp 1280w`,
    sizes,
    width: 1280,
    height: 720,
    loading: (eager ? 'eager' : 'lazy') as 'eager' | 'lazy',
    decoding: 'async' as const,
  });

  return <div className="raw-drone-strip">
    <h3>{fr ? 'Exemples d’images drone originales → corridor 3D, MNS/MNT et orthophoto' : 'Original drone inputs → reconstructed 3D corridor, DSM/DTM & orthophoto'}</h3>
    <p>
      {fr
        ? 'Cinq clichés obliques séquentiels (DJI FC3682, 4000×2250, 6,72 mm / équiv. 24 mm, f/1,7, ~35,4 m d’altitude relative, 10 oct. 2026 à 2 s d’intervalle) illustrant les données terrain brutes à partir desquelles le maillage 3D Tiles, les courbes d’altitude, la carte des pentes et les livrables SIG (orthophoto, MNS, MNT) ont été générés. On y observe également la circulation routière dynamique entre images consécutives.'
        : 'Five sequential oblique captures (DJI FC3682, 4000×2250, 6.72 mm / 24 mm eq, f/1.7, ~35.4 m AGL, 10 Oct 2026 at 2 s intervals) showing the raw field photographs used to reconstruct the 3D Tiles corridor mesh, elevation contours, slope hazard overlay, and GIS derivatives (orthophoto, DSM, DTM). Dynamic highway vehicles shifting across adjacent frames must also be filtered or masked during dense MVS texture blending.'}
    </p>
    <figure className="raw-drone-lead">
      <img
        {...imgProps(lead, '(max-width: 760px) 92vw, 720px')}
        alt={fr
          ? `Image drone originale DJI_${lead.id}.JPG du lacet routier, du bâtiment aux murs roses et du talus en gradins`
          : `Original drone frame DJI_${lead.id}.JPG capturing the hairpin road bend, pink roadside compound, and stepped embankment`}
      />
      <figcaption>
        <strong>DJI_{lead.id}.JPG · {lead.time} ({fr ? 'lacet routier' : 'hairpin bend'})</strong>
        {fr ? `${lead.noteFr} · lacet vol ${lead.yaw}` : `${lead.noteEn} · flight yaw ${lead.yaw}`}
      </figcaption>
    </figure>
    <div className="raw-drone-grid">
      {rest.map(frame => (
        <figure key={frame.id}>
          <img
            {...imgProps(frame, '(max-width: 650px) 44vw, 355px')}
            alt={fr
              ? `Image drone séquentielle DJI_${frame.id}.JPG prise à ${frame.time}`
              : `Sequential drone frame DJI_${frame.id}.JPG captured at ${frame.time}`}
          />
          <figcaption>
            <strong>DJI_{frame.id}.JPG · {frame.time}</strong>
            {fr ? frame.noteFr : frame.noteEn}
          </figcaption>
        </figure>
      ))}
    </div>
    <p className="raw-drone-summary">
      {fr
        ? 'Produits photogrammétriques générés en aval : maillage 3D texturé (glTF/3D Tiles), orthophotographie redressée, MNS (surface incluant bâti et végétation), MNT (sol nu), couche de pente critique ≥ 35° et nuage COPC/LAS.'
        : 'Downstream photogrammetric outputs: textured 3D mesh (glTF / 3D Tiles), true orthophoto, DSM (surface including structures & vegetation), bare-earth DTM, ≥ 35° slope overlay, and COPC/LAS point cloud.'}
      <br />
      <a className="text-link" href="#corridor-outputs">
        {fr ? 'Voir le maillage corridor 3D, les courbes d’altitude et la carte de pente reconstruits ↓' : 'Inspect reconstructed 3D corridor, elevation contours & slope outputs ↓'}
      </a>
    </p>
  </div>;
}

const fiatSamplePair = [
  {
    stem: 'fiat-aerial-0801',
    code: 'DJI_0801.JPG · +42,8 m AGL',
    codeEn: 'DJI_0801.JPG · +42.8 m AGL',
    altFr: 'Vue drone oblique DJI_0801.JPG au-dessus des portiques d’acier répétitifs, de la dalle béton et du bardage latéral',
    altEn: 'Oblique aerial frame DJI_0801.JPG looking down across repeating steel portal bays, concrete floor slab, and insulated side wall',
    capFr: 'Drone FC3682 (4000×2250 · 24 mm éq. · tangage -12,4° · alt. EXIF 63,45 m). Vue plongeante sur la trame supérieure des portiques.',
    capEn: 'Drone FC3682 (4000×2250 · 24 mm eq · pitch -12.4° · EXIF alt 63.45 m). Downward oblique sweep across the upper truss bays.',
  },
  {
    stem: 'fiat-ground-111547',
    code: '20261022_111547.jpg · Sol ~1,6 m',
    codeEn: '20261022_111547.jpg · Ground ~1.6 m',
    altFr: 'Vue terrestre grand-angle 20261022_111547.jpg à l’intérieur de la halle en acier montrant six portiques répétitifs, ombres sur dalle béton et ciel bleu',
    altEn: 'Ground-level wide frame 20261022_111547.jpg inside the open steel bay showing six repeating portal frames, slab shadows, and sky',
    capFr: 'Galaxy S23 Ultra (8160×4592 · 23 mm éq. · alt. EXIF 152,07 m). Vue rasante contre ciel saturé et six travées identiques.',
    capEn: 'Galaxy S23 Ultra (8160×4592 · 23 mm eq · EXIF alt 152.07 m). Upward wide view against bright sky with six identical trusses.',
  },
] as const;

function FiatFusionStudy({ base, lang = 'en' }: { base: string; lang?: Lang }) {
  const fr = lang === 'fr';
  const visualPair = <div className="raw-drone-grid fiat-pair-grid">
    {fiatSamplePair.map(item => (
      <figure key={item.stem}>
        <img
          src={`${base}${directory}${item.stem}-1280.webp`}
          srcSet={`${base}${directory}${item.stem}-640.webp 640w, ${base}${directory}${item.stem}-1280.webp 1280w`}
          sizes="(max-width: 650px) 92vw, 355px"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          alt={fr ? item.altFr : item.altEn}
        />
        <figcaption>
          <strong>{fr ? item.code : item.codeEn}</strong>
          {fr ? item.capFr : item.capEn}
        </figcaption>
      </figure>
    ))}
  </div>;

  if (fr) {
    return <div className="decision">
      <h3>Étude de cas usine FIAT : fusion drone + terrestre et fragmentation en composantes</h3>
      <p>
        Lors de l’assemblage de <strong>3 331 images sur l’usine FIAT</strong> mêlant prises de vue drone (<code>DJI FC3682</code>, <code>4000×2250</code>) et clichés terrestres à hauteur d’homme (<code>Samsung Galaxy S23 Ultra</code>, <code>8160×4592</code>, lot de <code>1 029</code> images + trames vidéo extraites), <strong>RealityScan</strong> a systématiquement fragmenté l’alignement en <strong>plusieurs composantes déconnectées</strong> au lieu d’un bloc unique cohérent.
      </p>
      {visualPair}
      <p>
        L’inspection visuelle et EXIF/XMP des clichés appariés ci-dessus (espacés de ~15 m au sol dans la même zone de halle) isole quatre verrous géométriques et radiométriques : (1) <strong>une discontinuité angulaire quasi orthogonale (~80–90°)</strong> — les vues aériennes plongeantes (<code>DJI_0801.JPG</code>, <code>+42,8 m</code> AGL) observent la nappe supérieure sur sol/toiture alors que les vues au sol (<code>20261022_111547.jpg</code>) visent de fines poutres d’acier à contre-jour sur ciel bleu saturé, privant SIFT/Harris de patchs planaires communs sans anneaux intermédiaires à <code>5–10 m</code> ; (2) <strong>une répétitivité structurelle extrême</strong> sur six travées identiques (goussets boulonnés, ombres linéaires et dalle béton uniforme) induisant un aliasing des correspondances d’une travée à l’autre ; (3) <strong>un conflit d’a priori GNSS/altimétriques et d’optique</strong> entre poses drone (<code>alt. EXIF 63,45 m</code>, exposition unique <code>ISO 100</code>) et smartphone (<code>152,07 m</code> sur <code>111547</code>, dérivant de <code>152</code> à <code>211 m</code> sur le parcours avec fusion HDR/OIS <code>ISO 10</code>) conjugué aux écarts d’ensoleillement inter-fenêtres ; et (4) <strong>des doublons à ligne de base quasi nulle</strong> dans la marche (ex. <code>20261022_111547.jpg</code> et <code>20261022_111547(0).jpg</code> déclenchées à <code>0,72 s</code> d’intervalle aux mêmes coordonnées <code>35,490855, -0,609875</code>), injectant des rayons mal conditionnés.
      </p>
      <p>
        <strong>Action corrective et résultat honnête :</strong> en désactivant le verrouillage GPS rigide, en isolant les groupes d’étalonnage par capteur/zoom, en posant des <strong>points de contrôle (Control Points)</strong> manuels sur des nœuds structurels identifiés et en guidant les itérations par <strong>analyse de qualité d’alignement</strong> (résidus de reprojection et graphe des caméras faibles), les sous-composantes principales ont fusionné proprement. En revanche, <strong>un alignement parfait à 100 % de toutes les images en une seule composante est resté hors d’atteinte</strong> sans capture synchrone multi-altitudes ni cibles GCP topographiques — justifiant le recours prioritaire au <strong>LiDAR terrestre Matterport Pro3 (E57)</strong> dans les halles métalliques denses.
      </p>
    </div>;
  }

  return <div className="decision">
    <h3>FIAT plant case study: aerial + terrestrial fusion and multi-component fragmentation</h3>
    <p>
      When combining <strong>3,331 FIAT plant images</strong> across oblique drone sweeps (<code>DJI FC3682</code>, <code>4000×2250</code>) and eye-level ground photography (<code>Samsung Galaxy S23 Ultra</code>, <code>8160×4592</code>, <code>1,029</code> ground shots plus extracted drone video TIFFs), <strong>RealityScan</strong> repeatedly fragmented the bundle into <strong>multiple disconnected components</strong> instead of converging into a single coherent alignment.
    </p>
    {visualPair}
    <p>
      Inspecting paired captures ~15 m apart over the same structural bay isolates four geometric and calibration bottlenecks: (1) <strong>near-orthogonal ~80–90° viewpoint discontinuity</strong>—downward oblique drone frames (<code>DJI_0801.JPG</code>, <code>+42.8 m</code> AGL) observe rafters against slab and cladding, whereas upward ground shots (<code>20261022_111547.jpg</code>) silhouette slender girders against bright blue sky, starving local planar descriptors of shared matches without intermediate <code>5–10 m</code> orbit rings; (2) <strong>severe repetitive bay aliasing</strong> across six identical steel portal trusses, bolted splice gussets, and uniform shadow-striped concrete causing sparse tie points to snap onto adjacent bays; (3) <strong>conflicting GNSS/altitude priors &amp; sensor mismatch</strong> between fixed-optics drone EXIF (<code>alt 63.45 m</code>, single-exposure <code>ISO 100</code>) and smartphone captures (<code>152.07 m</code> on <code>111547</code>, shifting between <code>152 m</code> and <code>211 m</code> across the walk with multi-frame OIS/HDR at <code>ISO 10</code>), alongside cross-window shadow drift; and (4) <strong>near-zero-baseline shutter duplicates</strong> (such as <code>20261022_111547.jpg</code> and <code>20261022_111547(0).jpg</code> captured <code>0.72 s</code> apart at identical GNSS <code>35.490855, -0.609875</code>) adding ill-conditioned ray pairs unless pruned.
    </p>
    <p>
      <strong>Corrective action &amp; honest outcome:</strong> disabling rigid GPS position priors, separating per-sensor and per-zoom calibration groups, tagging manual <strong>Control Points (CPs)</strong> on invariant structural junctions, and pruning weak links via <strong>alignment quality analysis</strong> (reprojection residuals and camera connectivity graphs) merged major structural sub-components cleanly. However, <strong>a 100%-unified single-component alignment of every aerial and terrestrial shot remained infeasible</strong> without synchronous multi-altitude bridging rings and surveyed GCP markers—directly motivating active <strong>Matterport Pro3 E57</strong> LiDAR inside dense, repetitive metalwork interiors.
    </p>
  </div>;
}

export function ProcessingDiagram({ lang = 'en' }: { lang?: Lang }) {
  if (lang === 'fr') {
    return <figure className="processing-diagram">
      <figcaption>Pipeline exécuté en 11 étapes d’ingestion spatiale et de diffusion navigateur (azt_pipeline)</figcaption>
      <ol>
        <li><strong>Ingestion et permutation (Étapes B/C/E/G)</strong><span>Décodage des nuages de points E57, des poses scanner et des cubemaps ; permutation sans perte des faces (Set A) ; conversion OBJ MatterPak avec simplification LOD Meshopt.</span></li>
        <li><strong>Réconciliation spatiale (Étape D)</strong><span>Vérification de la norme unitaire des quaternions (&lt; 1e-3), contrôle que chaque origine scanner se situe dans l’AABB du maillage (+1,5 m de marge) et validation de la hauteur du trépied par lancer de rayon vers -Z.</span></li>
        <li><strong>Quadtree et KTX2 (Étapes F/H/I)</strong><span>Assemblage des aperçus équirectangulaires, découpe de chaque face en 1 tuile L0 + 16 tuiles L1 (102 tuiles/station) et encodage BasisU ETC1S vers Texture2DArray WebGL2.</span></li>
        <li><strong>Validation et publication (Étapes J/K/L)</strong><span>Validation TypeScript des contrats et du décompte de tuiles, signature SHA-256 des archives de livraison, dépôt sur MinIO via NestJS/Prisma et streaming à la demande sous Three.js.</span></li>
      </ol>
    </figure>;
  }

  return <figure className="processing-diagram">
    <figcaption>Executed 11-stage spatial ingestion and browser delivery pipeline (azt_pipeline)</figcaption>
    <ol>
      <li><strong>Ingest &amp; permute (Stages B/C/E/G)</strong><span>Decode E57 point clouds, scanner poses, and cubemaps; apply lossless Set A face permutations; convert MatterPak OBJ with Meshopt LOD simplification.</span></li>
      <li><strong>Spatial reconciliation (Stage D)</strong><span>Enforce unit-norm quaternions (&lt; 1e-3), verify all scanner origins lie inside mesh AABB (+1.5 m buffer), and sanity-check tripod elevation by downward -Z raycast.</span></li>
      <li><strong>Quadtree &amp; KTX2 (Stages F/H/I)</strong><span>Stitch equirectangular flight previews, slice each face into 1 L0 + 16 L1 tiles (102 tiles/station), and BasisU ETC1S-encode to WebGL2 Texture2DArray.</span></li>
      <li><strong>Validate &amp; publish (Stages J/K/L)</strong><span>Run TypeScript contract &amp; tile-count validator, SHA-256 sign release archives, upload to MinIO via NestJS/Prisma, and stream on demand in Three.js.</span></li>
    </ol>
  </figure>;
}

export function AzuridCaseStudyContent({ base, email, lang = 'en' }: { base: string; email: string; lang?: Lang }) {
  if (lang === 'fr') {
    return <>
      <section id="overview">
        <p className="eyebrow">01 · Vue d’ensemble et responsabilité technique</p>
        <h2>De la capture terrain brute à l’informatique spatiale sur navigateur</h2>
        <p>
          Les jumeaux numériques industriels échouent silencieusement lorsqu’on réduit la 3D web à « afficher un GLB texturé dans un canvas ». Sur l’ensemble des acquisitions d’Azurid (sites pétroliers et gaziers, usines automobiles/industrielles et infrastructures civiles), j’ai assuré <strong>l’architecture complète, la planification technique et l’implémentation</strong> du pipeline de traitement géométrique/textural ainsi que du client d’inspection WebGL2 sous Three.js.
        </p>
        <div className="case-scope-grid">
          <div className="case-scope-card">
            <span className="eyebrow">Moteurs commerciaux utilisés</span>
            <h3>Photogrammétrie et SIG</h3>
            <p><strong>RealityScan 2.2</strong> et <strong>Agisoft Metashape Pro</strong> pour l’ajustement de faisceaux SfM et la reconstruction dense MVS ; <strong>QGIS 3.44</strong> (<code>EPSG:32630</code>) pour le contrôle raster/LAS ; relevés <strong>Matterport Pro3</strong> E57/MatterPak.</p>
          </div>
          <div className="case-scope-card">
            <span className="eyebrow">Systèmes développés sur mesure</span>
            <h3>Pipeline, shaders et plateforme</h3>
            <p><strong>Python (<code>dji_pipeline.py</code>, <code>azt_pipeline</code>)</strong> pour l’extraction vidéo-TIFF avec télémétrie contrôlée, le décodage E57 et les contrôles spatiaux ; shaders <strong>Three.js / GLSL ES 3.00</strong> ; backend <strong>NestJS / Prisma / MinIO / BullMQ</strong>.</p>
          </div>
        </div>
      </section>

      <section id="acquisition">
        <p className="eyebrow">02 · Acquisition physique et prétraitement multicapteur</p>
        <h2>Fusionner relevés LiDAR, photos drone et trames vidéo sous garde-fous</h2>
        <p>
          Sur des sites industriels en exploitation et des corridors routiers, j’ai combiné deux modalités complémentaires de capture : des relevés terrestres <strong>Matterport Pro3</strong> par lumière structurée/LiDAR (exportant des nuages de points <code>E57</code> de plusieurs dizaines de gigaoctets, quaternions de stations, faces cubemap et maillages MatterPak sur <strong>El-Merk 02</strong> [550 stations, 39,85 Go E57], <strong>Blida</strong> [44,03 Go] et <strong>Four-Intérieur</strong> [10 stations, 1,32 Go]) et de la photogrammétrie aérienne/terrestre (<strong>3 331 images sur l’usine FIAT</strong> mêlant clichés DJI FC3682 4000×2250, gros plans Samsung Galaxy S23 Ultra 8160×4592 au sol et 22 vidéos DJI extraites ; plus <strong>2 044 entrées</strong> assemblées sur corridor routier).
        </p>

        <div className="decision">
          <h3>Extracteur vidéo-vers-TIFF pour la photogrammétrie (dji_pipeline.py v1.1)</h3>
          <p>
            Lorsque les contraintes de terrain imposaient des balayages vidéo continus par drone (<code>47,95 fps</code>) en complément des clichés fixes, une extraction naïve de trames faisait échouer l’alignement SfM : le zoom numérique variable modifiait les paramètres intrinsèques en vol, les conteneurs MP4 réparés décalaient la synchronisation des sous-titres et la hauteur relative de décollage <code>H</code> faussait l’altitude du bloc si elle était prise pour une altitude ellipsoïdale.
          </p>
          <p>
            Pour résoudre ce problème proprement, j’ai développé <strong><code>dji_pipeline.py</code></strong> (629 lignes) autour de garde-fous photogrammétriques stricts : décodage TIFF LZW <code>rgb24</code> natif synchronisé via les horodatages de présentation FFmpeg <code>showinfo</code> (<code>PTS</code> + <code>--time-offset</code> explicite pour fichiers réparés), séparation automatique des transitions de zoom (<code>_Z1000</code>, <code>_Z1011</code>, <code>_Z1063</code>, <code>_Z1107</code>–<code>Z1999</code>) en groupes d’étalonnage <code>.imagelist</code> distincts pour RealityScan/Metashape, calcul de netteté par variance du laplacien, validation complète par <code>ExifTool</code> (zéro erreur ni avertissement) et contrôle d’intégrité SHA-256 bit à bit des tampons pixels avant et après marquage.
          </p>
          <p>
            De manière tout aussi déterminante, le script <strong>omet volontairement</strong> <code>GPSAltitude</code>, <code>AbsoluteAltitude</code>, <code>GimbalPitch/Yaw/RollDegree</code> et les horodatages non vérifiés, tout en consignant la quantification à 4 décimales du GPS SRT DJI (<code>~11,1 m N–S × ~9,2 m E–O</code>). Sur <strong>22 vidéos FIAT</strong>, il a produit <strong>945 TIFF 2720×1530 validés</strong>, puis <strong>1 001 TIFF 1920×1080 validés</strong> fusionnés avec <strong>1 043 photos fixes</strong> sur la session corridor ; un premier pilote SfM visuel de 80 trames a aligné <strong>80/80 caméras en 1 composante</strong> avec <strong>83 192 points de liaison valides</strong> (105,27 s) sans a priori de position ni d’attitude.
          </p>
        </div>

        <RawDroneSequence base={base} lang={lang} />

        <CapturePlaceholder
          lang={lang}
          slotId="RS-01"
          tool="RealityScan 2.2"
          title="Nuage de points de liaison aérien/terrestre multicapteur et cônes de prise de vue"
          suggestedSource="Jeu conseillé : bloc FIAT Oran (F:/others/fiat 21 10 2026/photogrametrie — 2 386 photos mixtes DJI + S23 Ultra + 945 TIFF vidéo) ou Corridor routier (F:/images — 2 044 photos et TIFF vidéo)."
          targetFile="slot-rs-overview.png"
        />
        <CapturePlaceholder
          lang={lang}
          slotId="CC-01"
          tool="CloudCompare"
          title="Nuage de points RVB E57 terrestre dense avant décimation WebGL"
          suggestedSource="Jeu conseillé : F:/e_57/cloud_0.e57 (24,47 Go) ou Four-Intérieur portfolio-evidence/20261204/01-source/cloud_0.e57 (1,32 Go) montrant les stations scanner et les conduites."
          targetFile="slot-cc-e57.png"
        />
      </section>

      <section id="troubleshooting">
        <p className="eyebrow">03 · Diagnostic de reconstruction et d’alignement</p>
        <h2>Isoler les défaillances géométriques, radiométriques et de repères</h2>
        <p>
          Les grandes scènes industrielles mettent régulièrement en échec les chaînes photogrammétriques par défaut. Plutôt que de considérer les moteurs de reconstruction comme des boîtes noires, j’ai isolé les causes racines au niveau de l’appariement de descripteurs, de l’auto-étalonnage et des transformations monde-vers-GPU :
        </p>

        <div className="case-table-wrap">
          <table className="case-table">
            <thead>
              <tr>
                <th>Problème observé</th>
                <th>Analyse de cause racine</th>
                <th>Action corrective</th>
                <th>Validation et limite restante</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Problème observé"><strong>Structures métalliques répétitives et lacunes</strong></td>
                <td data-label="Analyse de cause racine">Les bardages industriels réfléchissants et racks de tuyauterie répétés génèrent des correspondances SIFT/AKAZE ambiguës et une triangulation clairsemée.</td>
                <td data-label="Action corrective">Ajout de vues obliques rapprochées au sol (<code>8160×4592</code> S23 Ultra) et priorité au LiDAR <code>E57</code> Matterport dans les travées sombres ou métalliques.</td>
                <td data-label="Validation et limite restante">Suppression des principaux vides structurels pour l’inspection ; la spécularité des conduites dégrade encore le MVS passif sans LiDAR actif.</td>
              </tr>
              <tr>
                <td data-label="Problème observé"><strong>Blocs vidéo désalignés et effet cuvette</strong></td>
                <td data-label="Analyse de cause racine">Regrouper les photos fixes (<code>4000×2250</code>) avec des trames vidéo zoomées, ou laisser la hauteur relative <code>H</code> agir comme altitude absolue, corrompt l’optimisation focale/radiale.</td>
                <td data-label="Action corrective">Groupes d’étalonnage stricts par zoom et capteur (<code>dji_pipeline.py</code>) et réglage <code>Absolute pose → Unknown</code> pour les vidéos lors de l’initialisation SfM.</td>
                <td data-label="Validation et limite restante">Convergence <code>80/80</code> du pilote en 1 composante (83k points de liaison) ; la RMSE globale du corridor multi-milliers d’images reste non étalonnée sans GCP.</td>
              </tr>
              <tr>
                <td data-label="Problème observé"><strong>Tremblement des sommets WebGL et dérive des cônes</strong></td>
                <td data-label="Analyse de cause racine">Les coordonnées UTM Zone 30N (ex. <code>701 983 E, 3 809 659 N</code>) saturent la mantisse <code>float32</code> IEEE-754 (~7 chiffres), provoquant des sauts de maillage et un désalignement caméra.</td>
                <td data-label="Action corrective">Implémentation de <code>SpatialFrameAdapter.ts</code> : conversions <code>Float64</code> WGS84 ↔ ECEF ↔ UTM recentrées sur une origine locale côté CPU avant envoi à WebGL2.</td>
                <td data-label="Validation et limite restante">Suppression du jitter entre Cesium 3D Tiles et GLB locaux ; la précision géodésique absolue reste tributaire des transformations GCP amont.</td>
              </tr>
              <tr>
                <td data-label="Problème observé"><strong>Orientation Z-up vs Y-up et écart ortho/maillage</strong></td>
                <td data-label="Analyse de cause racine">Les exports Matterport/CAO arrivent en repère direct <code>+Z-up</code> avec quaternions <code>[w,x,y,z]</code>, alors que Three.js attend <code>+Y-up</code> en <code>[x,y,z,w]</code> et les orthophotographies/MNS incluent les toitures contrairement aux MNT sol nu.</td>
                <td data-label="Action corrective">Réconciliation explicite des axes en Python/TS ; contrôle croisé de <code>orthophoto.tif</code>, <code>dsm.tif</code>, <code>dtm.tif</code>, <code>diff.tif</code> et <code>points.las</code> dans <code>QGIS 3.44</code> (<code>EPSG:32630</code>).</td>
                <td data-label="Validation et limite restante">Contrôles spatiaux étape D validés à <code>10/10</code> et <code>550/550</code> ; les maillages d’affichage demeurent signalés non certifiés pour la métrologie légale de terrassement.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <FiatFusionStudy base={base} lang={lang} />

        <CapturePlaceholder
          lang={lang}
          slotId="RS-02"
          tool="RealityScan 2.2"
          title="Diagnostics de composante, groupes d’étalonnage caméra et graphe des points de liaison"
          suggestedSource="Capturer l’inspecteur Component / Alignment de RealityScan montrant les groupes distincts photo vs VIDEO_* et le graphe des points de liaison (ex. exporting_project.rsproj ou F:/images)."
          targetFile="slot-rs-troubleshooting.png"
        />
      </section>

      <section id="registration">
        <p className="eyebrow">04 · Recalage panorama–maillage et interaction 3D</p>
        <h2>Aligner 550 poses panoramiques, cartes de profondeur et annotations spatiales</h2>
        <p>
          Projeter une image équirectangulaire sur une sphère unitaire prend dix lignes de code ; maintenir 550 panoramas terrestres, des repères de surface projetés par lancer de rayon, des zones de sécurité et des transitions inter-stations déformées par la profondeur cohérents au sous-degré près avec la géométrie MatterPak sous WebGL2 relève d’une véritable ingénierie géométrique.
        </p>

        <figure className="case-evidence">
          <img
            src={`${base}${directory}azurid-registration-geometry.png`}
            alt="Tracé des 10 stations du scanner Four-Intérieur et de leurs orientations quaternion à l’intérieur de l’emprise AABB MatterPak (étape D), accompagné du schéma d’indirection cubemap GPU et de transition par profondeur RG16."
            width="1440"
            height="640"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <strong>Géométrie station–maillage vérifiée et pipeline WebGL2 bimode : </strong>
            À gauche : réconciliation spatiale réelle de l’étape D plaçant 10/10 poses et orientations <code>scans.json</code> dans l’emprise MatterPak (<code>6,43 × 6,53 × 15,45 m</code>, hauteur moyenne du trépied par rayon descendant <code>1,372 m</code>). À droite : permutation de faces Set A sans perte, table d’indirection <code>uTileTable[126]</code> en 1 appel de dessin et bulle de transition en profondeur uint16 compactée RG.
          </figcaption>
        </figure>

        <div className="math-callout">
          <strong>Pipeline géométrique cœur (vérifié dans le code du pipeline et des shaders) :</strong>
          <code>
            {`1. Permutation cubemap sans perte (cubemap_transforms.py) : Set A rot 90° horaire -> symétrie d’axe -> échange (+Z <-> -Z) (indexation NumPy pure ; zéro interpolation sur RVB ou profondeur float32).\n2. Réconciliation des poses (ThreeSceneSessionR5.ts) : q_wxyz -> q_xyzw -> q_cal = q_base * Euler_ZYX(yaw, pitch, roll) -> R_inv = Transpose(R(q_cal)).\n3. Shader stationnaire (StaticCubemapArrayShaderR5) : d_local = normalize(uCurrentInvRot * normalize(p_world - c_cam)) -> LUT face/tuile uTileTable[126] -> sampler2DArray (1 draw call).\n4. Bulle de transition 6DDL (HybridProjectiveShaders) : d_m = uMin + (hi*256 + lo)/65535 * (uMax - uMin) ; fondu croisé dir_A = uRelRot * dir_B selon uTransitionProgress.`}
          </code>
        </div>

        <p>
          Lors du déplacement d’une station à l’autre, le visualiseur bascule dynamiquement du dôme matriciel haute définition à <code>102</code> tuiles par station vers <strong><code>DepthWarpedPanoramaShader</code></strong> — déformant une bulle proxy subdivisée via un <strong>cubemap de profondeur 16 bits compacté RG</strong> extrait de la géométrie E57 afin que les conduites d’avant-plan créent une parallaxe naturelle devant les murs distants — en s’appuyant sur <strong><code>ProjectiveMeshShader</code></strong> et un maillage d’occultation inscrivant dans le tampon de profondeur pour que les étiquettes de sécurité restent ancrées derrière les poteaux plutôt que de flotter à travers les parois.
        </p>

        <Recording base={base} lang={lang} name="industrial" />

        <figure className="case-evidence">
          <FieldImage base={base} lang={lang} name="measurement" sizes="(max-width: 760px) 92vw, 720px" />
          <figcaption>
            <strong>Séparation de l’autorité métrologique (<code>useMeasurement.js</code>) : </strong>
            placer deux extrémités sur une passerelle affiche <code>3,31</code> unités du modèle explicitement étiquetées <em>géométrie d’affichage non calibrée</em> ; <code>SpatialMeasurementKernel</code> restreint strictement toute mesure certifiée d’altitude ou de volume aux référentiels <code>analytical_dsm</code> ou <code>survey_control_points</code>.
          </figcaption>
        </figure>

        <details className="field-details">
          <summary>Visionner la session Chrome mobile sur OPPO A38 (Mali-G52 MC2) · 29 s</summary>
          <Recording base={base} lang={lang} name="mobile" />
        </details>
      </section>

      <section id="performance">
        <p className="eyebrow">05 · Pipeline de calcul, compression et benchmarks GPU mobile</p>
        <h2>Goulots mesurés : des builds à 550 stations aux shaders Mali-G52 MC2</h2>
        <p>
          Exécuter un jumeau numérique industriel interactif sur des smartphones de terrain d’entrée de gamme (OPPO A38) plutôt que sur station de travail a mis au jour de sévères goulots hors ligne et en taux de remplissage temps réel. Voici les mesures exactes relevées lors des exécutions de production et des bancs d’isolation shader :
        </p>

        <dl className="outcome-facts">
          <div><dt>Build El-Merk 02</dt><dd>550 scans · 56 100 KTX2</dd></div>
          <div><dt>Temps El-Merk</dt><dd>7,42 h (66,0 % KTX2)</dd></div>
          <div><dt>Compression LOD1</dt><dd>864,3 → 66,2 Mio (-92 %)</dd></div>
          <div><dt>Build Four-Intérieur</dt><dd>10 scans · 1 020 tuiles · 128,8 Mo</dd></div>
        </dl>

        <figure className="case-evidence">
          <img
            src={`${base}${directory}azurid-pipeline-benchmarks.png`}
            alt="Figure comparative en trois panneaux : A. Répartition du temps par étape montrant l’encodage KTX2 (étape I) à 75,2 % (Four-Intérieur) et 66,0 % (El-Merk 02) ; B. Réduction GLB Meshopt de 864,3 à 66,2 Mio ; C. Temps par image du shader fragment sur OPPO Mali-G52 MC2 passant de 27,1 ms à 108,1 ms."
            width="1440"
            height="700"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <strong>Goulots de production mesurés sur le pipeline hors ligne et le GPU mobile : </strong>
            le transcodage de textures BasisU (étape I) domine le temps total de compilation (<code>600,4 s</code> sur Four-Intérieur ; <code>4,90 h</code> sur El-Merk 02). En WebGL2 mobile, passer un tableau uniforme de 2 016 octets par valeur expliquait une régression d’environ ~81 ms par image.
          </figcaption>
        </figure>

        <div className="decision">
          <h3>Isolation du spill shader sur Mali-G52 MC2 (AZT-PERF-MALI-SHADER-20261202)</h3>
          <p>
            Les tests sur appareil à <code>730×328</code> (DPR 1) ont mesuré <code>37,2 FPS (~26,9 ms)</code> sur canvas vide et <code>36,9 FPS (~27,1 ms)</code> lors de l’échantillonnage d’une couche fixe — prouvant que la bande passante de <code>sampler2DArray</code> n’était pas en cause — contre <strong><code>9,25 FPS (~108,1 ms)</code></strong> sur <code>StaticCubemapArrayShaderR5</code>. L’inspection du code GLSL a révélé le passage par valeur (<code>in</code> copy-in) de <code>uniform vec4 uTileTable[126]</code> (2 016 octets) dans <code>sampleCubemapArray(...)</code> conjugué à une indexation divergente dépendante du fragment. Cinq variantes GLSL ES 3.00 équivalentes (accès uniforme global, table <code>RGBA32F texelFetch</code>, indexation L1 spécialisée, suppression de normalisations redondantes et <code>InstancedBufferGeometry</code> 96 tuiles) ont été écrites et vérifiées par tests unitaires hors ligne, dans l’attente de mesures A/B sur appareil.
          </p>
        </div>

        <div className="decision">
          <h3>Regroupement par cellules spatiales et atlas avec marges mip (AZT-PERF-ATLAS-QUALIFICATION)</h3>
          <p>
            Les exports MatterPak non regroupés d’El-Merk 02 fragmentaient l’usine en <strong>1 089 maillages de rendu</strong> (référence mobile : <code>39,2 FPS / 812 tirages</code> au repos ; <code>26,5 FPS / 1 049 tirages</code> en orbite), dépassant notre garde-fou (<code>nodeCount = 512</code>). J’ai conçu un moteur de regroupement spatial isolé (<code>atlas_batch_core.py</code>) qui empaquette les îlots UV en espace linéaire sRGB avec des gouttières mip alignées par blocs d’au moins <code>8 px</code>, préserve les chaînes complètes de mipmaps KTX2, regroupe les primitives en <code>≤ 48</code> nœuds cellulaires bornés spatialement pour maintenir l’efficacité du frustum culling de Three.js et isole le fichier non simplifié <code>model.glb</code> pour les contrôles analytiques. Le gain temps réel après atlas attend une qualification sur terminal plutôt que d’être supposé.
          </p>
        </div>
      </section>

      <section id="architecture">
        <p className="eyebrow">06 · Architecture système et diffusion SIG aérienne</p>
        <h2>Orchestration full-stack des livrables et couches terrain 3D Tiles</h2>
        <p>
          Au-delà des shaders géométriques, livrer des jumeaux inspectables exige une chaîne robuste d’ingestion et d’isolation des ressources : un client <strong>React + TypeScript + Three.js</strong> bascule proprement entre les contrôleurs terrestres <code>VirtualTour</code> et aériens <code>DroneSurvey</code> ; des <strong>workers Python/Node</strong> valident chaque tuile et empreinte de manifeste avant publication ; <strong>NestJS + PostgreSQL (Prisma)</strong> gèrent les droits RBAC, l’état d’inspection et les annotations ; <strong>MinIO</strong> stocke les paquets immuables KTX2/GLB/3D-Tiles via URL présignées ; et <strong>Redis + BullMQ</strong> planifient les traitements asynchrones sous Docker.
        </p>

        <ProcessingDiagram lang={lang} />

        <div id="corridor-outputs" className="decision">
          <h3>Dérivés du corridor routier produits depuis les clichés drone (DJI_0313–DJI_0317 et séquence complète)</h3>
          <p>
            À partir des photos brutes par drone montrées en section 02 et de la séquence complète de 2 044 vues du corridor routier, la reconstruction produit le maillage navigable en 3D Tiles ci-dessous, la couche altimétrique à courbes de niveau (dérivée MNS/MNT), la carte de pente critique <code>≥ 35°</code> ainsi que les livrables SIG hors ligne co-enregistrés (<code>orthophoto.tif</code>, <code>dsm.tif</code>, <code>dtm.tif</code>, <code>diff.tif</code> et <code>points.las</code> sous <code>EPSG:32630</code>).
          </p>
        </div>

        <Recording base={base} lang={lang} name="corridor" />

        <div className="terrain-views">
          <figure className="case-evidence">
            <FieldImage base={base} lang={lang} name="elevation" sizes="(max-width: 760px) 92vw, 720px" />
            <figcaption><strong>Couche d’altitude</strong>Courbes de niveau restituées depuis les données de corridor après recentrage d’origine.</figcaption>
          </figure>
          <figure className="case-evidence">
            <FieldImage base={base} lang={lang} name="slope" sizes="(max-width: 760px) 92vw, 720px" />
            <figcaption><strong>Carte de danger des pentes</strong>Le rouge signale les pentes ≥ 35° sur le maillage d’affichage pour un repérage rapide des talus.</figcaption>
          </figure>
        </div>

        <CapturePlaceholder
          lang={lang}
          slotId="QGIS-01"
          tool="QGIS 3.44.15"
          title="Orthomosaïque, MNS, MNT, Diff et LAS co-enregistrés en EPSG:32630"
          suggestedSource="Ouvrir C:/fiat out/qgis_project.qgz (UTM Zone 30N, couches : orthophoto.tif, dsm.tif, dtm.tif, diff.tif, points.las) pour illustrer le contrôle SIG photogrammétrique."
          targetFile="slot-qgis-layers.png"
        />
      </section>

      <section id="research">
        <p className="eyebrow">07 · Limites scientifiques et programme PFE / futur doctorat</p>
        <h2>De la vraisemblance visuelle à l’incertitude géométrique étalonnée</h2>
        <p>
          Dans les démonstrateurs de vision par ordinateur, la discipline la plus exigeante consiste à refuser de confondre rendu photoréaliste et vérité métrologique. Dans AzuridTwinUp, je distingue explicitement trois niveaux d’exactitude : la <strong>cohérence visuelle relative</strong> (navigation fluide sans rupture), l’<strong>exactitude d’échelle locale</strong> (mires étalonnées vérifiées) et l’<strong>exactitude géodésique absolue</strong> (points de contrôle terrain indépendants). Comme les scènes industrielles présentées ici sont dépourvues de points d’appui au sol (GCP) topographiques et reposent sur des a priori GNSS grand public, toute mesure non étalonnée est affichée avec un avertissement de traçabilité plutôt que dissimulée derrière une fausse précision décimale.
        </p>

        <div className="decision">
          <h3>Questions envisagées pour le PFE et le doctorat : quels points de vue rendent une mesure fiable ?</h3>
          <p>
            En parallèle d’AzuridTwinUp, j’ai expérimenté le SfM/MVS classique (<code>COLMAP</code>), les représentations neuronales de surfaces et champs de radiance par splatting gaussien (<code>3DGS</code>, <code>2DGS</code>, <code>SuGaR</code>) ainsi que la reconstruction géométrique par apprentissage (<code>DUSt3R</code>, <code>MASt3R</code>, <code>VGGSfM</code>, et des exécutions locales contraintes en VRAM avec <code>VGGT</code>).
          </p>
          <p>
            Pour mon <strong>PFE 2027 puis en doctorat</strong>, je souhaite étudier : (1) comment l’espacement des prises de vue, les angles rasants et la spécularité métallique dégradent la covariance de profondeur et de maillage face à une vérité terrain LiDAR réservée ; (2) si des cartes d’incertitude apprises sur nuages de points ou géométrie épipolaire peuvent alerter proactivement l’inspecteur (ou guider la planification du prochain meilleur point de vue par robot/drone) avant d’enregistrer une mesure peu fiable ; et (3) le recalage global rapide intermodal <code>E57 ↔ drone</code> sous variations saisonnières et radiométriques.
          </p>
          <a className="text-link" href={`mailto:${email}?subject=AzuridTwinUp%20%E2%80%94%20Collaboration%20PFE%20%2F%20Doctorat`}>
            Échanger au sujet d’un PFE ou d’un doctorat
          </a>
        </div>
      </section>
    </>;
  }

  return <>
    <section id="overview">
      <p className="eyebrow">01 · Overview &amp; Engineering Ownership</p>
      <h2>From raw reality capture to browser spatial computing</h2>
      <p>
        Industrial digital twins fail silently when teams treat web 3D as “put a textured GLB on a canvas.” Across Azurid’s oil-and-gas, automotive/industrial plant, and civil infrastructure captures, I owned the <strong>end-to-end architecture, technical planning, and implementation</strong> of both the geometry/texture processing pipeline and the Three.js WebGL2 inspection client.
      </p>
      <div className="case-scope-grid">
        <div className="case-scope-card">
          <span className="eyebrow">Commercial Engines Used</span>
          <h3>Photogrammetry &amp; GIS</h3>
          <p><strong>RealityScan 2.2</strong> &amp; <strong>Agisoft Metashape Pro</strong> for SfM camera bundle adjustment and dense MVS reconstruction; <strong>QGIS 3.44</strong> (<code>EPSG:32630</code>) for raster/LAS verification; <strong>Matterport Pro3</strong> E57/MatterPak captures.</p>
        </div>
        <div className="case-scope-card">
          <span className="eyebrow">Custom Systems Built</span>
          <h3>Pipeline, Shaders &amp; Platform</h3>
          <p><strong>Python (<code>dji_pipeline.py</code>, <code>azt_pipeline</code>)</strong> for lossless video-TIFF telemetry tagging, E57 extraction &amp; spatial checks; <strong>Three.js / GLSL ES 3.00</strong> shaders; <strong>NestJS / Prisma / MinIO / BullMQ</strong> backend.</p>
        </div>
      </div>
    </section>

    <section id="acquisition">
      <p className="eyebrow">02 · Physical Acquisition &amp; Mixed-Sensor Preprocessing</p>
      <h2>Fusing LiDAR scans, drone stills, and telemetry-guarded video frames</h2>
      <p>
        On active industrial sites and road corridors, I worked across two complementary spatial sensing modalities: terrestrial <strong>Matterport Pro3</strong> structured-light/LiDAR scans (exporting multi-gigabyte <code>E57</code> point clouds, scanner quaternions, cubemap faces, and MatterPak meshes across <strong>El-Merk 02</strong> [550 stations, 39.85 GB E57], <strong>Blida</strong> [44.03 GB], and <strong>Four-Intérieur</strong> [10 stations, 1.32 GB]) and aerial/ground photogrammetry (<strong>3,331 FIAT plant images</strong> mixing DJI FC3682 4000×2250 stills, Samsung Galaxy S23 Ultra 8160×4592 ground close-ups, and 22 extracted DJI videos; plus <strong>2,044 packaged route corridor inputs</strong>).
      </p>

      <div className="decision">
        <h3>Custom video-to-TIFF photogrammetry extractor (dji_pipeline.py v1.1)</h3>
        <p>
          When field schedules forced continuous drone video sweeps (<code>47.95 fps</code>) alongside still photographs, standard frame dumping broke SfM alignment: variable digital zoom altered camera intrinsics mid-flight, repaired MP4 containers shifted subtitle timing, and relative takeoff height <code>H</code> poisoned bundle elevation if treated as ellipsoidal altitude.
        </p>
        <p>
          To solve this cleanly, I built <strong><code>dji_pipeline.py</code></strong> (629 lines) around strict photogrammetric safeguards: decoding native LZW <code>rgb24</code> TIFFs synchronized by FFmpeg <code>showinfo</code> presentation timestamps (<code>PTS</code> + explicit <code>--time-offset</code> for repaired files), automatically segregating zoom transitions (<code>_Z1000</code>, <code>_Z1011</code>, <code>_Z1063</code>, <code>_Z1107</code>–<code>Z1999</code>) into separate RealityScan/Metashape <code>.imagelist</code> calibration groups, computing Laplacian variance sharpness scores, validating every file with <code>ExifTool</code> (zero errors/warnings), and checking byte-identical SHA-256 pixel buffers before and after tagging.
        </p>
        <p>
          Just as importantly, the script <strong>intentionally omits</strong> <code>GPSAltitude</code>, <code>AbsoluteAltitude</code>, <code>GimbalPitch/Yaw/RollDegree</code>, and unverified timestamps, while recording that DJI SRT GPS carries 4-decimal quantization (<code>~11.1 m N–S × ~9.2 m E–W</code>). Across <strong>22 FIAT videos</strong> it produced <strong>945 validated 2720×1530 TIFFs</strong>, plus <strong>1,001 validated 1920×1080 TIFFs</strong> merged with <strong>1,043 stills</strong> in the route session; an initial 80-frame visual SfM pilot aligned <strong>80/80 cameras into 1 component</strong> with <strong>83,192 valid tie points</strong> (105.27 s) with position/attitude priors disabled.
        </p>
      </div>

      <RawDroneSequence base={base} lang={lang} />

      <CapturePlaceholder
        lang={lang}
        slotId="RS-01"
        tool="RealityScan 2.2"
        title="Multi-sensor aerial & terrestrial tie-point cloud + camera frustums"
        suggestedSource="Recommended dataset: FIAT Oran block (F:/others/fiat 21 10 2026/photogrametrie — 2,386 mixed DJI + S23 Ultra stills + 945 video TIFFs) or Route Corridor (F:/images — 2,044 stills & video TIFFs)."
        targetFile="slot-rs-overview.png"
      />
      <CapturePlaceholder
        lang={lang}
        slotId="CC-01"
        tool="CloudCompare"
        title="Dense terrestrial E57 RGB point cloud before WebGL decimation"
        suggestedSource="Recommended dataset: F:/e_57/cloud_0.e57 (24.47 GB) or Four-Intérieur portfolio-evidence/20261204/01-source/cloud_0.e57 (1.32 GB) showing scanner stations and piping detail."
        targetFile="slot-cc-e57.png"
      />
    </section>

    <section id="troubleshooting">
      <p className="eyebrow">03 · Reconstruction &amp; Alignment Troubleshooting</p>
      <h2>Diagnosing geometric, radiometric, and coordinate failure modes</h2>
      <p>
        Large industrial scenes regularly break default photogrammetry pipelines. Rather than treating reconstruction tools as black boxes, I isolated failure causes across feature matching, self-calibration, and world-to-GPU coordinate transforms:
      </p>

      <div className="case-table-wrap">
        <table className="case-table">
          <thead>
            <tr>
              <th>Observed problem</th>
              <th>Root-cause investigation</th>
              <th>Corrective engineering</th>
              <th>Validation &amp; remaining limit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Observed problem"><strong>Repetitive metalwork &amp; surface holes</strong></td>
              <td data-label="Root-cause investigation">Reflective industrial cladding and repeated pipe racks produce ambiguous SIFT/AKAZE correspondences and sparse triangulation.</td>
              <td data-label="Corrective engineering">Added dense oblique terrestrial fill-in angles (<code>8160×4592</code> S23 Ultra close-ups) and prioritized Matterport <code>E57</code> LiDAR inside dark/metallic bays.</td>
              <td data-label="Validation & remaining limit">Closed major structural voids for inspection; specular piping still degrades pure passive MVS without active LiDAR.</td>
            </tr>
            <tr>
              <td data-label="Observed problem"><strong>Unaligned video blocks &amp; bowl distortion</strong></td>
              <td data-label="Root-cause investigation">Grouping stills (<code>4000×2250</code>) with zoomed video frames, or letting relative height <code>H</code> act as absolute elevation, corrupts focal/radial optimization.</td>
              <td data-label="Corrective engineering">Enforced strict per-zoom/sensor calibration groups (<code>dji_pipeline.py</code>) and set video <code>Absolute pose → Unknown</code> during visual SfM initialization.</td>
              <td data-label="Validation & remaining limit"><code>80/80</code> pilot component convergence with 83k tie points; full multi-thousand-image corridor checkpoint RMSE remains uncalibrated without GCPs.</td>
            </tr>
            <tr>
              <td data-label="Observed problem"><strong>WebGL vertex jitter &amp; camera frustum drift</strong></td>
              <td data-label="Root-cause investigation">UTM Zone 30N coordinates (e.g., <code>701,983 E, 3,809,659 N</code>) exhaust IEEE-754 <code>float32</code> mantissa precision (~7 digits), visibly snapping meshes and misaligned camera frustums.</td>
              <td data-label="Corrective engineering">Implemented <code>SpatialFrameAdapter.ts</code>: <code>Float64</code> WGS84 ↔ ECEF ↔ UTM transforms stripped to a local origin on CPU before uploading vertices to WebGL2.</td>
              <td data-label="Validation & remaining limit">Eliminated camera/frustum jitter between Cesium 3D Tiles and local GLBs; geodetic absolute accuracy still depends on upstream GCP transforms.</td>
            </tr>
            <tr>
              <td data-label="Observed problem"><strong>Z-up vs Y-up orientation &amp; ortho/mesh delta</strong></td>
              <td data-label="Root-cause investigation">Matterport/CAD exports arrive right-handed <code>+Z-up</code> with scalar-first <code>[w,x,y,z]</code> poses, while Three.js expects <code>+Y-up</code> vector-first quaternions and orthomosaics/DSMs include rooftops unlike bare-earth DTMs.</td>
              <td data-label="Corrective engineering">Reconciled axes explicitly in Python/TS; cross-checked <code>orthophoto.tif</code>, <code>dsm.tif</code>, <code>dtm.tif</code>, <code>diff.tif</code>, and <code>points.las</code> inside <code>QGIS 3.44</code> (<code>EPSG:32630</code>).</td>
              <td data-label="Validation & remaining limit"><code>10/10</code> and <code>550/550</code> Stage D spatial checks passed; display meshes remain flagged non-certified for legal earthwork metrology.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <FiatFusionStudy base={base} lang={lang} />

      <CapturePlaceholder
        lang={lang}
        slotId="RS-02"
        tool="RealityScan 2.2"
        title="Component diagnostics, camera calibration groups & tie-point graph"
        suggestedSource="Capture RealityScan Component / Alignment inspector showing separated still vs VIDEO_* calibration groups and visual tie-point graph (e.g., exporting_project.rsproj or F:/images)."
        targetFile="slot-rs-troubleshooting.png"
      />
    </section>

    <section id="registration">
      <p className="eyebrow">04 · Panorama-to-Mesh Registration &amp; 3D Interaction</p>
      <h2>Aligning 550 panoramic poses, depth buffers, and spatial annotations</h2>
      <p>
        Mapping an equirectangular image onto a unit sphere takes ten lines of code; keeping 550 terrestrial panoramas, raycasted surface tags, safety zones, and depth-warped inter-station transitions sub-degree coherent with underlying MatterPak geometry across WebGL2 is a genuine geometric engineering problem.
      </p>

      <figure className="case-evidence">
        <img
          src={`${base}${directory}azurid-registration-geometry.png`}
          alt="Plot of all 10 Four-Intérieur scanner station positions and quaternion headings inside the Stage D MatterPak AABB footprint, paired with the GPU cubemap indirection and RG16 depth-warped transition schematic."
          width="1440"
          height="640"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          <strong>Verified station-to-mesh geometry &amp; dual-mode WebGL2 pipeline: </strong>
          Left: actual Stage D spatial reconciliation plotting 10/10 <code>scans.json</code> poses &amp; headings inside MatterPak bounds (<code>6.43 × 6.53 × 15.45 m</code>, mean downward-raycast tripod height <code>1.372 m</code>). Right: lossless Set A face permutation, <code>uTileTable[126]</code> 1-draw-call lookup, and RG-packed uint16 depth transition bubble.
        </figcaption>
      </figure>

      <div className="math-callout">
        <strong>Core geometric pipeline (verified across pipeline &amp; shader source):</strong>
        <code>
          {`1. Lossless Cubemap Permutation (cubemap_transforms.py): Set A CW 90° rot -> axis flip -> (+Z <-> -Z) swap (pure NumPy indexing; zero interpolation on RGB or float32 depth).\n2. Pose Reconciliation (ThreeSceneSessionR5.ts): q_wxyz -> q_xyzw -> q_cal = q_base * Euler_ZYX(yaw, pitch, roll) -> R_inv = Transpose(R(q_cal)).\n3. Stationary Shader (StaticCubemapArrayShaderR5): d_local = normalize(uCurrentInvRot * normalize(p_world - c_cam)) -> face/tile LUT uTileTable[126] -> sampler2DArray (1 draw call).\n4. 6DOF Transition Bubble (HybridProjectiveShaders): d_m = uMin + (hi*256 + lo)/65535 * (uMax - uMin); cross-fade dir_A = uRelRot * dir_B across uTransitionProgress.`}
        </code>
      </div>

      <p>
        When moving between stations, the viewer switches dynamically from the crisp <code>102</code>-tile-per-station array dome to <strong><code>DepthWarpedPanoramaShader</code></strong>—displacing a subdivided proxy bubble using an <strong>RG-packed 16-bit depth cubemap</strong> extracted from E57 geometry so foreground pipes parallax naturally over distant walls—backed by <strong><code>ProjectiveMeshShader</code></strong> and a depth-writing dollhouse occlusion mesh so equipment safety tags stay anchored behind columns instead of floating through walls.
      </p>

      <Recording base={base} lang={lang} name="industrial" />

      <figure className="case-evidence">
        <FieldImage base={base} lang={lang} name="measurement" sizes="(max-width: 760px) 92vw, 720px" />
        <figcaption>
          <strong>Metrology authority separation (<code>useMeasurement.js</code>): </strong>
          placing two endpoints on a catwalk reports <code>3.31</code> model units explicitly tagged as <em>uncalibrated display geometry</em>; <code>SpatialMeasurementKernel</code> restricts verified metric elevation/volume claims strictly to <code>analytical_dsm</code> or <code>survey_control_points</code> frames.
        </figcaption>
      </figure>

      <details className="field-details">
        <summary>Watch mobile Chrome session on OPPO A38 (Mali-G52 MC2) · 29 s</summary>
        <Recording base={base} lang={lang} name="mobile" />
      </details>
    </section>

    <section id="performance">
      <p className="eyebrow">05 · Computational Pipeline, Compression &amp; Mobile GPU Benchmarks</p>
      <h2>Measured bottlenecks from 550-station builds to Mali-G52 MC2 shaders</h2>
      <p>
        Serving an interactive 3D industrial twin on entry-level field phones (OPPO A38) rather than workstation GPUs surfaced severe offline compute and runtime fill-rate bottlenecks. Below are exact telemetry measurements recorded from executed production runs and shader isolation labs:
      </p>

      <dl className="outcome-facts">
        <div><dt>El-Merk 02 build</dt><dd>550 scans · 56,100 KTX2</dd></div>
        <div><dt>El-Merk runtime</dt><dd>7.42 h (66.0% KTX2)</dd></div>
        <div><dt>LOD1 compression</dt><dd>864.3 → 66.2 MiB (-92%)</dd></div>
        <div><dt>Four-Intérieur build</dt><dd>10 scans · 1,020 tiles · 128.8 MB</dd></div>
      </dl>

      <figure className="case-evidence">
        <img
          src={`${base}${directory}azurid-pipeline-benchmarks.png`}
          alt="Three-panel benchmark figure: A. Pipeline stage runtime percentages showing Stage I KTX2 encoding at 75.2% (Four-Intérieur) and 66.0% (El-Merk 02); B. Meshopt GLB reduction from 864.3 to 66.2 MiB; C. OPPO Mali-G52 MC2 fragment-shader frame times jumping from 27.1 ms to 108.1 ms."
          width="1440"
          height="700"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          <strong>Measured production bottlenecks across offline pipeline &amp; mobile GPU: </strong>
          Stage I BasisU texture transcoding dominates end-to-end build time (<code>600.4 s</code> on Four-Intérieur; <code>4.90 h</code> on El-Merk 02). On mobile WebGL2, passing a 2,016-byte uniform array by value accounted for an ~81 ms frame-time regression.
        </figcaption>
      </figure>

      <div className="decision">
        <h3>Mali-G52 MC2 shader spill isolation (AZT-PERF-MALI-SHADER-20261202)</h3>
        <p>
          On-device testing at <code>730×328</code> (DPR 1) measured <code>37.2 FPS (~26.9 ms)</code> on a blank canvas and <code>36.9 FPS (~27.1 ms)</code> when sampling a fixed array layer—proving <code>sampler2DArray</code> bandwidth itself was not the bottleneck—versus <strong><code>9.25 FPS (~108.1 ms)</code></strong> on <code>StaticCubemapArrayShaderR5</code>. Inspecting the GLSL revealed <code>uniform vec4 uTileTable[126]</code> (2,016 bytes) passed by value (<code>in</code> copy-in) into <code>sampleCubemapArray(...)</code> alongside divergent fragment-varying array indexing. Five equivalent GLSL ES 3.00 paths (global uniform access, <code>RGBA32F texelFetch</code> LUT, specialized L1 indexing, dead-normalization removal, and 96-tile <code>InstancedBufferGeometry</code>) were authored and unit-verified offline, awaiting on-device A/B timing capture.
        </p>
      </div>

      <div className="decision">
        <h3>Spatial cell batching &amp; mip-guttered atlasing (AZT-PERF-ATLAS-QUALIFICATION)</h3>
        <p>
          Unbatched MatterPak exports on El-Merk 02 split the plant into <strong>1,089 draw meshes</strong> (baseline mobile runtime: <code>39.2 FPS / 812 draws</code> idle; <code>26.5 FPS / 1,049 draws</code> orbit), exceeding our safe node guard (<code>nodeCount = 512</code>). I designed an isolated spatial batcher (<code>atlas_batch_core.py</code>) that packs charts in linear sRGB light with <code>≥ 8 px</code> block-aligned mip gutters, retains full KTX2 mipmap chains, groups primitives into <code>≤ 48</code> spatially bounded cell nodes so Three.js frustum culling stays effective, and keeps un-simplified <code>model.glb</code> isolated for analytical checks. Post-atlas runtime speedup awaits on-device qualification rather than being assumed.
        </p>
      </div>
    </section>

    <section id="architecture">
      <p className="eyebrow">06 · System Architecture &amp; Aerial GIS Delivery</p>
      <h2>Full-stack release orchestration and 3D Tiles terrain overlays</h2>
      <p>
        Beyond geometry shaders, delivering inspectable twins requires durable ingestion and asset isolation: a <strong>React + TypeScript + Three.js</strong> client switches cleanly between terrestrial <code>VirtualTour</code> and <code>DroneSurvey</code> controllers; <strong>Python/Node workers</strong> validate every tile and manifest hash before publication; <strong>NestJS + PostgreSQL (Prisma)</strong> handle RBAC inspection state and annotations; <strong>MinIO</strong> stores immutable KTX2/GLB/3D-Tiles bundles via presigned URLs; and <strong>Redis + BullMQ</strong> schedules asynchronous processing jobs inside Docker.
      </p>

      <ProcessingDiagram lang={lang} />

      <div id="corridor-outputs" className="decision">
        <h3>Corridor 3D &amp; GIS derivatives produced from the drone photos (DJI_0313–DJI_0317 &amp; full sweep)</h3>
        <p>
          Starting from the raw aerial frames shown in Section 02 and the full 2,044-image road corridor sequence, photogrammetric reconstruction feeds the streamed 3D Tiles viewer below, elevation contour rendering (DSM/DTM derivative), the <code>≥ 35°</code> slope hazard overlay, and co-registered offline GIS deliverables (<code>orthophoto.tif</code>, <code>dsm.tif</code>, <code>dtm.tif</code>, <code>diff.tif</code>, and <code>points.las</code> in <code>EPSG:32630</code>).
        </p>
      </div>

      <Recording base={base} lang={lang} name="corridor" />

      <div className="terrain-views">
        <figure className="case-evidence">
          <FieldImage base={base} lang={lang} name="elevation" sizes="(max-width: 760px) 92vw, 720px" />
          <figcaption><strong>Elevation layer</strong>Contours rendered from corridor terrain data after origin recentering.</figcaption>
        </figure>
        <figure className="case-evidence">
          <FieldImage base={base} lang={lang} name="slope" sizes="(max-width: 760px) 92vw, 720px" />
          <figcaption><strong>Slope hazard map</strong>Red highlights slopes ≥ 35° on the display mesh for rapid civil cut-bank screening.</figcaption>
        </figure>
      </div>

      <CapturePlaceholder
        lang={lang}
        slotId="QGIS-01"
        tool="QGIS 3.44.15"
        title="Co-registered Orthomosaic, DSM, DTM, Diff & LAS in EPSG:32630"
        suggestedSource="Open C:/fiat out/qgis_project.qgz (UTM Zone 30N, layers: orthophoto.tif, dsm.tif, dtm.tif, diff.tif, points.las) to show photogrammetric GIS verification."
        targetFile="slot-qgis-layers.png"
      />
    </section>

    <section id="research">
      <p className="eyebrow">07 · Scientific Limits &amp; PFE / Future PhD Research Agenda</p>
      <h2>From display confidence to calibrated geometric uncertainty</h2>
      <p>
        Across computer vision demos, the hardest discipline is refusing to conflate photorealistic rendering with metrological truth. In AzuridTwinUp, I explicitly separate three accuracy tiers—<strong>relative visual coherence</strong> (seam-free navigation), <strong>local scale accuracy</strong> (verified calibration bars), and <strong>geodetic absolute accuracy</strong> (independent Ground Test checkpoints). Because the industrial scenes shown here lack surveyed GCPs/checkpoints and rely on consumer GNSS priors, uncalibrated distance readouts are deliberately surfaced with provenance disclaimers rather than hidden behind false decimal precision.
      </p>

      <div className="decision">
        <h3>Proposed PFE &amp; future PhD questions: which views make a measurement trustworthy?</h3>
        <p>
          Alongside AzuridTwinUp, I experimented with structure-from-motion / MVS pipelines (<code>COLMAP</code>), neural surface &amp; radiance representations (<code>3DGS</code>, <code>2DGS</code>, <code>SuGaR</code>), and feedforward 3D geometry foundation models (<code>DUSt3R</code>, <code>MASt3R</code>, <code>VGGSfM</code>, and local VRAM-bounded <code>VGGT</code> runs).
        </p>
        <p>
          For my <strong>2027 PFE and doctoral research</strong>, I aim to investigate: (1) how viewpoint spacing, grazing angles, and metallic specularity degrade depth/mesh covariance against held-out LiDAR ground truth, (2) whether learned point-map/epipolar uncertainty maps can proactively warn inspectors (or guide active robot/UAV next-best-view planning) before an untrusted measurement is recorded, and (3) fast cross-modal <code>E57 ↔ UAV</code> global registration under seasonal and radiometric change.
        </p>
        <a className="text-link" href={`mailto:${email}?subject=AzuridTwinUp%20%E2%80%94%20PFE%20%2F%20PhD%20Research%20Discussion`}>
          Discuss PFE or PhD collaboration
        </a>
      </div>
    </section>
  </>;
}
