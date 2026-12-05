import type { ReactNode } from 'react';
import { awards, community, projects } from './data';
import type { Project } from './data';
import { awardsFr, communityFr, projectsFr } from './data.fr';
import { AzuridCaseStudyContent } from './field-evidence';
import { Figure } from './figures';
import { ui, type SiteUI } from './i18n';
import { appliedAiWork, archiveGroups, identity, profiles, spatialWork } from './profiles';
import type { ArchiveGroupId, Lang, Profile } from './profiles';
import { appliedAiWorkFr, archiveGroupsFr, identityFr, profilesFr, spatialWorkFr } from './profiles.fr';
import { RealModelEvidence } from './real-model-evidence';

const totalArchiveEntries = archiveGroups.reduce((sum, group) => sum + group.items.length, 0);
const profilePath = (profile: Profile) => profile.slug ? `focus/${profile.slug}/` : '';

function getLocalizedData(lang: Lang) {
  if (lang === 'fr') {
    return {
      identity: identityFr,
      profiles: profilesFr,
      general: profilesFr[0],
      projects: projectsFr,
      community: communityFr,
      awards: awardsFr,
      archiveGroups: archiveGroupsFr,
      spatialWork: spatialWorkFr,
      appliedAiWork: appliedAiWorkFr,
    };
  }
  return {
    identity,
    profiles,
    general: profiles[0],
    projects,
    community,
    awards,
    archiveGroups,
    spatialWork,
    appliedAiWork,
  };
}

export type Page = { kind: 'home'; profile: Profile } | { kind: 'case'; project: Project } | { kind: 'archive' } | { kind: 'resume' } | { kind: 'missing' };

function pageSubpath(page: Page): string {
  switch (page.kind) {
    case 'home': return profilePath(page.profile);
    case 'case': return `work/${page.project.slug}/`;
    case 'archive': return 'archive/';
    case 'resume': return 'resume/';
    case 'missing': return '404.html';
  }
}

function Arrow({ direction = 'right' }: { direction?: 'right' | 'up' | 'down' | 'left' }) {
  const paths = {
    right: 'M3 8h10m-4-4 4 4-4 4', up: 'M4 12 12 4M5 4h7v7',
    down: 'M8 3v10m-4-4 4 4 4-4', left: 'M13 8H3m4 4L3 8l4-4',
  };
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[direction]} /></svg>;
}

function Download({ href, children }: { href: string; children: ReactNode }) {
  return <a className="button button-solid" href={href} download>{children}<Arrow direction="down" /></a>;
}

function Header({ base, langBase, lang, profile, altHref, t }: {
  base: string;
  langBase: string;
  lang: Lang;
  profile: Profile;
  altHref: string;
  t: SiteUI;
}) {
  const home = `${langBase}${profilePath(profile)}`;
  const altLang: Lang = lang === 'en' ? 'fr' : 'en';
  return <header className="site-header">
    <div className="container topbar">
      <a className="brand" href={langBase} aria-label={t.brandAriaLabel}><img className="monogram" src={`${base}mark.svg`} alt="" width="38" height="38" /><span className="brand-name">Youcef Achouri</span></a>
      <nav aria-label={t.navAriaLabel} className="nav">
        <a href={`${home}#work`}>{t.nav.work}</a>
        <a href={`${langBase}archive/`}>{t.nav.archive}</a>
        <a href={`${home}#community`}>{t.nav.community}</a>
        <a href={`${home}#about`}>{t.nav.about}</a>
        <a className="nav-cv" href={`${langBase}resume/`}>{t.nav.cv} <Arrow direction="up" /></a>
        <a className="nav-lang" href={altHref} hrefLang={altLang} lang={altLang} aria-label={t.nav.langSwitchAria}>{t.nav.langSwitchLabel}</a>
      </nav>
    </div>
  </header>;
}

function Footer({ langBase, t, email, github, linkedin, name }: {
  langBase: string;
  t: SiteUI;
  email: string;
  github: string;
  linkedin: string;
  name: string;
}) {
  return <footer className="footer" id="contact">
    <div className="container">
      <div className="footer-content">
        <div><p className="eyebrow">{t.footer.eyebrow}</p><h2>{t.footer.heading}</h2><p>{t.footer.pitch}</p></div>
        <div className="footer-links"><a className="email-link" href={`mailto:${email}`}>{email} <Arrow direction="up" /></a><div className="social-links"><a href={github}>GitHub <Arrow direction="up" /></a><a href={linkedin}>LinkedIn <Arrow direction="up" /></a><a href={`${langBase}resume/`}>{t.footer.cvLabel} <Arrow direction="right" /></a></div></div>
      </div>
      <div className="footer-end"><span>{name} · {t.footer.location}</span><a href="#top">{t.footer.backToTop}</a></div>
    </div>
  </footer>;
}

function ProfileNav({ langBase, active, allProfiles, t }: {
  langBase: string;
  active: Profile;
  allProfiles: readonly Profile[];
  t: SiteUI;
}) {
  return <nav className="profile-nav" aria-label={t.profileNav.ariaLabel}>
    <span className="profile-label">{t.profileNav.label}</span>
    <ul>{allProfiles.map(profile => <li key={profile.slug || 'overview'}><a href={`${langBase}${profilePath(profile)}`} aria-current={profile === active ? 'page' : undefined}>{profile.label}</a></li>)}</ul>
  </nav>;
}

function Hero({ base, lang, profile, general, t }: {
  base: string;
  lang: Lang;
  profile: Profile;
  general: Profile;
  t: SiteUI;
}) {
  const cvHref = lang === 'fr' ? `${base}resumes/Youcef_Achouri_CV_Francais.pdf` : `${base}resumes/${profile.pdf}`;
  return <section className="hero container" aria-labelledby="intro-title">
    <div className="hero-content">
      <p className="eyebrow hero-eyebrow"><span></span> {profile.slug ? profile.title : t.hero.generalEyebrow}</p>
      <h1 id="intro-title">Achouri<br /><em>Youcef Islem.</em></h1>
      <p className="hero-intro">{profile.statement}</p>
      <div className="actions"><Download href={cvHref}>{t.hero.downloadCv}</Download>{profile === general ? <a className="button button-outline" href={`${base}demos/virtual-staging/`}>{t.hero.tryDemo} <Arrow /></a> : <a className="button button-outline" href="#work">{t.hero.viewWork} <Arrow /></a>}</div>
      <p className="availability"><span aria-hidden="true" /> {t.hero.availability}</p>
    </div>
    <figure className="hero-portrait">
      <div className="portrait-image"><img src={`${base}media/evidence/welcome_day_stage.webp`} alt={t.hero.portraitAlt} width="790" height="875" fetchPriority="high" decoding="async" /></div>
    </figure>
  </section>;
}

function SectionHeading({ label, title, children, id }: { label: string; title: string; children?: ReactNode; id: string }) {
  return <div className="section-head"><div><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></div>{children && <p className="section-note">{children}</p>}</div>;
}

function ProjectRow({ project, base, langBase, lang, t }: {
  project: Project;
  base: string;
  langBase: string;
  lang: Lang;
  t: SiteUI;
}) {
  const url = `${langBase}work/${project.slug}/`;
  return <article className="project-row">
    <div className="project-copy">
      <p className="eyebrow project-kicker">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <p className="project-stack">{project.stack.join(' · ')}</p>
      <a href={url} className="text-link" aria-label={t.work.readCaseStudyAria(project.title)}>{t.work.readCaseStudy} <Arrow /></a>
    </div>
    <Figure project={project} base={base} lang={lang} />
  </article>;
}

function Work({ base, langBase, lang, profile, data, t }: {
  base: string;
  langBase: string;
  lang: Lang;
  profile: Profile;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  const selected = profile.projects.map(slug => data.projects.find(project => project.slug === slug)!);
  const supporting = (profile.slug === 'software-spatial' ? data.spatialWork : profile.slug === 'applied-ai' ? data.appliedAiWork : []).filter(item => !profile.projects.some(slug => slug === item.projectSlug));
  return <section id="work" className="container section work" aria-labelledby="work-title">
    <SectionHeading id="work-title" label={t.work.label} title={t.work.title}>{profile.slug ? profile.description : t.work.generalNote}</SectionHeading>
    {selected.map(project => <ProjectRow project={project} base={base} langBase={langBase} lang={lang} t={t} key={project.slug} />)}
    {supporting.length > 0 && <div className="additional-work"><h3>{t.work.moreWork}</h3><ul>{supporting.map(project => {
      const href = project.projectSlug ? `${langBase}work/${project.projectSlug}/` : project.href;
      return <li key={project.title}><span className="eyebrow">{project.category}</span><h4>{href ? <a href={href}>{project.title} <Arrow direction={project.href ? 'up' : 'right'} /></a> : project.title}</h4><p>{project.description}</p></li>;
    })}</ul></div>}
    <div className="archive-band" id="archive">
      <div className="archive-band-head">
        <div>
          <p className="eyebrow">{t.work.archiveEyebrow(totalArchiveEntries)}</p>
          <h3>{t.work.archiveTitle}</h3>
        </div>
        <a className="button button-outline" href={`${langBase}archive/`}>{t.work.browseArchive} <Arrow /></a>
      </div>
      <div className="archive-pillars">{data.archiveGroups.map(group => <article key={group.id} className="archive-pillar">
        <p className="eyebrow">{group.eyebrow}</p>
        <h4>{group.title}</h4>
        <p>{group.summary}</p>
        <a className="text-link" href={`${langBase}archive/#${group.id}`}>{t.work.viewProjects(group.items.length)} <Arrow /></a>
      </article>)}</div>
    </div>
  </section>;
}

function Community({ base, langBase, data, t }: {
  base: string;
  langBase: string;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  const featuredStories = data.community.filter(story => story.featured);
  const extraStories = data.community.filter(story => !story.featured);
  return <section id="community" className="section community" aria-labelledby="community-title">
    <div className="container">
      <SectionHeading id="community-title" label={t.community.label} title={t.community.title}>{t.community.note}</SectionHeading>
      <div className="community-grid">{featuredStories.map((story, i) => <article key={story.image} className={`community-story community-story-${i + 1}`}>
        <figure><img src={`${base}${story.image}`} width={story.width} height={story.height} loading="lazy" decoding="async" alt={story.alt} /></figure>
        <div><p className="eyebrow">{story.eyebrow}</p><h3>{story.title}</h3><p>{story.body}</p></div>
      </article>)}</div>
      <div className="awards"><h3>{t.community.awardsTitle}</h3><div className="award-grid">{data.awards.map(award => <article key={award.image} className="award">
        <div className="award-meta"><span>{award.result}</span><time>{award.year}</time></div><h4>{award.projectSlug ? <a href={`${langBase}work/${award.projectSlug}/`}>{award.title}</a> : award.title}</h4><p>{award.detail}</p>
        <details className="photo-disclosure"><summary>{t.community.eventPhoto} <Arrow direction="down" /></summary><img src={`${base}${award.image}`} alt={t.community.awardPhotoAlt(award.title)} width={award.width} height={award.height} loading="lazy" decoding="async" /></details>
      </article>)}</div></div>
      <div className="community-actions">
        <details className="photo-disclosure community-more-disclosure">
          <summary>{t.community.showAllEvents(data.community.length, extraStories.length)} <Arrow direction="down" /></summary>
          <div className="community-extra-wrap">
            {extraStories.map(story => <article className="record-entry" key={story.image}>
              <div><h4>{story.title}</h4><p className="record-meta">{story.eyebrow}</p></div>
              <div><p>{story.body}</p>{story.source && <a className="text-link" href={story.source}>{t.community.schoolRecord} <Arrow direction="up" /></a>}<details className="photo-disclosure"><summary>{t.community.eventPhoto} <Arrow direction="down" /></summary><img src={`${base}${story.image}`} alt={story.alt} width={story.width} height={story.height} loading="lazy" /></details></div>
            </article>)}
            <article className="record-entry">
              <div><h4>{t.community.sitpTitle}</h4><p className="record-meta">{t.community.sitpMeta}</p></div>
              <div><p>{t.community.sitpDescBefore}<a href={`${langBase}work/azuridtwinup/`}>AzuridTwinUp</a>{t.community.sitpDescAfter}</p></div>
            </article>
            <article className="record-entry">
              <div><h4>{t.community.batiwestTitle}</h4><p className="record-meta">{t.community.batiwestMeta}</p></div>
              <div><p>{t.community.batiwestDesc}</p></div>
            </article>
          </div>
        </details>
        <a className="button button-outline" href={`${langBase}archive/#community-record`}>{t.community.viewFullRecord} <Arrow /></a>
      </div>
    </div>
  </section>;
}

function CommunityArchive({ base, langBase, data, t }: {
  base: string;
  langBase: string;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  const groups = Array.from(new Set(data.community.map(story => story.group)));
  return <section id="community-record" className="archive-group" aria-labelledby="record-title">
    <div className="section-head"><h2 id="record-title">{t.communityArchive.title}</h2></div>
    <p className="club-timeline">{t.communityArchive.timeline}</p>
    {groups.map(group => <div className="record-group" key={group}><h3>{group}</h3>
      {data.community.filter(story => story.group === group).map(story => <article className="record-entry" key={story.image}>
        <div><h4>{story.title}</h4><p className="record-meta">{story.eyebrow}</p></div>
        <div><p>{story.body}</p>{story.source && <a className="text-link" href={story.source}>{t.communityArchive.schoolRecord} <Arrow direction="up" /></a>}<details className="photo-disclosure"><summary>{t.communityArchive.eventPhoto} <Arrow direction="down" /></summary><img src={`${base}${story.image}`} alt={story.alt} width={story.width} height={story.height} loading="lazy" /></details></div>
      </article>)}</div>)}
    <div className="record-group"><h3>{t.communityArchive.hackathonsHeading}</h3>
      {[...data.awards].sort((a, b) => b.year.localeCompare(a.year)).map(award => <article className="record-entry" key={award.image}>
        <div><h4>{award.projectSlug ? <a href={`${langBase}work/${award.projectSlug}/`}>{award.title}</a> : award.title}</h4><p className="record-meta">{award.year} · {award.result}</p></div>
        <div><p>{award.detail}</p><details className="photo-disclosure"><summary>{t.communityArchive.eventEvidence} <Arrow direction="down" /></summary><img src={`${base}${award.image}`} alt={t.communityArchive.awardEvidenceAlt(award.title)} width={award.width} height={award.height} loading="lazy" /></details></div>
      </article>)}
    </div>
    <div className="record-group"><h3>{t.communityArchive.exhibitionsHeading}</h3>
      <article className="record-entry">
        <div><h4>{t.communityArchive.sitpTitle}</h4><p className="record-meta">{t.communityArchive.sitpMeta}</p></div>
        <div>
          <p>{t.communityArchive.sitpArchiveBefore}<a href={`${langBase}work/azuridtwinup/`}>AzuridTwinUp</a>{t.communityArchive.sitpArchiveAfter}</p>
          <details className="photo-disclosure"><summary>{t.communityArchive.standPhoto} <Arrow direction="down" /></summary><img src={`${base}media/evidence/azurid_sitp_stand.webp`} alt={t.communityArchive.standPhotoAlt} width={1200} height={989} loading="lazy" /></details>
        </div>
      </article>
      <article className="record-entry"><div><h4>{t.communityArchive.batiwestTitle}</h4><p className="record-meta">{t.communityArchive.batiwestMeta}</p></div><div><p>{t.communityArchive.batiwestDesc}</p></div></article>
    </div>
  </section>;
}

function About({ langBase, data, t }: {
  langBase: string;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  return <section id="about" className="container section about" aria-labelledby="about-title">
    <SectionHeading id="about-title" label={t.about.label} title={t.about.title} />
    <div className="about-grid"><div className="about-copy"><h3>{t.about.heading}</h3>
      <p>{t.about.p1(data.identity.specialty)}</p>
      <p>{t.about.p2}</p>
      <div className="about-links"><a className="text-link" href={`${langBase}resume/`}>{t.about.cvsLink} <Arrow /></a><a className="text-link" href={`${langBase}archive/`}>{t.about.archiveLink} <Arrow /></a></div></div>
      <dl className="about-facts"><div><dt>{t.about.educationLabel}</dt><dd>{data.identity.school}</dd><dd>{t.about.degreeLine}</dd><dd>{t.about.graduationLine}</dd></div><div><dt>{t.about.basedInLabel}</dt><dd>{t.about.basedInValue}</dd></div><div><dt>{t.about.availabilityLabel}</dt><dd>{t.about.availabilityValue}</dd></div><div><dt>{t.about.languagesLabel}</dt>{t.about.languagesValues.map(v => <dd key={v}>{v}</dd>)}</div><div><dt>{t.about.toolsLabel}</dt><dd>{t.about.toolsValue}</dd></div></dl>
    </div>
  </section>;
}

function Home({ base, langBase, lang, profile, data, t }: {
  base: string;
  langBase: string;
  lang: Lang;
  profile: Profile;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  return <><Hero base={base} lang={lang} profile={profile} general={data.general} t={t} /><div className="container"><ProfileNav langBase={langBase} active={profile} allProfiles={data.profiles} t={t} /></div><Work base={base} langBase={langBase} lang={lang} profile={profile} data={data} t={t} /><Community base={base} langBase={langBase} data={data} t={t} /><About langBase={langBase} data={data} t={t} /></>;
}

function EvidenceLinks({ project, t }: { project: Project; t: SiteUI }) {
  const isAzurid = project.slug === 'azuridtwinup';
  return <nav className="case-evidence-links actions" aria-label={t.caseStudy.evidenceAriaLabel}>
    {project.repo && <a className="button button-solid" href={project.repo}>{t.caseStudy.viewSource} <Arrow direction="up" /></a>}
    {project.liveUrl && <a className="button button-outline" href={project.liveUrl.url} target="_blank" rel="noreferrer">{project.liveUrl.label} <Arrow direction="up" /></a>}
    {isAzurid && <a className="button button-solid" href="#registration">{t.caseStudy.watchWalkthrough} <Arrow direction="down" /></a>}
    <a className="button button-outline" href={isAzurid ? '#performance' : '#outcome'}>{isAzurid ? t.caseStudy.seeBenchmarks : t.caseStudy.resultsAndEvidence} <Arrow direction="down" /></a>
    <a className="text-link" href={isAzurid ? '#research' : '#limits'}>{isAzurid ? t.caseStudy.limitsTrajectory : t.caseStudy.scopeAndLimits} <Arrow direction="down" /></a>
  </nav>;
}

function CaseStudy({ project, base, langBase, lang, data, t }: {
  project: Project;
  base: string;
  langBase: string;
  lang: Lang;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  const isAzurid = project.slug === 'azuridtwinup';
  const sharedFocus = data.profiles.filter(profile => (profile.projects as readonly string[]).includes(project.slug));
  const others = data.projects.filter(candidate => candidate !== project)
    .map(candidate => ({ project: candidate, relevance: sharedFocus.filter(profile => (profile.projects as readonly string[]).includes(candidate.slug)).length }))
    .sort((a, b) => b.relevance - a.relevance).slice(0, 3).map(candidate => candidate.project);
  const evidenceGallery = project.evidenceImages?.length ? (
    <div className={project.evidenceImages.length > 1 ? 'case-evidence-grid' : undefined}>
      {project.evidenceImages.map(evidence => <figure key={evidence.path} className={`case-evidence${evidence.width < evidence.height ? ' case-evidence-portrait' : ''}`}><img src={`${base}${evidence.path}`} alt={evidence.alt} width={evidence.width} height={evidence.height} loading="lazy" decoding="async" /><figcaption>{evidence.caption}</figcaption></figure>)}
    </div>
  ) : null;
  return <article className="container case-page">
    <a className="text-link back-link" href={`${langBase}#work`}><Arrow direction="left" /> {t.caseStudy.backToWork}</a>
    <div className={`case-head${project.title.length > 32 ? ' case-head-long' : ''}`}>
      <div>
        <p className="eyebrow project-kicker">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="case-lead">{project.lead}</p>
        <EvidenceLinks project={project} t={t} />
        {project.demo && <div className="case-demo"><a className="button button-solid" href={base + project.demo.path}>{t.caseStudy.openDemo} <Arrow /></a><p>{project.demo.note}</p></div>}
      </div>
      <dl className="case-facts">
        <div><dt>{t.caseStudy.roleLabel}</dt><dd>{project.role}</dd></div>
        <div><dt>{t.caseStudy.projectTypeLabel}</dt><dd>{project.status}</dd></div>
        <div><dt>{t.caseStudy.toolsLabel}</dt><dd>{project.stack.join(' · ')}</dd></div>
      </dl>
      {isAzurid && <Figure project={project} base={base} lang={lang} detail />}
    </div>
    {!isAzurid && <Figure project={project} base={base} lang={lang} detail />}
    <div className="case-body">
      <aside className="case-index">
        <p className="eyebrow">{t.caseStudy.inThisCaseStudy}</p>
        <nav aria-label={t.caseStudy.sectionsAriaLabel}>
          {isAzurid ? t.caseStudy.azuridSections.map(s => <a key={s.id} href={`#${s.id}`}>{s.label}</a>) : <>
            {project.context && <a href="#context">{t.caseStudy.standardNav.context}</a>}
            <a href="#problem">{t.caseStudy.standardNav.problem}</a>
            <a href="#decisions">{t.caseStudy.standardNav.decisions}</a>
            <a href="#outcome">{t.caseStudy.standardNav.outcome}</a>
            <a href="#limits">{t.caseStudy.standardNav.limits}</a>
          </>}
          {project.exhibitionMedia && <a href="#exhibition">{t.caseStudy.exhibitionNav}</a>}
        </nav>
        {project.repo && <a className="text-link" href={project.repo}>{t.caseStudy.sourceOnGithub} <Arrow direction="up" /></a>}
      </aside>
      <div className="case-prose">
      {isAzurid ? <AzuridCaseStudyContent base={base} email={data.identity.email} lang={lang} /> : <>
        {project.context && <section id="context"><p className="eyebrow">{t.caseStudy.contextEyebrow}</p><h2>{t.caseStudy.contextHeading}</h2><p>{project.context}</p></section>}
        <section id="problem"><p className="eyebrow">{t.caseStudy.problemEyebrow}</p><h2>{t.caseStudy.problemHeading}</h2><p>{project.problem}</p></section>
        <section id="decisions"><p className="eyebrow">{t.caseStudy.decisionsEyebrow}</p><h2>{t.caseStudy.decisionsHeading}</h2>{project.decisions.map(decision => <div key={decision.title} className="decision"><h3>{decision.title}</h3><p>{decision.body}</p></div>)}</section>
        <section id="outcome">
          <p className="eyebrow">{t.caseStudy.outcomeEyebrow}</p>
          <h2>{t.caseStudy.outcomeHeading}</h2>
          <p>{project.outcome}</p>
          {project.facts.length > 0 && <dl className="outcome-facts">{project.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
          {project.slug === 'webgpu-spatial-engine' && <RealModelEvidence base={base} lang={lang} />}
          {!project.exhibitionMedia && evidenceGallery}
        </section>
        <section id="limits"><p className="eyebrow">{t.caseStudy.limitsEyebrow}</p><h2>{t.caseStudy.limitsHeading}</h2><p>{project.limits}</p></section>
      </>}
      {project.exhibitionMedia && <section id="exhibition" className="walkthrough-exhibition"><h2>{t.caseStudy.exhibitionHeading}</h2>
        <h3>{project.exhibitionMedia.heading}</h3>
        <p>{project.exhibitionMedia.description}</p>
        <video className="case-walkthrough" controls muted playsInline preload="none" poster={`${base}${project.exhibitionMedia.poster}`} aria-label={project.exhibitionMedia.ariaLabel}>
          <source src={`${base}${project.exhibitionMedia.path}`} type="video/mp4" />
        </video>
        {evidenceGallery && <><h3>{t.caseStudy.exhibitionPhotosHeading}</h3>{evidenceGallery}</>}
      </section>}</div>
    </div>
    <div className="related"><h2>{t.caseStudy.moreCaseStudies}</h2><ul>{others.map(other => <li key={other.slug}><a href={`${langBase}work/${other.slug}/`}>{other.title}<Arrow /></a></li>)}</ul></div>
  </article>;
}

function Resume({ base, langBase, lang, t }: { base: string; langBase: string; lang: Lang; t: SiteUI }) {
  const enCard = <article key="en">
    <div>
      <p className="eyebrow">{t.resume.cards.en.eyebrow}</p>
      <h2>{t.resume.cards.en.title}</h2>
      <p>{t.resume.cards.en.description}</p>
    </div>
    <div className="actions">
      <Download href={`${base}resumes/Youcef_Achouri_CV_English.pdf`}>{t.resume.cards.en.button}</Download>
    </div>
  </article>;

  const frCard = <article key="fr" className={lang === 'fr' ? 'resume-card-highlight' : undefined}>
    <div>
      <p className="eyebrow">{t.resume.cards.fr.eyebrow}</p>
      <h2>{t.resume.cards.fr.title}</h2>
      <p>{t.resume.cards.fr.description}</p>
    </div>
    <div className="actions">
      <Download href={`${base}resumes/Youcef_Achouri_CV_Francais.pdf`}>{t.resume.cards.fr.button}</Download>
    </div>
  </article>;

  return <section className="container resume-page">
    <a className="text-link back-link" href={langBase}><Arrow direction="left" /> {t.resume.backToPortfolio}</a>
    <div className="page-intro">
      <p className="eyebrow">{t.resume.eyebrow}</p>
      <h1>{t.resume.heading}</h1>
      <p>{t.resume.intro}</p>
    </div>
    <div className="resume-list">
      {lang === 'fr' ? [frCard, enCard] : [enCard, frCard]}
    </div>
  </section>;
}

function Archive({ base, langBase, data, t }: {
  base: string;
  langBase: string;
  data: ReturnType<typeof getLocalizedData>;
  t: SiteUI;
}) {
  return <section className="container archive-page">
    <a className="text-link back-link" href={langBase}><Arrow direction="left" /> {t.archive.backToPortfolio}</a>
    <div className="page-intro">
      <p className="eyebrow">{t.archive.eyebrow}</p>
      <h1>{t.archive.heading}</h1>
      <p>{t.archive.intro(totalArchiveEntries)}</p>
    </div>
    <nav className="profile-nav archive-nav" aria-label={t.archive.navAriaLabel}>
      <span className="profile-label">{t.archive.jumpToTrack}</span>
      <ul>{data.archiveGroups.map(group => <li key={group.id}><a href={`#${group.id}`}>{t.archive.trackLabels[group.id as ArchiveGroupId]}</a></li>)}<li><a href="#community-record">{t.archive.clubsAndEvents}</a></li></ul>
    </nav>
    {data.archiveGroups.map(group => <section key={group.id} id={group.id} className="archive-group" aria-labelledby={`title-${group.id}`}>
      <div className="section-head">
        <div><p className="eyebrow">{group.eyebrow}</p><h2 id={`title-${group.id}`}>{group.title}</h2></div>
        <p className="section-note">{group.summary}</p>
      </div>
      <div className="archive-grid">{group.items.map(item => <article key={item.title} className="archive-card">
        <div className="archive-card-meta"><span className="eyebrow">{item.scope}</span><time>{item.year}</time></div>
        <h3>{item.projectSlug ? <a href={`${langBase}work/${item.projectSlug}/`}>{item.title}</a> : item.title}</h3>
        <p>{item.description}</p>
        <p className="project-stack">{item.stack}</p>
        <div className="archive-card-links">
          {item.projectSlug && <a className="text-link" href={`${langBase}work/${item.projectSlug}/`}>{t.archive.caseStudyLink} <Arrow /></a>}
          {item.repo && <a className="text-link" href={item.repo}>{t.archive.githubLink} <Arrow direction="up" /></a>}
          {item.liveHref && <a className="text-link" href={item.liveHref.startsWith('http') ? item.liveHref : `${base}${item.liveHref}`}>{t.archive.livePreviewLink} <Arrow direction="up" /></a>}
        </div>
      </article>)}</div>
    </section>)}
    <CommunityArchive base={base} langBase={langBase} data={data} t={t} />
  </section>;
}

export function Site({ page, base, lang = 'en' }: { page: Page; base: string; lang?: Lang }) {
  const t = ui[lang];
  const data = getLocalizedData(lang);
  const langBase = lang === 'fr' ? `${base}fr/` : base;
  const altHref = `${lang === 'en' ? `${base}fr/` : base}${pageSubpath(page)}`;

  return <div id="top">
    <a className="skip-link" href="#main">{t.skipToContent}</a>
    <Header base={base} langBase={langBase} lang={lang} profile={page.kind === 'home' ? page.profile : data.general} altHref={altHref} t={t} />
    <main id="main" tabIndex={-1}>
      {page.kind === 'home' && <Home base={base} langBase={langBase} lang={lang} profile={page.profile} data={data} t={t} />}
      {page.kind === 'case' && <CaseStudy base={base} langBase={langBase} lang={lang} project={page.project} data={data} t={t} />}
      {page.kind === 'archive' && <Archive base={base} langBase={langBase} data={data} t={t} />}
      {page.kind === 'resume' && <Resume base={base} langBase={langBase} lang={lang} t={t} />}
      {page.kind === 'missing' && <section className="container page-intro missing"><p className="eyebrow">{t.missing.eyebrow}</p><h1>{t.missing.heading}</h1><a className="button button-solid" href={langBase}>{t.missing.backButton} <Arrow /></a></section>}
    </main>
    <Footer langBase={langBase} t={t} email={data.identity.email} github={data.identity.github} linkedin={data.identity.linkedin} name={data.identity.name} />
  </div>;
}
