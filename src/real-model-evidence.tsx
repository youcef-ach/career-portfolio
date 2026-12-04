import { Fragment } from 'react';
import run from '../public/demos/virtual-staging/demo/evidence/manifest.json';

const directory = 'demos/virtual-staging/demo/evidence/';
const number = new Intl.NumberFormat('en-US');

const outputs = [
  {
    id: 'input',
    label: 'Input image',
    heading: 'Original synthetic room',
    caption: `One upright face of the Blender room, resized to ${run.width} by ${run.height} for inference.`,
  },
  {
    id: 'mask2former',
    label: 'Mask2Former',
    heading: 'Seven semantic classes',
    caption: 'Mask2Former Swin-T labels floor, wall, ceiling, windows, doors, furniture and other regions.',
  },
  {
    id: 'sam',
    label: 'SAM ViT-B',
    heading: 'Accepted mask proposals',
    caption: `SAM refined masks in ${run.stats.accepted} of ${run.stats.prompts} prompted regions on this image.`,
  },
  {
    id: 'difference',
    label: 'Changed pixels',
    heading: 'Where the labels changed',
    caption: `Yellow marks the ${number.format(run.stats.changedPixels)} pixels whose labels changed between the two model outputs.`,
  },
] as const;

export function RealModelEvidence({ base }: { base: string }) {
  return <div className="real-model-evidence">
    <div className="real-evidence-heading">
      <p className="eyebrow">Synthetic room · offline inference</p>
      <h3>Follow the image through the pipeline</h3>
      <p>Choose a stage to compare its output with the same view of the synthetic room.</p>
    </div>

    <fieldset className="real-evidence-selector">
      <legend>Pipeline output</legend>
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
            src={`${base}${directory}${run.assets[output.id].path}`}
            alt={run.assets[output.id].alt}
            width={run.width}
            height={run.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption><strong>{output.heading}</strong><span>{output.caption}</span></figcaption>
        </figure>)}
      </div>
    </fieldset>

    <ul className="real-evidence-legend" aria-label="Semantic class colors">
      {run.classes.map(({ name, rgb }) => <li key={name}><span style={{ backgroundColor: `rgb(${rgb.join(' ')})` }} />{name}</li>)}
    </ul>

    <details className="real-evidence-provenance">
      <summary>Run provenance</summary>
      <dl>
        <div><dt>Mask2Former</dt><dd>{run.models.mask2former.id}</dd></div>
        <div><dt>SAM</dt><dd>{run.models.sam.id} · {run.stats.accepted} of {run.stats.prompts} proposals accepted at an overlap threshold of {run.stats.minimumIoU.toFixed(2)}</dd></div>
        <div><dt>Changed pixels</dt><dd>{number.format(run.stats.changedPixels)} / {number.format(run.stats.totalPixels)}</dd></div>
        <div><dt>Evaluation</dt><dd>These counts describe one image. Segmentation accuracy would require independently labelled reference masks.</dd></div>
      </dl>
      <a className="text-link" href={`${base}${directory}manifest.json`}>Open the synthetic run record</a>
    </details>

  </div>;
}
