import { fieldAssets } from '../src/field-evidence';
import { copyFile, lstat, mkdir, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { renderToStaticMarkup } from 'react-dom/server';
import { awards, community, projects } from '../src/data';
import { awardsFr, communityFr, projectsFr } from '../src/data.fr';
import { ui } from '../src/i18n';
import { identity, profiles, type Lang } from '../src/profiles';
import { identityFr, profilesFr } from '../src/profiles.fr';
import { Site } from '../src/site';
import type { Page } from '../src/site';

const dist = resolve('dist');
const base = process.env.SITE_BASE ?? '/';
if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base)) throw new Error('SITE_BASE must start and end with a slash');
const origin = (process.env.SITE_ORIGIN ?? 'https://youcef-achouri.vercel.app').replace(/\/$/, '');
if (origin && new URL(origin).origin !== origin) throw new Error('SITE_ORIGIN must be an origin without a path');
const privateReview = process.env.SITE_PUBLIC === 'false';

if (profiles.length !== profilesFr.length ||
    projects.length !== projectsFr.length ||
    community.length !== communityFr.length ||
    awards.length !== awardsFr.length ||
    projects.some((p, i) => p.slug !== projectsFr[i].slug)) {
  throw new Error('French dataset parity mismatch');
}

async function writeOutput(path: string, content: string) {
  const destination = join(dist, path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, content);
}

async function copyOutput(source: string, path: string) {
  const destination = join(dist, path);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}

async function copyDemoOutput(path: string) {
  if (!/^demos\/[a-z0-9-]+\/$/.test(path)) throw new Error(`Invalid demo path ${path}`);
  const source = resolve('public', path);
  const manifest = JSON.parse(await readFile(join(source, 'demo-files.json'), 'utf8')) as { files?: unknown } | null;
  const files = manifest?.files;
  const asset = /^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.(?:css|env|glb|jpe?g|js|json|ktx2|png|svg|wasm|webp|woff2)$/;
  if (!Array.isArray(files) || !files.includes('index.html') ||
      !files.every(file => typeof file === 'string' && (file === 'index.html' || asset.test(file))) ||
      new Set(files.map(file => file.toLowerCase())).size !== files.length || files.includes('demo-files.json')) {
    throw new Error(`Invalid file list in ${path}demo-files.json`);
  }

  await Promise.all(files.map(async file => {
    const location = join(source, file);
    if (!(await lstat(location)).isFile() || await realpath(location) !== location) {
      throw new Error(`Expected a regular demo file at ${path}${file}`);
    }
  }));

  const destination = resolve(dist, path);
  await mkdir(dirname(destination), { recursive: true });
  const destinationParent = await realpath(dirname(destination));
  const existingDestination = await realpath(destination).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return destination;
  });
  if (destinationParent !== join(dist, 'demos') || existingDestination !== destination) {
    throw new Error(`Refusing to replace a nonlocal demo directory at ${destination}`);
  }
  await rm(destination, { recursive: true, force: true });
  await Promise.all(files.map(file => copyOutput(join(source, file), `${path}${file}`)));
}

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]!));

type Route = {
  lang: Lang;
  enPath: string;
  path: string;
  page: Page;
  title: string;
  description: string;
};

function createRoutes(lang: Lang): Route[] {
  const prefix = lang === 'fr' ? 'fr/' : '';
  const langProfiles = lang === 'fr' ? profilesFr : profiles;
  const langProjects = lang === 'fr' ? projectsFr : projects;
  const meta = ui[lang].buildMeta;

  const baseRoutes: Omit<Route, 'lang' | 'path'>[] = [
    ...langProfiles.map(profile => ({
      enPath: profile.slug ? `focus/${profile.slug}/` : '',
      page: { kind: 'home', profile } as const,
      title: profile.title,
      description: profile.description,
    })),
    ...langProjects.map(project => ({
      enPath: `work/${project.slug}/`,
      page: { kind: 'case', project } as const,
      title: project.title,
      description: project.summary,
    })),
    { enPath: 'archive/', page: { kind: 'archive' }, title: meta.archiveTitle, description: meta.archiveDescription },
    { enPath: 'resume/', page: { kind: 'resume' }, title: meta.resumeTitle, description: meta.resumeDescription },
    { enPath: '404.html', page: { kind: 'missing' }, title: meta.missingTitle, description: meta.missingDescription },
  ];

  return baseRoutes.map(r => ({
    ...r,
    lang,
    path: `${prefix}${r.enPath}`,
  }));
}

const routes: Route[] = [
  ...createRoutes('en'),
  ...createRoutes('fr'),
];

async function build() {
  const projectRoot = await realpath('.');
  const existingDist = await realpath(dist).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (existingDist) {
    if (existingDist !== join(projectRoot, 'dist') || !(await lstat(dist)).isDirectory()) {
      throw new Error(`Unexpected output directory at ${dist}`);
    }
    // Each build starts with only its declared assets, including when old evidence is retired.
    for (const name of await readdir(dist)) {
      await rm(join(existingDist, name), { recursive: true, force: true });
    }
  }
  const css = await readFile('src/styles.css', 'utf8');
  const cssName = `assets/site-${createHash('sha256').update(css).digest('hex').slice(0, 10)}.css`;
  await writeOutput(cssName, css);
  const publicAssets = new Set([
    'mark.svg', 'media/virtual-staging/real-viewer-hero.webp', 'media/dqn-results.png',
    'media/evidence/welcome_day_stage.webp',
    'media/evidence/panoriha_courtyard.webp',
    'media/evidence/lms_home.webp',
    ...fieldAssets,
    ...community.map(story => story.image),
    ...awards.map(award => award.image),
    ...projects.flatMap(project => project.evidenceImages?.map(evidence => evidence.path) ?? []),
    ...projects.flatMap(project => project.exhibitionMedia ? [project.exhibitionMedia.path, project.exhibitionMedia.poster] : []),
    'media/azurid-sitp-highlights.mp4',
    'media/azurid-sitp-highlights.webp',
    'resumes/Youcef_Achouri_CV_English.pdf',
    'resumes/Youcef_Achouri_CV_Francais.pdf',
  ]);
  await Promise.all([
    copyOutput('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', 'fonts/manrope.woff2'),
    copyOutput('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2', 'fonts/newsreader-italic.woff2'),
    copyOutput('node_modules/@fontsource-variable/manrope/LICENSE', 'fonts/LICENSE-Manrope.txt'),
    copyOutput('node_modules/@fontsource-variable/newsreader/LICENSE', 'fonts/LICENSE-Newsreader.txt'),
    ...Array.from(publicAssets, path => copyOutput(`public/${path}`, path)),
  ]);
  for (const project of projects) {
    if (project.demo) await copyDemoOutput(project.demo.path);
  }

  await Promise.all(routes.map(async route => {
    const routeIdentity = route.lang === 'fr' ? identityFr : identity;
    const title = escapeHtml(`${routeIdentity.name} · ${route.title}`);
    const description = escapeHtml(route.description);
    const hasCanonical = Boolean(origin && route.page.kind !== 'missing');
    const canonical = hasCanonical ? `${origin}${base}${route.path}` : '';
    const enUrl = hasCanonical ? `${origin}${base}${route.enPath}` : '';
    const frUrl = hasCanonical ? `${origin}${base}fr/${route.enPath}` : '';
    const indexable = !privateReview && route.page.kind !== 'missing';
    const html = renderToStaticMarkup(<Site page={route.page} base={base} lang={route.lang} />);
    const headLinks = hasCanonical
      ? [
          `<link rel="canonical" href="${escapeHtml(canonical)}">`,
          `<meta property="og:url" content="${escapeHtml(canonical)}">`,
          `<link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}">`,
          `<link rel="alternate" hreflang="fr" href="${escapeHtml(frUrl)}">`,
          `<link rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}">`,
        ].join('\n  ')
      : '';

    const document = `<!doctype html>
<html lang="${route.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f6f5ee">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${indexable ? 'index,follow' : 'noindex,nofollow'}">
  <meta property="og:locale" content="${route.lang === 'fr' ? 'fr_FR' : 'en_US'}">
  <meta property="og:locale:alternate" content="${route.lang === 'fr' ? 'en_US' : 'fr_FR'}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${escapeHtml(`${origin}${base}media/evidence/welcome_day_stage.webp`)}">
  ${headLinks}
  <link rel="icon" href="${base}mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}${cssName}">
</head>
<body>${html}</body>
</html>\n`;
    await writeOutput(route.path.endsWith('.html') ? route.path : `${route.path}index.html`, document);
  }));

  await writeOutput('robots.txt', `User-agent: *\n${privateReview ? 'Disallow: /' : 'Allow: /'}\n${!privateReview && origin ? `Sitemap: ${origin}${base}sitemap.xml\n` : ''}`);
  if (!privateReview && origin) {
    const urls = routes.filter(r => r.page.kind !== 'missing').map(r => `  <url><loc>${escapeHtml(`${origin}${base}${r.path}`)}</loc></url>`).join('\n');
    await writeOutput('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  }
  await writeOutput('.nojekyll', '');
  console.log(`Built ${routes.length} routes (${privateReview ? 'private' : 'public'} mode).`);
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
