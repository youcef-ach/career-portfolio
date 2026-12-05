import { Fragment } from 'react';
import run from '../public/demos/virtual-staging/data/evidence/manifest.json';
import type { Lang } from './profiles';

const directory = 'demos/virtual-staging/data/evidence/';

const semanticClasses = [
  { name: 'other', rgb: [128, 128, 128] },
  { name: 'floor', rgb: [80, 200, 80] },
  { name: 'wall', rgb: [70, 110, 230] },
  { name: 'ceiling', rgb: [90, 220, 220] },
  { name: 'window', rgb: [250, 220, 60] },
  { name: 'door', rgb: [245, 140, 40] },
  { name: 'furniture', rgb: [220, 80, 200] },
] as const;

const classLabels: Record<Lang, Record<string, string>> = {
  en: {
    other: 'other',
    floor: 'floor',
    wall: 'wall',
    ceiling: 'ceiling',
    window: 'window',
    door: 'door',
    furniture: 'furniture',
  },
  fr: {
    other: 'Autre',
    floor: 'Sol',
    wall: 'Mur',
    ceiling: 'Plafond',
    window: 'Fenêtres',
    door: 'Portes',
    furniture: 'Mobilier',
  },
};

function getOutputs(lang: Lang, formatNum: (n: number) => string) {
  const size = run.capture.size;
  const vp = `0${run.capture.viewpoint}`;
  if (lang === 'fr') {
    return [
      {
        id: 'input',
        file: 'input.webp',
        label: 'Image d’entrée',
        heading: `Salon réel · Point de vue ${vp} (${run.capture.face})`,
        caption: `Face verticale réelle issue du scan Matterport Pro3 du logement, redimensionnée en ${size} × ${size} pour l’inférence.`,
        alt: `Capture d’entrée du salon réel au point de vue ${vp} (face ${run.capture.face}) du scan Matterport Pro3.`,
      },
      {
        id: 'mask2former',
        file: 'mask2former.webp',
        label: 'Mask2Former',
        heading: 'Sept classes sémantiques',
        caption: 'Mask2Former Swin-T segmente les régions sol, mur, plafond, fenêtres, portes, mobilier et autre sur la vue réelle.',
        alt: `Segmentation sémantique Mask2Former en sept classes du salon au point de vue ${vp}.`,
      },
      {
        id: 'sam',
        file: 'sam.webp',
        label: 'SAM ViT-B',
        heading: 'Propositions de masques acceptées',
        caption: `SAM a affiné les contours sur ${run.stats.accepted} régions amorcées sur ${run.stats.prompts} (5 fenêtres, 1 porte, 2 meubles ; 1 rejet à IoU 0,006) dans cette vue réelle.`,
        alt: `Superposition après filtrage des ${run.stats.accepted} propositions SAM ViT-B acceptées sur ${run.stats.prompts}.`,
      },
      {
        id: 'difference',
        file: 'difference.webp',
        label: 'Pixels modifiés',
        heading: 'Zones où les étiquettes ont changé',
        caption: `Le jaune met en évidence les ${formatNum(run.stats.changedPixels)} pixels dont la classe a changé autour des portes vitrées et des luminaires.`,
        alt: `Mise en évidence en jaune des ${formatNum(run.stats.changedPixels)} pixels modifiés après affinage par Segment Anything.`,
      },
    ] as const;
  }

  return [
    {
      id: 'input',
      file: 'input.webp',
      label: 'Input image',
      heading: `Real living room · Viewpoint ${vp} (${run.capture.face})`,
      caption: `One upright face captured from the real Matterport Pro3 residential scan, resized to ${size} by ${size} for inference.`,
      alt: `Real Matterport Pro3 living room panorama face from viewpoint ${vp} (${run.capture.face}) used as model input.`,
    },
    {
      id: 'mask2former',
      file: 'mask2former.webp',
      label: 'Mask2Former',
      heading: 'Seven semantic classes',
      caption: 'Mask2Former Swin-T labels floor, wall, ceiling, windows, doors, furniture and other regions across the real room.',
      alt: `Mask2Former seven-class semantic segmentation overlaid on real viewpoint ${vp}.`,
    },
    {
      id: 'sam',
      file: 'sam.webp',
      label: 'SAM ViT-B',
      heading: 'Accepted mask proposals',
      caption: `SAM refined masks in ${run.stats.accepted} of ${run.stats.prompts} prompted regions (5 windows, 1 door, 2 furniture; 1 rejected at 0.006 IoU).`,
      alt: `Class overlay after applying ${run.stats.accepted} of ${run.stats.prompts} Segment Anything mask refinements.`,
    },
    {
      id: 'difference',
      file: 'difference.webp',
      label: 'Changed pixels',
      heading: 'Where the labels changed',
      caption: `Yellow marks the ${formatNum(run.stats.changedPixels)} pixels whose labels changed around the French patio doors and lamps.`,
      alt: `Yellow overlay highlighting the ${formatNum(run.stats.changedPixels)} pixels whose semantic labels changed after SAM refinement.`,
    },
  ] as const;
}

export function RealModelEvidence({ base, lang = 'en' }: { base: string; lang?: Lang }) {
  const fr = lang === 'fr';
  const number = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US');
  const formatNum = (n: number) => number.format(n);
  const outputs = getOutputs(lang, formatNum);
  const labels = classLabels[lang];
  const iouThreshold = fr ? run.stats.minimumOverlap.toFixed(2).replace('.', ',') : run.stats.minimumOverlap.toFixed(2);
  const vp = `0${run.capture.viewpoint}`;

  return <div className="real-model-evidence">
    <div className="real-evidence-heading">
      <p className="eyebrow">{fr ? `Logement réel Matterport · Point de vue ${vp} (${run.capture.face})` : `Real Matterport home · Viewpoint ${vp} (${run.capture.face})`}</p>
      <h3>{fr ? 'Suivre l’image réelle à travers le pipeline' : 'Follow the real room frame through the pipeline'}</h3>
      <p>{fr ? 'Choisissez une étape pour comparer sa sortie avec la vue réelle du salon capturé au scanner.' : 'Choose a stage to compare its output against the same real captured Matterport living-room view.'}</p>
    </div>

    <fieldset className="real-evidence-selector">
      <legend>{fr ? 'Sortie du pipeline' : 'Pipeline output'}</legend>
      {outputs.map((output, index) => <Fragment key={output.id}>
        <input
          id={`real-output-${output.id}`}
          className="real-evidence-radio"
          type="radio"
          name="model-output"
          defaultChecked={index === 0}
        />
        <label htmlFor={`real-output-${output.id}`}>{output.label}</label>
      </Fragment>)}
      <div className="real-evidence-panels">
        {outputs.map(output => <figure className={`real-evidence-panel panel-${output.id}`} key={output.id}>
          <img
            src={`${base}${directory}${output.file}`}
            alt={output.alt}
            width={run.capture.size}
            height={run.capture.size}
            loading="lazy"
            decoding="async"
          />
          <figcaption><strong>{output.heading}</strong><span>{output.caption}</span></figcaption>
        </figure>)}
      </div>
    </fieldset>

    <ul className="real-evidence-legend" aria-label={fr ? 'Couleurs des classes sémantiques' : 'Semantic class colors'}>
      {semanticClasses.map(({ name, rgb }) => <li key={name}><span style={{ backgroundColor: `rgb(${rgb.join(' ')})` }} />{labels[name] ?? name}</li>)}
    </ul>

    <details className="real-evidence-provenance">
      <summary>{fr ? 'Traçabilité de l’exécution' : 'Run provenance'}</summary>
      <dl>
        <div><dt>Mask2Former</dt><dd>{run.models.mask2former.id}</dd></div>
        <div>
          <dt>SAM</dt>
          <dd>{fr
            ? `${run.models.sam.id} · ${run.stats.accepted} propositions acceptées sur ${run.stats.prompts} au seuil de recouvrement de ${iouThreshold}`
            : `${run.models.sam.id} · ${run.stats.accepted} of ${run.stats.prompts} proposals accepted at an overlap threshold of ${iouThreshold}`}</dd>
        </div>
        <div><dt>{fr ? 'Pixels modifiés' : 'Changed pixels'}</dt><dd>{formatNum(run.stats.changedPixels)} / {formatNum(run.stats.pixels)}</dd></div>
        <div>
          <dt>{fr ? 'Évaluation' : 'Evaluation'}</dt>
          <dd>{fr
            ? 'Ces comptages décrivent une face réelle du point de vue 048. Mesurer la précision absolue exigerait des masques de référence annotés indépendamment.'
            : 'These counts describe one captured face at viewpoint 048. Measuring absolute segmentation accuracy would require independently labelled reference masks.'}</dd>
        </div>
      </dl>
      <a className="text-link" href={`${base}${directory}manifest.json`}>{fr ? 'Ouvrir le journal de l’exécution réelle (Viewpoint 048)' : 'Open the real Matterport run record (Viewpoint 048)'}</a>
    </details>

  </div>;
}
