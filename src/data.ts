export interface Project {
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly role: string;
  readonly stack: readonly string[];
  readonly status: string;
  readonly repo?: string;
  readonly liveUrl?: { readonly url: string; readonly label: string };
  readonly demo?: { readonly path: string; readonly note: string };
  readonly exhibitionMedia?: { readonly path: string; readonly poster: string; readonly ariaLabel: string; readonly heading: string; readonly description: string };
  readonly evidenceImages?: readonly { readonly path: string; readonly alt: string; readonly caption: string; readonly width: number; readonly height: number }[];
  readonly lead: string;
  readonly context?: string;
  readonly problem: string;
  readonly decisions: readonly { readonly title: string; readonly body: string }[];
  readonly outcome: string;
  readonly limits: string;
  readonly facts: readonly { readonly label: string; readonly value: string }[];
}

export interface CommunityStory {
  readonly image: string;
  readonly width: number;
  readonly height: number;
  readonly group: string;
  readonly eyebrow: string;
  readonly source?: string;
  readonly title: string;
  readonly body: string;
  readonly alt: string;
  readonly featured: boolean;
}

export interface Award {
  readonly title: string;
  readonly year: string;
  readonly result: string;
  readonly detail: string;
  readonly image: string;
  readonly width: number;
  readonly height: number;
  readonly projectSlug?: string;
}

export const projectsRaw = [
  {
    "slug": "azuridtwinup",
    "category": "Geometric Computer Vision · Spatial Computing",
    "title": "AzuridTwinUp",
    "summary": "Industrial digital-twin processing pipeline and WebGL2 viewer I architected end-to-end: fusing 550-station terrestrial LiDAR with UAV still and extracted video-TIFF photogrammetry into streamed meshes, 360° panoramas, measurements, and GIS terrain views.",
    "role": "CTO & co-founder of Azurid · End-to-end pipeline & 3D/360° viewer architecture",
    "stack": [
      "RealityScan",
      "Agisoft Metashape",
      "CloudCompare",
      "QGIS",
      "Python",
      "Three.js",
      "WebGL2",
      "TypeScript",
      "React",
      "NestJS",
      "Prisma",
      "MinIO"
    ],
    "status": "Industrial digital twin platform · March 2026–present",
    "exhibitionMedia": {
      "path": "media/azurid-sitp-highlights.mp4",
      "poster": "media/azurid-sitp-highlights.webp",
      "ariaLabel": "12-second muted SITP exhibition highlights showing Azurid stand discussions and live laptop demonstration",
      "heading": "12-second SITP exhibition highlights",
      "description": "Muted 12-second clip from Azurid’s stand at the 21st International Public Works Fair (SITP, Algiers, November 2026): visitor explanation, stand discussion, and live laptop demonstration."
    },
    "evidenceImages": [
      {
        "path": "media/evidence/azurid_sitp_stand.webp",
        "alt": "Youcef Achouri seated at Azurid’s exhibition stand at SITP Algiers in November 2026 beside a monitor showing AzuridTwinUp’s 3D corridor terrain model and the Azurid Prod banner",
        "caption": "Azurid stand displaying AzuridTwinUp’s 3D corridor terrain model and GIS layers · SITP Algiers, November 2026",
        "width": 1200,
        "height": 989
      },
      {
        "path": "media/evidence/azurid_sitp_demo.webp",
        "alt": "Youcef Achouri demonstrating AzuridTwinUp live on a laptop while exhibition visitors lean in to watch at SITP Algiers",
        "caption": "Live laptop demonstration with visiting engineers at the stand · SITP Algiers, November 2026",
        "width": 1200,
        "height": 900
      },
      {
        "path": "media/evidence/azurid_sitp_pitch.webp",
        "alt": "Youcef Achouri and co-founder discussing Azurid’s digital twin platform beside the Azurid Prod banner at SITP Algiers",
        "caption": "Pitching and technical exchange beside the Azurid Prod banner · SITP Algiers, November 2026",
        "width": 1200,
        "height": 900
      },
      {
        "path": "media/evidence/azurid_sitp_ministry.webp",
        "alt": "Youcef Achouri seated in the 21st SITP exhibition hall in front of the official backdrop and Algerian national flag",
        "caption": "21st International Public Works Fair (SITP) exhibition hall · Algiers, November 2026",
        "width": 1200,
        "height": 900
      }
    ],
    "lead": "As CTO and co-founder of Azurid, I planned, architected, and implemented the processing pipeline and real-time browser viewer behind AzuridTwinUp. The work spans multi-sensor field acquisition across oil-and-gas, industrial plants, and civil corridors, photogrammetric reconstruction and custom video-TIFF extraction, coordinate-frame reconciliation, GPU cubemap/depth rendering in WebGL2, and explicit separation between visual meshes and verified metric frames.",
    "context": "Industrial captures span Matterport Pro3 terrestrial LiDAR (550 stations on El-Merk 02; 10 stations on Four-Intérieur) and multi-thousand-image aerial/terrestrial photogrammetry blocks (2,386 stills + 945 video TIFFs on FIAT; 2,044 mixed route inputs).",
    "problem": "Transforming physical scans and drone imagery into reliable browser inspection tools breaks down if multi-view alignment, coordinate conventions, GPU memory budgets, and measurement authority are left implicit.",
    "decisions": [
      {
        "title": "Isolate photogrammetric priors from visual reconstruction",
        "body": "Custom video-to-TIFF extraction (dji_pipeline.py) splits variable zoom and still/video calibration groups while withholding relative takeoff altitude and coarse gimbal priors."
      },
      {
        "title": "Preserve exact orientation across E57 Z-up and WebGL2 shaders",
        "body": "Set A lossless cubemap permutations, Stage D containment/quaternion checks, and transposed inverse rotation matrices align terrestrial panoramas and RG-packed uint16 depth bubbles with MatterPak geometry."
      },
      {
        "title": "Quantify encoding, geometry, and Mali-G52 shader bottlenecks",
        "body": "Production builds show Stage I KTX2 encoding takes 66–75% of runtime, Meshopt shrinks LOD1 geometry by 88–92%, and profiling on OPPO Mali-G52 MC2 isolated an ~81 ms fragment uniform copy-in bottleneck."
      }
    ],
    "outcome": "Validated end-to-end builds spanning a 550-station facility (56,100 KTX2 tiles, 6,010.99 MB package, 7.42 h runtime) and a 10-station furnace inspection release (1,020 tiles, 128.81 MB, 798.2 s pipeline), alongside browser walkthroughs on desktop and OPPO A38.",
    "limits": "Surveyed Ground Control Points (GCPs) and independent Ground Test checkpoints remain absent on the demonstration scenes shown; uncalibrated viewer readings are flagged as indicative model units until tied to verified control frames.",
    "facts": [
      {
        "label": "Largest LiDAR build",
        "value": "550 stations · 56,100 KTX2 tiles"
      },
      {
        "label": "Geometry compression",
        "value": "88–92% GLB reduction (Meshopt + KTX2)"
      },
      {
        "label": "Photogrammetry ingest",
        "value": "3,331 FIAT & 2,044 route images"
      },
      {
        "label": "Mobile GPU audit",
        "value": "+81 ms copy-in spill isolated (Mali-G52)"
      }
    ]
  },
  {
    "slug": "stethospeech-silent-speech",
    "category": "Deep Learning Research & Bio-signals",
    "title": "StethoSpeech research adaptation",
    "summary": "A PyTorch research adaptation of StethoSpeech: mapping non-audible murmur (NAM) contact-microphone bio-signals to 768-dimensional self-supervised HuBERT representations using a 19.7M-parameter Transformer encoder. Evaluated on 1,133 held-out utterances.",
    "role": "Student project · model adaptation, training and evaluation",
    "stack": [
      "PyTorch",
      "HuBERT Base (L12)",
      "Transformer",
      "AdamW",
      "librosa",
      "Python"
    ],
    "status": "4th-Year Deep Learning Research Project · ESI-SBA · 2026",
    "repo": "https://github.com/youcef-ach/stethospeech-nam-reproduction",
    "evidenceImages": [
      {
        "path": "media/evidence/stethospeech_baseline.svg",
        "alt": "Phase 4A 6-layer Transformer encoder architecture mapping 768-dim HuBERT representations (19.7M parameters, 0.23171 test MAE)",
        "caption": "Phase 4A baseline architecture · 19.7M params · 0.23171 MAE on 1,133 held-out utterances",
        "width": 850,
        "height": 480
      },
      {
        "path": "media/evidence/stethospeech_fft.svg",
        "alt": "Phase 4B FastSpeech2-derived Feed-Forward Transformer architecture feeding Meta AI Unit HiFi-GAN vocoder",
        "caption": "Phase 4B experimental FFT architecture & Unit HiFi-GAN vocoder chain · CTC projection head decoupled from executed loss",
        "width": 920,
        "height": 540
      }
    ],
    "lead": "Developed as a 4th-year Deep Learning research project at ESI-SBA, I adapted the core self-supervised representation mapping framework from Shah et al.’s StethoSpeech (IMWUT 2024). I designed and trained a 19.7M-parameter Transformer encoder that translates non-audible murmur (NAM) captured by neck contact microphones into continuous 768-dimensional speech representations from frozen HuBERT Base layer 12.",
    "context": "Non-audible murmur (NAM) captures silent articulatory speech movements using a specialized contact microphone placed on the speaker's neck, bypassing airborne acoustic degradation. Rather than predicting raw acoustic waveforms directly from noisy bio-signals, modern speech research maps bio-signals to rich self-supervised representations (HuBERT). The target representations are extracted from TTS-generated reference audio aligned with target transcripts across 11,323 matched pairs.",
    "problem": "Murmur recordings suffer from low signal-to-noise ratios, acoustic attenuation, and significant temporal drift compared to standard airborne speech. Directly optimizing an audio vocoder is unstable. The challenge is learning a stable non-linear mapping from raw sensor signals to high-dimensional latent acoustic representations (HuBERT) while properly handling sequence length discrepancies and establishing rigorous, leakage-free evaluation protocols.",
    "decisions": [
      {
        "title": "Extract paired representations with frozen HuBERT Base",
        "body": "I extract layer 12 features from both NAM recordings and TTS-generated target audio using frozen HuBERT Base (768-dimensional). A Transformer encoder predicts the target feature sequence. Linear interpolation aligns predicted and target frame counts for masked L1 loss calculation, focusing the loss strictly on latent representation alignment."
      },
      {
        "title": "Train a 19.7M-parameter Transformer encoder",
        "body": "The baseline architecture uses a 6-layer Transformer encoder (d_model=512, 8 attention heads, 2048-dim FFN, dropout 0.1) with linear input/output projections between the 768-dim HuBERT space and the 512-dim model space. Training ran for 45 epochs using masked L1 loss with AdamW (LR 1e-4, batch 32), gradient clipping at norm 1.0, and ReduceLROnPlateau scheduling. The optimal checkpoint was selected at epoch 35 based on validation performance."
      },
      {
        "title": "Evaluating utterances from familiar speakers",
        "body": "The dataset contains 11,323 matched pairs of murmur recordings and synthesized target utterances. I held out 1,133 utterances for testing. Their speakers also appeared in training. I measured mean absolute error between predicted and target features."
      }
    ],
    "outcome": "The 19.7M-parameter Transformer recorded a feature MAE of 0.23171 on the 1,133 held-out utterances from familiar speakers. The experiment used HuBERT layer-12 features extracted from text-to-speech audio as targets.",
    "limits": "The later FFT training run was interrupted and its CTC head was untrained. The original baseline weights expired. The saved results describe that training run. Speech intelligibility from predicted features and performance on unseen speakers still require evaluation.",
    "facts": [
      {
        "label": "Feature MAE",
        "value": "0.23171"
      },
      {
        "label": "Held-out utterances",
        "value": "1,133"
      },
      {
        "label": "Parameters",
        "value": "19.7M"
      },
      {
        "label": "Architecture",
        "value": "6-layer Encoder (d=512, 8 heads, FFN 2048)"
      },
      {
        "label": "Training",
        "value": "AdamW (LR 1e-4, batch 32, grad clip 1.0)"
      },
      {
        "label": "Loss function",
        "value": "Masked L1 (MAE)"
      },
      {
        "label": "Training epochs",
        "value": "45 (best: epoch 35)"
      },
      {
        "label": "Matched pairs",
        "value": "11,323"
      },
      {
        "label": "Feature dim",
        "value": "768 (HuBERT Base L12)"
      }
    ]
  },
  {
    "slug": "webgpu-spatial-engine",
    "category": "Spatial AI & 3D Scene Understanding",
    "title": "Virtual staging on 3D scans",
    "summary": "An E57 processing pipeline and Babylon.js viewer deployed on a real residential Matterport Pro3 capture (21 viewpoints across 5 rooms), combining 3D cutaway inspection, depth-buffer wall occlusion, and Mask2Former + SAM outputs.",
    "role": "Implemented the processing pipeline, integrated the pretrained models and built the viewer",
    "stack": [
      "Matterport Pro3 LiDAR",
      "E57",
      "Mask2Former",
      "SAM",
      "PyTorch",
      "Babylon.js",
      "WebGPU",
      "Python",
      "FastAPI"
    ],
    "status": "Research prototype · 2026 · Real Matterport live demo",
    "demo": {
      "path": "demos/virtual-staging/",
      "note": "Real residential Matterport Pro3 house tour (21 viewpoints), 3D cutaway mode, and interactive furniture staging with depth occlusion."
    },
    "evidenceImages": [
      {
        "path": "media/virtual-staging/real-viewer-occlusion.webp",
        "alt": "Virtual orange armchair sliced cleanly along the real white living-room drywall edge at Viewpoint 047 using proxy_shell.glb depth occlusion",
        "caption": "Depth-buffer occlusion at Viewpoint 047 · virtual chair clipped along the real living-room drywall plane",
        "width": 1034,
        "height": 620
      },
      {
        "path": "media/virtual-staging/real-viewer-dollhouse.webp",
        "alt": "Textured 3D cutaway house inspection view of the two-story residential scan alongside a synchronized F0 floorplan minimap showing all 21 navigation nodes",
        "caption": "3D cutaway house mode · aligned Z-up textured mesh with synchronized 5-room floorplan minimap",
        "width": 1034,
        "height": 622
      },
      {
        "path": "media/virtual-staging/planes-topdown.webp",
        "alt": "Top-down projection of segmented horizontal planes and 21 LiDAR sweep capture positions across the five captured residential rooms",
        "caption": "Top-down plane segmentation diagnostic and 21 Matterport Pro3 capture poses across 5 rooms",
        "width": 1280,
        "height": 1416
      },
      {
        "path": "media/virtual-staging/proxy-shell.webp",
        "alt": "Derived multi-room 2D architectural floorplan shell separating the five rooms and doorway portals",
        "caption": "Derived 5-room proxy architectural shell separating rooms and doorway navigation portals",
        "width": 1254,
        "height": 1600
      }
    ],
    "lead": "I built a pipeline that projects semantic labels from panorama faces onto metric scanner geometry. The live Babylon.js viewer loads a real residential Matterport Pro3 capture (21 viewpoints across 5 rooms) with a 3D cutaway house view, floorplan minimap, and interactive furniture placement.",
    "context": "E57 scans bundle point clouds, scanner poses, and cubic panoramas. At ingestion, the pipeline registers them in a single metric frame, builds the navigation graph (21 nodes, 51 edges including 4 inter-room portals) and proxy_shell.glb occlusion mesh, and runs offline semantic segmentation.",
    "problem": "A ray through an open doorway can hit the back wall. Placing a door label at that depth would put it in the wrong room. The viewer also needs accurate foreground geometry to hide staged furniture behind real drywall edges as the visitor navigates between viewpoints.",
    "decisions": [
      {
        "title": "Maintain one metric coordinate frame across modalities",
        "body": "Scanner poses and reconstructed mesh geometry are aligned into a single viewer coordinate frame at ingestion, so cubic panoramas, the architectural proxy shell, textured 3D cutaway mesh, IBL environment reflections, and virtual furniture share one metric scale."
      },
      {
        "title": "Using semantic labels to prompt SAM",
        "body": "Pretrained Mask2Former ADE20K classes are grouped into seven structural categories whose bounding regions prompt SAM ViT-B, retaining proposals that pass the 0.30 IoU overlap gate (8 of 9 accepted on the real Viewpoint 048 living-room face, refining 2,907 pixels around windows and glass French doors)."
      },
      {
        "title": "Verify spatial openings with 3D ray casting and depth",
        "body": "The camera ray is intersected with the candidate wall plane and depth rejects openings blocked by nearer geometry. In the doorway regression test, the wall plane is three metres away and a ray through the opening hits a surface five metres away, constraining door samples to the nearer plane."
      },
      {
        "title": "Composite panoramas with a 3D cutaway house view and depth occlusion",
        "body": "A compact 19 KB proxy_shell.glb mesh writes scene depth for the 360° panorama stage while the full textured reference mesh drives the 3D cutaway mode, allowing staged furniture to slice accurately behind real walls without rendering raw proxy geometry in front of photography."
      }
    ],
    "outcome": "The public live demo runs directly on 21 real Matterport Pro3 viewpoints across 5 rooms, supporting inter-room portal navigation, textured 3D cutaway inspection, IBL reflections, and wall depth occlusion. On the real living-room face (Viewpoint 048, ny), 8 of 9 SAM proposals pass the 0.30 IoU gate and 2,907 of 409,600 pixels are refined.",
    "limits": "Pre-existing furniture captured in the Matterport panoramas and proxy geometry is left intact rather than erased; clearing occupied floor space would require additional 3D-consistent panoramic inpainting and mesh cleanup work that was not conducted, so staged objects are positioned in open floor areas. The segmentation IoU threshold also compares two pretrained model outputs against each other rather than hand-labelled masks, web demo cubemaps are compressed to 1024 px per face, and the sample armchair is a lightweight placeholder GLB asset.",
    "facts": [
      {
        "label": "Live public scene",
        "value": "21 viewpoints · 5 real Matterport Pro3 rooms"
      },
      {
        "label": "Navigation graph",
        "value": "21 nodes · 51 edges (4 portals, 47 intra-room)"
      },
      {
        "label": "Vision models",
        "value": "Mask2Former (Swin-T) + SAM (ViT-B)"
      },
      {
        "label": "SAM proposals accepted (048)",
        "value": "8 of 9 (0.30 IoU gate)"
      },
      {
        "label": "SAM-refined pixels (048)",
        "value": "2,907 / 409,600 pixels"
      },
      {
        "label": "Real-time occlusion",
        "value": "proxy_shell.glb + WebGL2 depth buffer"
      }
    ]
  },
  {
    "slug": "operations-intelligence-hub",
    "category": "Agent orchestration",
    "title": "Enterprise Operations Intelligence Hub",
    "summary": "For Team Spooka at NCS Hack 3.0, I implemented a LangGraph workflow that routes an incident to the relevant departments and reconciles their recommendations. Our team placed third of 25.",
    "role": "AI agent architect and orchestration lead",
    "stack": [
      "LangGraph",
      "Claude",
      "Python",
      "FastAPI",
      "JSON"
    ],
    "status": "NCS Hack 3.0 (3rd place of 25 teams) · June 2026",
    "repo": "https://github.com/youcef-ach/ncs-hack-operations-intelligence-hub",
    "lead": "In a 4-person engineering team, I architected and implemented the multi-agent orchestration system for the Enterprise Operations Intelligence Hub. Developed prior to the competition and tailored to the NCS Hack 3.0 challenge, the system won 3rd place among 25 teams. I designed the LangGraph state machine, conditional department routing, synthesis reconciliation engine, and deterministic execution mode.",
    "context": "Enterprise incidents rarely affect a single domain: an operational crisis impacts HR, finance, and security policies simultaneously. We developed this platform to coordinate autonomous domain-specific agents, analyze cross-departmental impact, and reconcile policy disagreements before escalating to human leadership.",
    "problem": "An operational incident can involve several departments at once. Each department agent needs enough context to respond independently, and a decision maker needs one consolidated brief that explains the proposed actions and flags where they conflict.",
    "decisions": [
      {
        "title": "Route incidents through a LangGraph state graph",
        "body": "I built a StateGraph with conditional routing to HR, Finance and Security modules. Selected branches receive structured state and converge before reconciliation, making the responsibilities and handoffs inspectable."
      },
      {
        "title": "Reconcile conflicting proposals before briefing",
        "body": "A reconciliation node gathers all department outputs, detects conflicting recommendations (e.g., HR approves an action that Security blocks), and produces a structured executive brief with the final decision and supporting rationale from each department."
      },
      {
        "title": "Make the workflow inspectable without an API key",
        "body": "I implemented a deterministic mock mode alongside the Claude-backed path. The mock uses fixture data to drive the same graph topology, making it possible to trace execution, inspect intermediate state, and run automated tests without calling a live LLM."
      }
    ],
    "outcome": "Team Spooka placed third of 25 teams. The public repository includes three deterministic scenarios and two tests. In the vendor scenario, the final brief records the department disagreement and explains the action it recommends.",
    "limits": "The public examples use simulated incidents and adapters. They show routing and reconciliation on those fixtures. They do not measure a live model’s reliability on enterprise decisions.",
    "facts": [
      {
        "label": "Team result",
        "value": "3rd place of 25 teams"
      },
      {
        "label": "Event",
        "value": "NCS Hack 3.0"
      },
      {
        "label": "My role",
        "value": "Agent orchestration"
      },
      {
        "label": "Team size",
        "value": "4"
      }
    ],
    "evidenceImages": [
      {
        "path": "media/ncs-conflict-report.png",
        "alt": "The mock dashboard recommends blocking a vendor action until a binding objection is cleared, with next steps for each department.",
        "caption": "Executive brief from the synthetic vendor conflict scenario · Local mock run",
        "width": 1092,
        "height": 268
      },
      {
        "path": "media/evidence/ncs_hack_award.webp",
        "alt": "Team Spooka with their third-place award at NCS Hack",
        "caption": "Team Spooka · NCS Hack 3.0, June 2026",
        "width": 960,
        "height": 1200
      }
    ]
  },
  {
    "slug": "arabic-structured-ie",
    "category": "Applied NLP & LLMs",
    "title": "Arabic structured information extraction",
    "summary": "Developed during our 4th-year multidisciplinary project with an institutional partner: a GIS platform converting Arabic operational instructions into structured map layers, featuring a local Qwen 2.5 7B extraction module and recursive Draft 7 schema validation.",
    "role": "Project & AI/GIS team lead · module developer",
    "stack": [
      "Qwen 2.5 7B",
      "LoRA",
      "Ollama",
      "Python",
      "JSON Schema Draft 7"
    ],
    "status": "4th-Year Multidisciplinary Project · Institutional Partner · Feb–May 2026",
    "repo": "https://github.com/youcef-ach/arabic-structured-llm-extractor",
    "evidenceImages": [
      {
        "path": "media/evidence/planmilt_tactical_canvas.webp",
        "alt": "PlanMilt DZ Arabic RTL GIS map centered on synthetic Sidi Bel Abbès sector with NATO APP-6 symbology",
        "caption": "PlanMilt DZ RTL Arabic tactical GIS canvas with NATO APP-6 symbology (synthetic Sidi Bel Abbès scenario)",
        "width": 1440,
        "height": 900
      },
      {
        "path": "media/evidence/planmilt_arabic_command.webp",
        "alt": "Arabic LLM command input modal executing structured extraction on synthetic scenarios",
        "caption": "Arabic natural-language command panel feeding local Qwen 2.5 7B structured schema extraction",
        "width": 1440,
        "height": 900
      },
      {
        "path": "media/evidence/planmilt_synthetic_demo.webp",
        "alt": "Validated JSON entities rendered on the synthetic GIS canvas",
        "caption": "Draft 7 schema-validated entities rendered automatically onto map layers",
        "width": 1440,
        "height": 900
      }
    ],
    "lead": "For ESI-SBA’s 4th-year Multidisciplinary Engineering Project (Projet Pluridisciplinaire, Feb–May 2026), I coordinated the multidisciplinary team alongside an institutional partner—allocating tasks and tracking progress across AI and GIS sub-teams—to build a decision-support GIS platform turning Arabic instructions into mapped operational layers. On the technical side, I fine-tuned Qwen 2.5 7B via LoRA on the partner's 24GB VRAM GPU workstation using confidential datasets and built the standalone Ollama structured extraction module with recursive Draft 7 JSON Schema validation.",
    "context": "PlanMilt DZ was developed in collaboration with an institutional partner. We conducted on-site visits, and the partner supplied a 24GB VRAM GPU workstation for the team’s model fine-tuning (LoRA) on proprietary Arabic datasets (those confidential weights and data remain institutional property). My open-source repository isolates the Arabic extraction module linking natural-language instructions to structured GIS layers via local Ollama inference and recursive Draft 7 JSON Schema contracts (supporting 3 top-level entity classes, 6 hierarchical unit levels, and 4 affiliation classes).",
    "problem": "Arabic operational instructions are natural to read but difficult to turn into predictable application inputs. A language model can suggest a structured representation, but its response might be malformed JSON, omit required fields, or include unexpected types. The application needs a reliable contract that rejects invalid structures before they reach the GIS business logic.",
    "decisions": [
      {
        "title": "Fine-tune via LoRA and run inference locally with Qwen 2.5 7B",
        "body": "The team fine-tuned Qwen 2.5 7B using LoRA on the partner's 24GB VRAM GPU on confidential domain data. The Python extraction module calls the model through Ollama with domain-engineered system prompts and structured output constraints. Local execution guarantees that confidential operational data never leaves institutional hardware."
      },
      {
        "title": "Enforce structure with JSON Schema (Draft 7)",
        "body": "I defined a Draft 7 JSON Schema specifying three top-level entity types (areas_of_operation, tactical_lines, forces) with a recursive military_unit definition that supports six hierarchical levels (battalion, company, platoon, squad, vehicle, heavy_weapon) and four affiliations (friendly, enemy, neutral, unknown). Each unit carries optional location coordinates, task descriptions, and nested sub_units. The parser calls json.loads on the model response, then validates the parsed object against the schema using Draft7Validator. Invalid structures are rejected before the application consumes them."
      },
      {
        "title": "Make the subsystem inspectable on its own",
        "body": "The public repository contains the standalone extractor, the full schema, synthetic Arabic inputs, and an 8-test suite. It can be understood and evaluated without access to the private team application."
      }
    ],
    "outcome": "The extractor enforces structural validity by rejecting malformed or incomplete model outputs against the Draft 7 schema. The public repository includes the schema, prompt templates, synthetic Arabic examples, and tests for inspecting that behavior.",
    "limits": "Schema validation checks the shape of a response—it does not establish that the model correctly understood the Arabic instruction’s semantic meaning. No extraction accuracy benchmark (F1, precision, recall) was run. The integrated GIS application is private.",
    "facts": [
      {
        "label": "Inference",
        "value": "Local (Ollama)"
      },
      {
        "label": "Output contract",
        "value": "JSON Schema Draft 7"
      },
      {
        "label": "Model",
        "value": "Qwen 2.5 7B"
      },
      {
        "label": "Schema entities",
        "value": "3 top-level, 6 unit levels"
      },
      {
        "label": "Validation",
        "value": "Two-stage (syntax + schema)"
      },
      {
        "label": "Public tests",
        "value": "8"
      }
    ]
  },
  {
    "slug": "numpy-mlp-from-scratch",
    "category": "Machine learning foundations",
    "title": "Neural network from scratch in NumPy",
    "summary": "A two-layer MNIST classifier with a NumPy training loop, analytical gradients and a five-seed evaluation.",
    "role": "Independent implementation and evaluation",
    "stack": [
      "Python",
      "NumPy",
      "MNIST"
    ],
    "status": "Public code",
    "repo": "https://github.com/youcef-ach/training-mlp-from-scratch-lab",
    "evidenceImages": [
      {
        "path": "media/evidence/mlp_training_curves.webp",
        "alt": "Pure NumPy 784-128-10 MLP training and validation loss dropping from 3.80 to 1.67 alongside validation accuracy climbing from 12.60% to 92.32% over 10 epochs",
        "caption": "Executed main.ipynb convergence · 784 → 128 → 10 MLP across 10 epochs vs 5-seed test baseline (91.62% ± 0.23pp)",
        "width": 1624,
        "height": 616
      }
    ],
    "lead": "I implemented the forward and backward passes of a small digit classifier in NumPy. To check the derivatives, I compared the gradients from backpropagation with finite differences before training on MNIST.",
    "context": "The network maps 784 input pixels through 128 ReLU units to 10 classes. I trained it with mini-batch SGD for 10 epochs using a learning rate of 0.01 and batches of 64.",
    "problem": "A training loss can decrease even when a gradient is slightly wrong. I wanted a numerical check of each weight gradient and a repeatable measure of how much the test score varied with the random seed.",
    "decisions": [
      {
        "title": "Vectorize forward operations by hand in NumPy",
        "body": "The model processes mini-batches as 2D matrices. Affine transformations (Z₁ = X·W₁, Z₂ = A₁·W₂), element-wise ReLU activation gating, and numerically stabilized softmax probabilities are implemented from scratch using primitive NumPy array operations, ensuring execution speed and memory efficiency without framework shortcuts."
      },
      {
        "title": "Derive analytical backpropagation gradients by hand",
        "body": "Rather than relying on automatic differentiation (torch.autograd), I derived the exact analytical gradients using multivariable calculus: dW₂ = (A₁ᵀ·dZ₂) / m and dW₁ = (Xᵀ·dZ₁) / m, where dZ₁ = (dZ₂·W₂ᵀ) ⊙ (Z₁ > 0). Central finite-difference gradient checks on test inputs gave a relative error below 6.2e-10."
      },
      {
        "title": "Document the evaluation protocol",
        "body": "The public baseline separates training (50k), validation (10k), and test (10k) splits. Seeds, learning rate, batch size, and the number of test images consumed by the batch loop are documented in the README. The 9,984 consumed images (vs. 10,000) reflect the final mini-batch truncation at the chosen batch size."
      }
    ],
    "outcome": "The hand-implemented NumPy baseline achieves 91.62% mean test accuracy with a standard deviation of 0.23 percentage points across five random seeds on 9,984 MNIST test images. The repository includes 18 unit tests verifying matrix dimensions, gradient correctness, and the manual training loop.",
    "limits": "The five runs use the same evaluation split. Their spread measures training-seed variation. The batch loop evaluates 9,984 test examples and skips the remaining 16.",
    "facts": [
      {
        "label": "Implementation",
        "value": "NumPy and analytical backpropagation"
      },
      {
        "label": "Mean accuracy (5 seeds)",
        "value": "91.62% ± 0.23pp"
      },
      {
        "label": "Architecture",
        "value": "784 → 128 → 10"
      },
      {
        "label": "Optimizer",
        "value": "Mini-batch SGD (LR 0.01, batch 64)"
      },
      {
        "label": "Test images consumed",
        "value": "9,984"
      },
      {
        "label": "Tests",
        "value": "18"
      }
    ]
  },
  {
    "slug": "english-french-translation",
    "category": "NLP & Transformer foundations",
    "title": "English–French neural translation models",
    "summary": "Four PyTorch architectures built from scratch (no nn.Transformer)—studying bottlenecks and architectural evolution from BiLSTM to Bahdanau attention and causal / cross-attention Transformers on 239,189 pairs.",
    "role": "Built models from scratch and analyzed architectural tradeoffs",
    "stack": [
      "PyTorch",
      "Attention mechanisms",
      "Transformers",
      "LSTM",
      "Gensim",
      "Python"
    ],
    "status": "4th-Year NLP Capstone Project · ESI-SBA · Public code",
    "repo": "https://github.com/youcef-ach/english-to-frensh-translation-model",
    "evidenceImages": [
      {
        "path": "media/evidence/translation_training_curves.webp",
        "alt": "Recorded BiLSTM with Bahdanau Attention epoch average loss curve (10.80 down to 1.47 across epochs 0-4) alongside final recorded losses across Decoder-Only (2.604), BiLSTM+Attention (1.465), and Encoder-Decoder Transformer (0.0006)",
        "caption": "Executed notebook loss logs · BiLSTM + Bahdanau Attention (epochs 0–4) and recorded final training losses across Transformer variants",
        "width": 1624,
        "height": 616
      }
    ],
    "lead": "For a fourth-year NLP project at ESI-SBA, I built four translation architectures from scratch in PyTorch and analyzed their failure modes and progression: starting from a fixed-context nn.LSTM encoder–decoder, adding Bahdanau alignment attention, and building decoder-only and encoder–decoder Transformers.",
    "context": "The Tatoeba English–French dataset (fra.txt, ~34.5 MB, 239,189 sentence pairs) provides the reference corpus. Tokenization is word-level via Gensim, with punctuation mapped to explicit tokens and a vocabulary of 49,654 words built from the full corpus. Special tokens (PAD, SOS, EOS, UNK) anchor the sequence boundaries.",
    "problem": "I wanted to see what information the decoder can use at each time step, how attention changes its context, and how padding and causal masks affect the calculation.",
    "decisions": [
      {
        "title": "Building a recurrent baseline with nn.LSTM",
        "body": "The first notebook implements a bidirectional LSTM encoder (hidden size 256) with packed sequences and a unidirectional LSTM decoder (hidden size 512) initialized from concatenated forward and backward encoder states. FP16 mixed precision and gradient clipping are included, isolating the bottleneck of compressing an entire sequence into a single fixed-length vector."
      },
      {
        "title": "Adding attention to the recurrent decoder",
        "body": "I compute alignment scores from decoder and encoder states and mask source padding before the softmax. At each decoding step the model combines the weighted context vector with the decoder input."
      },
      {
        "title": "Implementing attention and masking in the Transformer notebooks",
        "body": "I implemented the attention projections, causal masks and cross-attention in PyTorch. In the encoder–decoder notebook, each decoder layer attends to earlier target tokens and to the source representation before the next token is selected."
      }
    ],
    "outcome": "The notebooks include smoke tests for model updates on small inputs. These check the mechanics of the implementation. A held-out translation evaluation would be needed for a claim about translation quality.",
    "limits": "The notebooks use word-level tokenization. The full corpus was not trained to convergence and there is no held-out BLEU score.",
    "facts": [
      {
        "label": "Implementation",
        "value": "nn.LSTM recurrent layers and custom attention"
      },
      {
        "label": "Architectures",
        "value": "4 (BiLSTM, +Attention, Decoder-only, Enc-Dec Transformer)"
      },
      {
        "label": "Corpus",
        "value": "Tatoeba EN–FR (239,189 pairs)"
      },
      {
        "label": "Vocabulary",
        "value": "49,654 words"
      },
      {
        "label": "Framework",
        "value": "PyTorch"
      }
    ]
  },
  {
    "slug": "word2vec-from-scratch",
    "category": "Machine learning foundations",
    "title": "Word2Vec from scratch",
    "summary": "A PyTorch notebook comparing the CBOW and Skip-gram objectives on a small corpus. The model uses two embedding dimensions so word coordinates can be plotted directly.",
    "role": "Implemented the training examples and model objectives",
    "stack": [
      "PyTorch",
      "NLTK",
      "Gensim",
      "Python"
    ],
    "status": "Public code",
    "repo": "https://github.com/youcef-ach/word2vec_from_scratch",
    "evidenceImages": [
      {
        "path": "media/evidence/word2vec_cbow_init.webp",
        "alt": "Initial untrained 2D full-vocabulary word embedding coordinates scattered near [-2.5, 2.2] before CBOW optimization",
        "caption": "Untrained 2D embeddings (Epoch 0) · random initialization prior to CBOW optimization",
        "width": 999,
        "height": 855
      },
      {
        "path": "media/evidence/word2vec_cbow_trained.webp",
        "alt": "Trained CBOW 2D vocabulary embeddings spanning [-12, 11] after 200 epochs in PyTorch",
        "caption": "Trained CBOW 2D embedding geometry after 200 epochs (loss 4.2421 → 1.3810)",
        "width": 1008,
        "height": 855
      },
      {
        "path": "media/evidence/word2vec_skipgram_trained.webp",
        "alt": "Trained Skip-gram 2D vocabulary embeddings spanning [-10.5, 11.5] after 200 epochs in PyTorch",
        "caption": "Trained Skip-Gram 2D embedding geometry after 200 epochs (loss 4.3066 → 2.8083)",
        "width": 1027,
        "height": 855
      }
    ],
    "lead": "I implemented sentence-aware context windows and the CBOW and Skip-gram objectives in PyTorch. I used NLTK for tokenization, Gensim for the vocabulary and two-dimensional embeddings so individual token coordinates could be inspected.",
    "problem": "CBOW predicts a centre word from its neighbours. Skip-gram predicts neighbours from the centre word. I wanted to trace how one sentence becomes two different sets of training examples.",
    "decisions": [
      {
        "title": "Build sentence-aware sliding window generator by hand",
        "body": "Text is tokenized with NLTK and indexed into an explicit vocabulary with Gensim Dictionary. I hand-coded a sentence-aware sliding window generator (window size = 2, 4 neighbors total) that strictly respects sentence boundaries—preventing cross-sentence context pollution. Training pairs are assembled directly: (center, context) pairs for Skip-gram, and (context_list, center) pairs for CBOW."
      },
      {
        "title": "Train 2D embeddings for direct geometric inspection",
        "body": "Instead of high-dimensional embeddings (e.g. 100D–300D) that require lossy dimensionality reduction like PCA or t-SNE to visualize, I configured both models with 2-dimensional embedding spaces. This allows direct plotting of word vector coordinates (x, y) before and after training, making the geometrical displacement driven by semantic co-occurrence directly visible."
      },
      {
        "title": "Constructing the two objectives",
        "body": "CBOW averages the context representations before projection to vocabulary scores. Skip-gram uses the centre representation to score the neighbouring tokens."
      }
    ],
    "outcome": "Saved notebook runs track 200 epochs of full-softmax optimization, reducing training loss from 4.2421 to 1.3810 for CBOW and from 4.3066 to 2.8083 for Skip-gram while plotting the learned 2D token geometry.",
    "limits": "Both models train on a compact instructional corpus using full softmax without negative sampling, and no downstream word-analogy or semantic similarity benchmark is evaluated.",
    "facts": [
      {
        "label": "Implementation",
        "value": "PyTorch CBOW and Skip-gram objectives"
      },
      {
        "label": "Architectures",
        "value": "Skip-gram & CBOW (both implemented)"
      },
      {
        "label": "Embedding dim",
        "value": "2D (direct geometric visualization, no PCA/t-SNE)"
      },
      {
        "label": "Pipeline",
        "value": "Hand-crafted sentence-aware windowing"
      },
      {
        "label": "Training",
        "value": "200 epochs, LR 0.01"
      },
      {
        "label": "Framework",
        "value": "PyTorch (basic tensor primitives)"
      }
    ]
  },
  {
    "slug": "voice-tutoring-prototype",
    "category": "Guided learning project",
    "title": "Voice tutoring prototype",
    "summary": "A tutorial-based React learning project integrating Vapi voice sessions, final-transcript display and completed-session metadata in Supabase, paired with a public Vercel UI showcase.",
    "role": "Tutorial-based implementation with subsequent additions",
    "stack": [
      "React",
      "React Router v7",
      "Vapi",
      "GPT-4",
      "Deepgram",
      "ElevenLabs",
      "Supabase",
      "Clerk"
    ],
    "status": "Private repo (youcef-ach/LMS) · Live UI showcase",
    "liveUrl": {
      "url": "https://voice-tutoring-demo.vercel.app",
      "label": "Open live Vercel demo"
    },
    "evidenceImages": [
      {
        "path": "media/evidence/lms_home.webp",
        "alt": "Converso dashboard showing Featured Popular Companions cards, recently completed sessions table, and Build a New Companion CTA",
        "caption": "Companion dashboard · Popular AI tutors grid, completed sessions table, and builder CTA",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/lms_session.webp",
        "alt": "Active AI voice tutor session displaying Lottie soundwave animation, Mute Microphone toggle, End Session button, and simulated Vapi live transcript feed",
        "caption": "Live voice tutor session · animated soundwave state, microphone control, and transcript stream",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/lms_library.webp",
        "alt": "Searchable and subject-filtered Companion Library across Science, Maths, Language, Coding, History, and Economics tutors",
        "caption": "Companion library · instant search, subject filter, and bookmark state across six disciplines",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/lms_builder.webp",
        "alt": "Companion Builder form configuring custom AI tutor name, subject, curriculum topic, ElevenLabs voice, and conversation style",
        "caption": "Companion builder · customizable tutor persona, voice selection, and session pacing",
        "width": 1280,
        "height": 800
      }
    ],
    "lead": "I followed a React Router v7 + Vapi tutorial to build this voice-tutoring platform (youcef-ach/LMS) and extended its views and lesson flow. It connects a companion catalog, custom tutor builder, Clerk user context, and live Vapi sessions using Deepgram, GPT-4, and ElevenLabs.",
    "problem": "A voice tutor interface needs to represent connection and speaking states cleanly, display live dialogue turns, and associate completed sessions with a user—while keeping sensitive third-party credentials safely off public demo deployments.",
    "decisions": [
      {
        "title": "Route audio through Vapi’s managed pipeline",
        "body": "Vapi manages speech recognition, LLM dialogue, and synthesis. The React client listens for call, speech, and final-transcript events, drives a Lottie waveform state indicator, and detaches listeners cleanly on unmount."
      },
      {
        "title": "Record completed sessions separately from live transcripts",
        "body": "In the original React Router v7 SSR codebase, session completion records companion_id and user_id into Supabase with Clerk JWT auth, while live utterances stay in React component state during the call."
      },
      {
        "title": "Publish a zero-secret interactive Vercel showcase",
        "body": "No live Vercel deployment existed for youcef-ach/LMS and its local config used a placeholder Supabase host behind a Clerk login gate. I compiled and deployed a standalone public frontend showcase on Vercel simulating Clerk auth, Supabase persistence, and Vapi transcript streams so visitors can test the full workflow directly."
      }
    ],
    "outcome": "The source repository implements configurable tutors, subject filtering, bookmarking, custom companion creation, and live session controls. The deployed Vercel showcase at voice-tutoring-demo.vercel.app exposes the full interactive UI, while audio streaming and database persistence remain simulated client-side.",
    "limits": "Because Clerk, Supabase, and Vapi API keys are omitted in the public build, live WebRTC voice synthesis and real database writes are simulated in the hosted demo. Measured voice latency and learning efficacy are not evaluated.",
    "facts": [
      {
        "label": "Live Vercel showcase",
        "value": "voice-tutoring-demo.vercel.app"
      },
      {
        "label": "Speech recognition",
        "value": "Deepgram (via Vapi SDK)"
      },
      {
        "label": "Dialogue & synthesis",
        "value": "GPT-4 + ElevenLabs"
      },
      {
        "label": "Auth & storage (SSR repo)",
        "value": "Clerk + Supabase"
      },
      {
        "label": "Private source",
        "value": "youcef-ach/LMS"
      }
    ]
  },
  {
    "slug": "clinical-consultation-workflow",
    "category": "Frontend architecture",
    "title": "e-RCP clinical consultation frontend",
    "summary": "A React interface for multidisciplinary clinical consultations. I owned the frontend architecture and implementation, integrating configurable forms, case views and document handling with the team’s Django REST API.",
    "role": "Frontend architecture and implementation; team-owned backend",
    "stack": [
      "React",
      "JavaScript",
      "REST APIs",
      "Configurable forms"
    ],
    "status": "Private prototype",
    "evidenceImages": [
      {
        "path": "media/evidence/ercp_form.webp",
        "alt": "e-RCP configurable clinical intake form renderer using synthetic records",
        "caption": "Configurable multidisciplinary case intake form · local synthetic demonstration",
        "width": 1264,
        "height": 1496
      },
      {
        "path": "media/evidence/ercp_patient.webp",
        "alt": "Patient details and linked medical cases table in e-RCP React client",
        "caption": "Patient dossier view and linked case list · synthetic sample patient",
        "width": 1264,
        "height": 912
      },
      {
        "path": "media/evidence/ercp_meeting.webp",
        "alt": "Clinical multidisciplinary meeting view in e-RCP",
        "caption": "Scheduled multidisciplinary RCP meeting screen · local read-only preview",
        "width": 1280,
        "height": 720
      }
    ],
    "lead": "I owned the frontend from architecture and design decisions through implementation. The React application supports multidisciplinary case review and configurable consultation forms, integrating with a Django REST backend developed by the team.",
    "problem": "Specialists need to review a case, navigate its documents and complete the right consultation form without losing context. The frontend must translate nested API structures into usable screens and represent loading, validation and access failures clearly.",
    "decisions": [
      {
        "title": "Build the interface around the consultation workflow",
        "body": "Case, meeting and document interfaces share a consistent React application structure. The frontend presents the team’s workflow and integrates its API; server-side authorization and clinical decisions remain backend responsibilities."
      },
      {
        "title": "Render configurable forms instead of duplicating screens",
        "body": "The frontend consumes configurable form structures so consultation types can collect different fields within the same application. Nested data and validation feedback are presentation concerns I implemented in the client."
      },
      {
        "title": "Keep contribution and deployment scope explicit",
        "body": "My responsibility was the frontend architecture and implementation. The private organisational source includes team backend work; it is not republished as my standalone project. Demonstrations should use synthetic patient information."
      }
    ],
    "outcome": "A local walkthrough now exercises the implemented patient dossier, case-linked meeting view, configurable form editor and renderer, and a pre-seeded submission. The walkthrough uses invented records and a read-only local API. The existing three schema tests and both normal and demonstration builds passed. My contribution covers the frontend; the Django backend belongs to the team.",
    "limits": "This private prototype is not established as a clinical deployment or a compliant medical system. The walkthrough demonstrates frontend behaviour with simulated responses, not backend persistence, authorization or clinical outcomes. It uses the private development mirror; parity with the organisation repository’s latest revision remains unconfirmed.",
    "facts": [
      {
        "label": "My scope",
        "value": "Frontend architecture → implementation"
      },
      {
        "label": "Client",
        "value": "React"
      },
      {
        "label": "Integration",
        "value": "Team Django REST API"
      },
      {
        "label": "Source",
        "value": "Private organisation repository"
      }
    ]
  },
  {
    "slug": "panoriha-advanced",
    "category": "Spatial web systems",
    "title": "Panoriha 360 & Panoriha Advanced",
    "summary": "From my 2nd-year multidisciplinary virtual tour platform built without a 360 camera—stitching tripod DSLR grids (Canon EOS M50 & M6 Mark II) into Autopanogiga equirectangular scans on Supabase (panoriha)—to its NestJS, Prisma, and MinIO backend evolution (panoriha_advanced).",
    "role": "Full-stack & 3D WebGL developer (2nd-year team lead · solo v2 backend)",
    "stack": [
      "Autopanogiga",
      "Canon EOS M50 / M6 II",
      "Three.js",
      "GSAP",
      "React",
      "Supabase",
      "NestJS",
      "Prisma",
      "MinIO"
    ],
    "status": "2nd-year project (2024–2025) & 2026 refactor · Live 360° demo",
    "demo": {
      "path": "demos/panoriha/",
      "note": "Self-hosted interactive 6-scene ESI-SBA 360° campus tour using real Autopanogiga DSLR stitches and an interactive /admin 3D raycaster."
    },
    "liveUrl": {
      "url": "https://panoriha.vercel.app",
      "label": "Original Vercel URL"
    },
    "evidenceImages": [
      {
        "path": "media/evidence/panoriha_courtyard.webp",
        "alt": "ESI-SBA main courtyard 360-degree Three.js sphere viewer rendering a Canon EOS M50 Autopanogiga panorama",
        "caption": "Scene 01 · ESI-SBA Courtyard in Three.js interior sphere projection (6518×3259 Autopanogiga stitch)",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/panoriha_raycaster.webp",
        "alt": "Central staircase hall showing floating CSS2D navigation pin and active /admin 3D sphere raycaster coordinates",
        "caption": "Interactive CSS2D destination pin and /admin 3D raycaster sampling exact (x, y, z) coordinates",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/panoriha_amphitheater.webp",
        "alt": "Main red-seat ESI-SBA amphitheater rendered interactively inside the Panoriha WebGL tour viewer",
        "caption": "Scene 06 · Main Auditorium tripod sequence stitched without 360 camera hardware",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/panoriha_equirect_pano1.webp",
        "alt": "Raw 2:1 equirectangular panorama output exported from Autopanogiga before WebGL spherical projection",
        "caption": "Raw 2:1 equirectangular projection exported from Autopanogiga (Canon EOS M50 multi-angle tripod capture)",
        "width": 1600,
        "height": 800
      }
    ],
    "lead": "Panoriha began as my 2nd-year multidisciplinary (2CP) project at ESI-SBA to build a campus virtual tour platform—starting from raw DSLR photography on a tripod stitched in Autopanogiga (youcef-ach/panoriha on Supabase), and later evolving into a NestJS, Prisma, and MinIO backend architecture (youcef-ach/panoriha_advanced).",
    "context": "Because our 2nd-year team did not have access to an Insta360 or dedicated 360° camera, we mounted Canon EOS M50 and Canon EOS M6 Mark II cameras on a tripod, shot overlapping rotational grids across 6 ESI-SBA campus locations, and aligned them into 2:1 equirectangular projections (5306×2653 to 6518×3259) in Autopanogiga.",
    "problem": "Building seamless 360° navigation from manual camera rigs required clean spherical mapping, an authoring tool to place 3D doorway waypoints without hardcoding coordinates, and later a proper relational/object-storage architecture beyond early Supabase tables.",
    "decisions": [
      {
        "title": "Panoriha v1 · Stitch tripod DSLR captures into 2:1 equirectangular tours",
        "body": "Multi-angle Canon EOS M50 and M6 Mark II photographs from May 2024 were stitched in Autopanogiga into equirectangular images, mapped onto inverted Three.js SphereGeometry meshes with OrbitControls, CSS2DRenderer floating markers, and GSAP animated fly-in transitions."
      },
      {
        "title": "Build a visual /admin raycaster & Supabase persistence",
        "body": "Rather than hand-tuning spherical coordinates, I added an /admin studio (AdminModel.jsx) using Three.Raycaster so creators double-click inside any panorama to sample (x, y, z) coordinates and save linked scenes (`scenes` / `scenes2`) to Supabase (originally deployed at panoriha.vercel.app)."
      },
      {
        "title": "Preserve full playback offline after free-tier Supabase expiration",
        "body": "During this portfolio verification, panoriha.vercel.app showed the collection selector cleanly while its free-tier Supabase domain had stopped resolving. I packaged a self-hosted 6-scene interactive build in demos/panoriha/ directly from the original Three.js/GSAP architecture and Autopanogiga campus panoramas."
      },
      {
        "title": "Panoriha Advanced · Refactor persistence to NestJS, Prisma, and MinIO",
        "body": "In the 2026 successor repo (panoriha_advanced), I separated metadata and binary asset storage behind a NestJS API with Prisma (User, Tour, Panorama, Scan, Tag) and MinIO presigned PUT uploads—establishing engineering patterns later applied in AzuridTwinUp."
      }
    ],
    "outcome": "Visitors can explore all six real stitched ESI-SBA campus locations (courtyard, colonnade, staircase hall, corridors, and both amphitheaters) interactively in demos/panoriha/ and inspect the /admin raycaster tool, tracing the complete progression from Autopanogiga photography to NestJS + MinIO infrastructure.",
    "limits": "The external panoriha.vercel.app deployment’s free-tier Supabase instance is no longer active (so its remote scenes fail to fetch), which is why the portfolio hosts the self-contained demos/panoriha/ showcase. Presigned uploads in panoriha_advanced remain backend preparation without load benchmarks.",
    "facts": [
      {
        "label": "Origin repo",
        "value": "youcef-ach/panoriha (2nd-year 2CP · Supabase)"
      },
      {
        "label": "Capture pipeline",
        "value": "Canon EOS M50 / M6 II + Autopanogiga (6518×3259)"
      },
      {
        "label": "Viewer stack",
        "value": "Three.js + CSS2DRenderer + GSAP + /admin Raycaster"
      },
      {
        "label": "v2 backend refactor",
        "value": "panoriha_advanced (NestJS · Prisma · MinIO)"
      }
    ]
  },
  {
    "slug": "deep-q-learning",
    "repo": "https://github.com/youcef-ach/deep-reinforcement-learning-dqn-benchmarks",
    "category": "Reinforcement learning",
    "title": "Deep Q-learning experiments",
    "summary": "DQN, Double DQN and dueling networks in PyTorch, with 90 archived runs across control, Atari and custom grid environments. The case study reports both successful control policies and unsuccessful experiments.",
    "role": "Academic implementation and experimental study",
    "stack": [
      "Python",
      "PyTorch",
      "Gymnasium",
      "NumPy"
    ],
    "status": "Course project · 2026 · Archived run evidence",
    "evidenceImages": [
      {
        "path": "media/evidence/dqn_cartpole_comparison.webp",
        "alt": "CartPole-v1 20-episode moving average return curves comparing DQN Baseline, Double DQN, Dueling DQN, and Dueling Double DQN up to episode 300 against the 475 solved threshold",
        "caption": "CartPole-v1 learning curves · multi-seed DQN, Double DQN, and Dueling variants",
        "width": 1280,
        "height": 753
      },
      {
        "path": "media/evidence/dqn_lunarlander_comparison.webp",
        "alt": "LunarLander-v3 20-episode moving average return curves comparing DQN variants across 250 episodes relative to the 200 solved threshold",
        "caption": "LunarLander-v3 learning curves · Dueling Double DQN reaching highest late-episode return",
        "width": 1280,
        "height": 753
      },
      {
        "path": "media/evidence/dqn_pong_ablation.webp",
        "alt": "ALE/Pong-v5 ablations across seeds 0, 1, and 2 comparing Hard Update, Soft Update, No Experience Replay, and No Target Network flat near -20 return",
        "caption": "ALE/Pong-v5 ablations (Seeds 0, 1, 2) · recorded failure analysis staying near −20 return",
        "width": 1280,
        "height": 753
      }
    ],
    "lead": "I implemented and compared deep Q-learning variants across CartPole, LunarLander, Pong and TreasureGrid. The project examines how replay, target updates and network structure affect learning, with the original run configurations and evaluation returns retained for inspection.",
    "problem": "A working training loop does not show whether an algorithm learned a reliable policy. The study needs comparable variants, explicit training budgets, multiple seeds and evaluation without exploration noise.",
    "decisions": [
      {
        "title": "Separate algorithm components from the experiment runner",
        "body": "The core contains vector and image Q-networks, replay storage, hard and soft target updates, Double DQN action selection and dueling value/advantage heads. The runner handles training, checkpoints and greedy evaluation; configuration files retain each experiment’s budget."
      },
      {
        "title": "Retain individual runs and aggregate across seeds",
        "body": "The archive contains 90 runs: 30 environment/variant configurations, three training seeds each and 20 greedy evaluation episodes per run. The summary reports the mean and sample standard deviation across the three seed means, not confidence intervals."
      },
      {
        "title": "Correct conclusions when the saved results disagree",
        "body": "The course report described TreasureGrid as solved. On checking the archived evaluations, I found zero successes on v0. On v1 the best dueling configuration reached the goal in 7 of 60 evaluation episodes across three seeds. The repository includes both the course report and the correction."
      }
    ],
    "outcome": "All 90 archived files pass provenance, evaluation-count and stored-mean checks. Five tests exercise the actual core implementation. Control performance varies with the configuration; Pong stays near −21 return, and TreasureGrid remains weak under the recorded budgets.",
    "limits": "The full training study was not rerun for this presentation release, and model checkpoints are not distributed. Three seeds provide limited evidence about variability. No claim of state-of-the-art performance or a solved Pong policy is made.",
    "facts": [
      {
        "label": "Archived runs",
        "value": "90"
      },
      {
        "label": "Configurations",
        "value": "30"
      },
      {
        "label": "Training seeds",
        "value": "3 per configuration"
      },
      {
        "label": "Evaluation",
        "value": "20 greedy episodes per run"
      }
    ]
  },
  {
    "slug": "majara-frontend",
    "category": "Frontend platform engineering",
    "title": "Majara frontend platform",
    "summary": "The React and TypeScript frontend for ACS’s community platform: discovery, profiles, squads, guilds, quests and bounties. I owned the frontend architecture, design decisions and implementation.",
    "role": "Entire frontend: architecture, decisions and implementation",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "TypeBox",
      "XState",
      "Vanilla Extract",
      "pnpm"
    ],
    "status": "Private ACS project · 2026",
    "evidenceImages": [
      {
        "path": "media/evidence/majara_discover.webp",
        "alt": "Majara Discover dashboard displaying quest cards and season luminaries using synthetic records",
        "caption": "Discover world, quest feed, and XP progression bar · synthetic preview run",
        "width": 1265,
        "height": 712
      },
      {
        "path": "media/evidence/majara_profile.webp",
        "alt": "Majara Base profile view with telemetry credentials and guild memberships",
        "caption": "Base profile dossier and guild affiliation view · synthetic preview run",
        "width": 1265,
        "height": 712
      }
    ],
    "lead": "I designed and implemented the Majara frontend for Advanced Computing Society. The application combines community discovery, member profiles and collaborative challenges, with a shared shell, explicit domain contracts and a separate Go backend maintained by the team.",
    "problem": "A growing community application needs consistent navigation and state handling across several domains. Adding a feature should not duplicate routing state, couple UI components to transport details or make optional plugins a requirement for the core application.",
    "decisions": [
      {
        "title": "Give each route one owner",
        "body": "A canonical RouteMatch and world registry determine route ownership and navigation. A separate composition map resolves routes to lazy-loaded React pages. The current source assigns discovery and maps to Discover, profiles and teams to Base, and quests and bounties to Playground; Academy and Horizon have no implemented landing route."
      },
      {
        "title": "Separate contracts, transport and presentation",
        "body": "TypeBox schemas define and validate API payloads. Domain-specific transports handle requests, application layers coordinate state and map responses, and presentational components render view models. Boundary tests inspect actual imports to protect these dependencies."
      },
      {
        "title": "Model session behaviour explicitly",
        "body": "XState represents session and application transitions. The client integrates Ory Kratos browser flows through the configured proxy, including CSRF fields and validation feedback. Regression tests call the actual auth service with failed network responses to check that an unavailable service does not create a synthetic authenticated identity."
      },
      {
        "title": "Keep the core usable without optional plugins",
        "body": "Platform packages define themes, layout and extension contracts independently of domain features. Plugin lifecycle and package boundaries are explicit. This is a web SPA architecture; a mobile container strategy is not evidence of a released native application."
      }
    ],
    "outcome": "The local walkthrough exercises Discover and Followings, client-side quest search and details, and the profile logbook tabs through the implemented frontend. It uses contract-validated synthetic responses. Type checking and all 283 existing tests passed. My contribution covers frontend architecture and implementation; the Go backend belongs to the team.",
    "limits": "This is a web SPA, not a released native application. The walkthrough is read-only and uses synthetic identities and records; it does not verify the Go backend or production authentication. Quest instructions and illustrations include placeholders, and some guild and quest actions remain unfinished. Academy and Horizon have no implemented landing routes. Performance, comprehensive accessibility and cross-device behaviour require further validation.",
    "facts": [
      {
        "label": "My scope",
        "value": "Frontend architecture → implementation"
      },
      {
        "label": "Organisation",
        "value": "Advanced Computing Society"
      },
      {
        "label": "Core product domains",
        "value": "Discover · Base · Playground"
      },
      {
        "label": "Delivery",
        "value": "React / TypeScript web SPA"
      }
    ]
  },
  {
    "slug": "tourvisto-ai-travel",
    "category": "Full-stack web development",
    "title": "Tourvisto AI travel planner",
    "summary": "A full-stack travel agency & AI itinerary planner in React 19, Django REST, Syncfusion charts, and server-side Gemini generation behind JWT authentication.",
    "role": "Full-stack developer — Django REST backend, Gemini API proxy, React dashboard",
    "stack": [
      "React 19",
      "Django REST Framework",
      "SimpleJWT",
      "Gemini API",
      "Ant Design",
      "Syncfusion"
    ],
    "status": "Public code · Live frontend · 2025–2026",
    "repo": "https://github.com/youcef-ach/touristic-agency-dashboard",
    "liveUrl": {
      "url": "https://touristic-agency-dashboard.vercel.app",
      "label": "Open frontend sign-in"
    },
    "evidenceImages": [
      {
        "path": "media/evidence/tourvisto_overview.webp",
        "alt": "Tourvisto travel agency platform hero and admin analytics dashboard preview",
        "caption": "Tourvisto travel agency frontend & analytics dashboard overview",
        "width": 1440,
        "height": 416
      }
    ],
    "lead": "I implemented Tourvisto from a supplied interface design, then reviewed the tutorial to compare approaches. My implementation connects a React dashboard to a Django REST backend for trip records and authenticated itinerary generation.",
    "problem": "Exposing LLM provider keys on a client SPA leaks credentials, and raw LLM responses often break nested day-by-day database writes if returned unvalidated.",
    "decisions": [
      {
        "title": "Isolate AI keys and validation inside Django REST",
        "body": "The React frontend sends user preferences to POST /trips/generate/ under JWT auth. The Django backend holds GEMINI_API_KEY and UNSPLASH_ACCESS_KEY server-side, bounds duration (1–21 days), validates JSON structure, and saves trip/day/activity records atomically."
      },
      {
        "title": "Pair consumer booking views with admin telemetry charts",
        "body": "The client implements both a public trip explorer and an admin dashboard built with Syncfusion grids/charts and Ant Design controls."
      }
    ],
    "outcome": "Full-stack React 19 + Django REST platform supporting account registration, JWT authentication, saved trip browsing, and server-validated itinerary creation.",
    "limits": "The hosted link opens the frontend sign-in page. Running itinerary generation requires a configured backend and Gemini access.",
    "facts": [
      { "label": "Frontend", "value": "React 19 + Vite + Syncfusion/AntD" },
      { "label": "Backend", "value": "Django REST + SimpleJWT" },
      { "label": "AI boundary", "value": "Server-side Gemini + atomic saves" }
    ]
  },
  {
    "slug": "apple-iphone-3d-showcase",
    "category": "Interactive 3D web graphics",
    "title": "iPhone 15 Pro 3D web experience",
    "summary": "An interactive WebGL showcase built with React 18, Three.js, React Three Fiber, Drei Views, and GSAP ScrollTrigger featuring PBR titanium lighting and dual device form factors.",
    "role": "Frontend 3D & motion developer",
    "stack": [
      "React 18",
      "Three.js r168",
      "React Three Fiber",
      "Drei",
      "GSAP ScrollTrigger",
      "Tailwind CSS"
    ],
    "status": "Public code · Interface study · 2024–2025",
    "repo": "https://github.com/youcef-ach/apple",
    "evidenceImages": [
      {
        "path": "media/evidence/apple_hero.webp",
        "alt": "Local build screenshot of the iPhone 15 Pro landing showcase showing navigation header and Titanium hero stage",
        "caption": "Hero stage captured from local build · responsive React 18 + GSAP landing view",
        "width": 1280,
        "height": 800
      },
      {
        "path": "media/evidence/apple_3d_configurator.webp",
        "alt": "Local WebGL screenshot of the interactive Take a closer look 3D configurator rendering the iPhone 15 Pro in Natural Titanium",
        "caption": "Interactive Three.js / React Three Fiber 3D configurator view · Natural Titanium finish",
        "width": 1280,
        "height": 853
      }
    ],
    "lead": "I implemented this interface from a supplied iPhone design, then reviewed the tutorial to compare approaches. I used React Three Fiber and Drei to manage the two device views, with GSAP controlling scroll and size transitions.",
    "problem": "Rendering multiple interactive 3D viewport states synced cleanly with DOM scroll timelines without tearing down WebGL shader contexts or blocking UI interactions.",
    "decisions": [
      {
        "title": "Decouple dual Drei Views under a shared R3F Canvas",
        "body": "Instead of spinning up separate WebGL contexts per size variant (6.1-inch and 6.7-inch), shared Canvas portaling renders both models smoothly while keeping React controls responsive."
      },
      {
        "title": "Harden keyboard accessibility and telemetry gating",
        "body": "Refactored finish swatches and size selectors to semantic accessible buttons with visible keyboard focus states, and gated optional Sentry tracing behind explicit configuration flags."
      }
    ],
    "outcome": "Interactive 3D product scene supporting multi-finish material switching, size transitions, video carousel state, and responsive Tailwind styling.",
    "limits": "This unofficial study uses third-party design and showcase assets. The source includes controls for changing size and finish and checks for configuration values. Frame rate was not measured.",
    "facts": [
      { "label": "3D stack", "value": "Three.js r168 + React Three Fiber" },
      { "label": "Animation", "value": "GSAP ScrollTrigger timelines" },
      { "label": "Follow-up", "value": "ARIA controls & opt-in telemetry" }
    ]
  }
] as const satisfies readonly Project[];

export const projects: readonly Project[] = projectsRaw;
export type ProjectSlug = (typeof projectsRaw)[number]['slug'];

export const communityRaw = [
  {
    image: "media/evidence/welcome_day_speaking.webp",
    width: 1080,
    height: 1080,
    group: "Student leadership",
    eyebrow: "INGENIUMS · 2024–2025",
    title: "Vice President of INGENIUMS",
    body: "Co-led the executive board and club operations alongside the President across campus and national events—introducing incoming students on Welcome Day, directing event logistics, inviting and hosting guests, and coordinating ten technical and cultural events during our term.",
    alt: "Youcef addressing incoming students on Welcome Day",
    featured: true,
  },
  {
    image: "media/evidence/ingehack_youth_center.webp",
    width: 1440,
    height: 1152,
    group: "Student leadership",
    eyebrow: "IngeHack 4 · Algiers · February 2025",
    source: "https://www.esi-sba.dz/fr/index.php/evenements-calendar/ingehack-4-0/",
    title: "Scaling IngeHack nationwide in Algiers",
    body: "With the club President, I initiated our lasting Algiers partnership with Maison de Jeunes Abderrahmane Laâla and co-hosted national events alongside the Ministry of Youth and the DJS of Algiers (starting with IngeHack 4)—a collaboration that continues today, with the club regularly organizing events in Algiers.",
    alt: "Youcef at the IngeHack venue in Algiers",
    featured: true,
  },
  {
    image: "media/evidence/alphabit_workshop.webp",
    width: 1440,
    height: 960,
    group: "Teaching and demonstrations",
    eyebrow: "AlphaBit & INGENIUMS · 2023–2026",
    title: "Technical workshops and AI mentoring",
    body: "Across campus technical clubs (AlphaBit and INGENIUMS), I regularly teach developer workshops and student onboarding sessions—most recently delivering an introductory ML theory workshop for AlphaBit (Nov 2026) covering regression, decision trees, forward passes, backpropagation, and a brief overview of convolutional and recurrent networks.",
    alt: "Youcef explaining introductory AI concepts at the board during the AlphaBit workshop",
    featured: true,
  },
  {
    image: "media/evidence/ingeneer_first_demo.webp",
    width: 1080,
    height: 608,
    group: "Teaching and demonstrations",
    eyebrow: "INGENIUMS Learning Community · 2023–2024",
    title: "Bootcamps and student project demonstrations",
    body: "As a Learning Community member, I helped organize bootcamps and invite mentors. I presented student projects to visitors at Ingeneer 1.0 and ESI Showcase.",
    alt: "Youcef explaining a project to visitors at Ingeneer 1.0",
    featured: true,
  },
  {
    image: "media/evidence/lc_hack_team.webp",
    width: 1080,
    height: 1080,
    group: "Student leadership",
    eyebrow: "INGENIUMS · Campus hackathon",
    title: "LCHack",
    body: "I helped organize this internal hackathon for engineering students at ESI-SBA.",
    alt: "The club team at LCHack",
    featured: false,
  },
  {
    image: "media/evidence/ingecode_sponsor_ceo.webp",
    width: 1440,
    height: 1440,
    group: "Student leadership",
    eyebrow: "INGENIUMS · Programming competition",
    title: "IngeCode & DC Security sponsorship",
    body: "I introduced the contest to the event sponsor, DC Security, and presented the second-place prize to the winning team in that category.",
    alt: "Discussion at IngeCode with a representative of DC Security",
    featured: true,
  },
  {
    image: "media/evidence/ingeneer_second_board.webp",
    width: 1440,
    height: 1152,
    group: "Student leadership",
    eyebrow: "INGENIUMS and Transformatek",
    title: "Ingeneer 2.0",
    body: "Our executive board co-organized the flagship engineering exhibition with Transformatek. I presented an award to Team Double 7 at the closing ceremony.",
    alt: "Members of the organizing team at Ingeneer 2.0",
    featured: true,
  },
  {
    image: "media/evidence/amazigh_day_director.webp",
    width: 1439,
    height: 1151,
    group: "Culture and civic work",
    eyebrow: "INGENIUMS · January 2025",
    source: "https://www.esi-sba.dz/fr/index.php/evenements-calendar/amazigh-day-6-0/",
    title: "Amazigh Day",
    body: "I invited students from different Amazigh regions to present their cultures and guided school staff through their exhibits.",
    alt: "A visit to the student exhibits on Amazigh Day",
    featured: false,
  },
  {
    image: "media/evidence/art_manchour_exhibition.webp",
    width: 1080,
    height: 1080,
    group: "Culture and civic work",
    eyebrow: "INGENIUMS · Arts exhibition",
    title: "Art Manchour",
    body: "I contacted artists, invited them to exhibit and accompanied visitors through the exhibition.",
    alt: "An artist presenting work at Art Manchour",
    featured: false,
  },
  {
    image: "media/evidence/abderrahmane_laala_platform.webp",
    width: 1440,
    height: 1080,
    group: "Culture and civic work",
    eyebrow: "Maison de Jeunes Abderrahmane Laâla · Algiers",
    title: "Algiers youth centre collaboration",
    body: "Initiated our ongoing partnership with Maison de Jeunes Abderrahmane Laâla, DJS Algiers, and the Ministry of Youth to run regular club activities in the capital—joining working sessions on a youth collaboration platform and national technical initiatives around Afrobot, Jisr Noumouw and Sahra Tech.",
    alt: "Working session with the youth centre team in Algiers",
    featured: true,
  },
] as const satisfies readonly CommunityStory[];

export const community: readonly CommunityStory[] = communityRaw;
export type CommunityImage = (typeof communityRaw)[number]['image'];

export const awardsRaw = [
  { title: 'NCS Hack 3.0', year: '2026', result: '3rd place', detail: 'Team Spooka placed third of 25 teams. I implemented the hub’s multi-agent orchestration.', image: 'media/evidence/ncs_hack_spooka_poster.webp', width: 3277, height: 4096, projectSlug: 'operations-intelligence-hub' },
  { title: 'ForsaTIC Datathon', year: '2025', result: '2nd place', detail: 'Built a 9-class customer-feedback classifier using DziriBERT on ~2,000 raw social-media sentences (Algérie Télécom, Sidi Abdellah).', image: 'media/evidence/forsatik_team.webp', width: 900, height: 1200 },
  { title: 'DevFest Hackathon', year: '2023', result: '2nd place', detail: 'Team Infinity · GDG Sidi Bel Abbès', image: 'media/evidence/dev_fest_team.webp', width: 720, height: 721 },
] as const satisfies readonly Award[];

export const awards: readonly Award[] = awardsRaw;
export type AwardImage = (typeof awardsRaw)[number]['image'];
