import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { profile, projects, capabilities } from './content.mjs';

const site = new URL(process.env.PORTFOLIO_ORIGIN || 'https://divyanshu-pandey-engineering.nimblebunting.chatgpt.site');
const basePath = site.pathname.replace(/\/+$/, '');
const origin = site.origin + basePath;
const sitePath = path => path.startsWith('/') ? basePath + path : path;
const dist = new URL('./dist/', import.meta.url);
const [stylesheet, clientScript] = await Promise.all(['site.css', 'site.js'].map(async name => {
  const path = 'assets/' + name;
  const bytes = await readFile(new URL(path, dist));
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  return `/${path}?v=${hash}`;
}));
const routes = [['Home', 'home'], ['Work', 'work'], ['About', 'about'], ['Experience', 'experience'], ['Skills', 'skills'], ['Contact', 'contact']];
const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));
const link = (url, label, className = '') => `<a class="${className}" href="${esc(sitePath(url))}">${esc(label)}</a>`;
const workUrl = project => `/work/${project.slug}/`;
const label = value => `<p class="label">${esc(value)}</p>`;
const social = () => `${link(profile.github, 'GitHub')} ${link(profile.linkedin, 'LinkedIn')}`;
const nav = `<a class="skip" href="#content">Skip to content</a>
<header class="top shell"><a class="mark" href="${sitePath('/#home')}" aria-label="Divyanshu Pandey, home">DP<span>.</span></a>
<nav aria-label="Main navigation">${routes.map(([name, id]) => link('/#' + id, name)).join('')} ${link(profile.resume, 'Résumé', 'resume-nav')}
<button type="button" class="theme-toggle" hidden>Light mode</button></nav></header>`;
const footer = `<footer class="shell footer"><a class="mark" href="${sitePath('/#home')}">DP<span>.</span></a><span>© 2026 Divyanshu Pandey</span><div>${social()} ${link('/#home', 'Home')}</div></footer>`;

function page({title, description, path, cover, schema, body}) {
  const url = origin + path;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(url)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${path === '/' ? 'website' : 'article'}"><meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(origin)}/assets/${cover}-social.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#f4f1e9">
<script>
(() => {
  let savedTheme;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch {}
  const root = document.documentElement;
  root.dataset.theme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  if (${path === '/'} && (!location.hash || location.hash === '#home') &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('play-intro');
})();
</script>
<link rel="icon" href="${sitePath('/assets/favicon.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${sitePath(stylesheet)}">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
<body${path === '/' ? ' class="portfolio-home"' : ''}>${path === '/' ? '<div class="opening-count" aria-hidden="true"><span class="opening-mark">dp.</span><span class="opening-number">00</span></div>' : ''}${nav}<main id="content">${body}</main>${footer}<script src="${sitePath(clientScript)}" defer></script></body></html>`;
}

function mockup(project) {
  return `<figure class="mock ${project.slug}">
  <div class="window" aria-hidden="true"><div class="window-bar"><span class="dots"><i></i><i></i><i></i></span><span>${project.name}</span></div>
  <div class="window-body"><div class="window-nav">${project.panes.map(pane => `<span>${pane}</span>`).join('')}</div>
  <div class="window-main"><span class="window-title">${project.preview[0]}</span>
  ${project.preview.slice(1).map((item, index) => `<div class="mock-row"><i></i><span>${item}</span><b class="line line-${index}"></b></div>`).join('')}</div></div></div>
  <figcaption>Concept interface<span>${project.name}</span></figcaption></figure>`;
}

function projectExhibit(project) {
  return `<div class="exhibit ${project.slug}">${mockup(project)}
  <details class="architecture"><summary>See how ${esc(project.name)} works</summary>
  <ol class="system-flow">${project.system.map(([title, description]) =>
    `<li><strong>${esc(title)}</strong><p>${esc(description)}</p></li>`).join('')}</ol>
  </details></div>`;
}

const home = page({
  title: 'Divyanshu Pandey | Software Engineer',
  description: 'Software engineer in Indore. Explore my work on real-time collaboration, applied AI, and enterprise software.',
  path: '/', cover: 'portfolio',
  schema: { '@context':'https://schema.org', '@type':'Person', name:profile.name, jobTitle:'Software Engineer', url:origin, image:origin+'/assets/portrait-960.webp', sameAs:[profile.github,profile.linkedin], alumniOf:{'@type':'CollegeOrUniversity',name:'Acropolis Institute of Technology and Research'} },
  body: `<div class="hero-band"><section class="shell hero" id="home">
  ${label('Software engineer · Indore, India')}
  <div class="hero-stage">
  <h1><span class="hero-first">Divyanshu</span> <span class="hero-last">Pandey<span class="hero-period">.</span></span></h1>
  <figure class="portrait"><img src="${sitePath('/assets/portrait-960.webp')}" srcset="${sitePath('/assets/portrait-480.webp')} 480w, ${sitePath('/assets/portrait-960.webp')} 960w" sizes="(max-width: 760px) 62vw, 32vw" width="960" height="1200" fetchpriority="high" alt="Black-and-white portrait of Divyanshu Pandey in a suit and tie"></figure>
  <p class="hero-line">Curious by nature.<br><em>An engineer by choice.</em></p>
  <p class="hero-intro">I build for the web and think about what happens behind it, from real-time collaboration to the backend systems that make it work.</p>
  </div>
  <div class="hero-bottom"><div class="profiles">${social()}</div>${link('#work','Explore work','hero-work')}</div>
  </section></div>
  <section class="band work-band" id="work"><div class="shell section">
  <div class="section-head"><h2>Selected work<span>.</span></h2><p>Explore the interfaces and the systems behind them.</p></div>
  ${projects.map(project => `<article class="project">
    <div class="project-copy">${label(project.category)}<h3>${link(workUrl(project),project.name)}</h3><p>${project.summary}</p>${link(workUrl(project),'Read the '+project.name+' case study','text-link')}</div>
    ${projectExhibit(project)}</article>`).join('')}
  <aside class="other">${label('Additional work')}<div><h3>YouSpot</h3><p>In a three-person team, I worked on a decentralized streaming project with React, Solidity, and IPFS, contributing responsive UI and smart contract integration.</p>${link('https://github.com/Divyanshu9329/YouSpot-Block-a-Thon','View YouSpot on GitHub','text-link')}</div></aside>
  </div></section>
  <section class="contrast-band" id="about"><div class="shell section split"><div>${label('About')}<h2>How I work<span>.</span></h2></div>
  <div class="prose"><p class="lead">I like to follow a feature all the way through, from what someone sees on screen to what gets stored and who can change it.</p>
  <p>My internship brought that into focus. Inventory, billing, and payroll each had rules that needed to hold up across the dashboard, the API, and the database.</p>
  <p>I’m now exploring system design and how AI fits into products people use. Outside engineering, I’m interested in psychology, science, and finding clear ways to explain complex ideas.</p></div></div></section>
  <section class="shell section split" id="experience"><div>${label('Experience')}<h2>In practice<span>.</span></h2></div>
  <div class="prose">${label('Sep 2025 – Jan 2026 · Remote')}<h3>MERN Stack Intern</h3><p class="company">TechCoupling Solution LLP</p><p>Worked with the iMarble team on inventory, payroll, GST billing, and stock ledger modules. I designed JWT-based access controls, documented REST APIs, and helped debug and release features.</p>
  ${link('/work/imarble/','Read the iMarble case study','text-link')}</div></section>
  <section class="band" id="skills"><div class="shell section split"><div>${label('Technical capabilities')}<h2>Tools I use<span>.</span></h2></div>
  <dl class="skills">${capabilities.map(([name,value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl></div></section>
  <section class="contrast-band" id="achievements"><div class="shell section split"><div>${label('Achievements')}<h2>Beyond the brief<span>.</span></h2></div>
  <dl class="milestones"><div><dt>1st place · BLOCKATHON 2024</dt><dd>Led a team building a blockchain solution in a field of 50+ teams.</dd></div><div><dt>2nd place · DCC Hackathon 2024</dt><dd>Led frontend development for a real-time app built with React and Tailwind CSS.</dd></div><div><dt>Content Head · Blockchain Technology Club</dt><dd>Led awareness initiatives and helped organize 5+ events.</dd></div></dl></div></section>
  <section class="shell section split" id="education"><div>${label('Education')}<h2>Where I studied<span>.</span></h2></div>
  <div class="prose">${label('2022–2026 · Indore')}<h3>B.Tech in Information Technology</h3><p>Acropolis Institute of Technology and Research</p></div></section>
  <section class="contact" id="contact"><div class="shell section">${label('Contact')}<h2>Let’s talk software<span>.</span></h2>
  <p>I’d love to hear about the product you’re building or the engineering problems your team is working on.</p>
  <div class="actions">${link('mailto:'+profile.email,'Email me','button primary')}<a class="button" href="${sitePath(profile.resume)}" download>Download résumé</a></div>
  <div class="profiles">${social()}</div></div></section>`,
});

function caseStudy(project, next) {
  return page({
    title: project.name+' | Divyanshu Pandey', description: project.summary, path:workUrl(project), cover:project.slug,
    schema:{'@context':'https://schema.org','@type':'SoftwareApplication',name:project.name,description:project.summary,url:origin+workUrl(project),...(project.repo ? {sameAs:project.repo} : {})},
    body:`<article class="shell case">${link('/#work','All work','text-link')}
    <header class="case-head">${label(project.category)}<h1>${project.name}<span>.</span></h1><p class="case-lead">${project.headline}</p>
    ${label(project.status)}${project.repo ? link(project.repo,'View GitHub repository','button') : ''}</header>
    ${projectExhibit(project)}
    <div class="case-body"><aside class="stack"><h2 class="label">Technology</h2><ul>${project.stack.map(item=>`<li>${item}</li>`).join('')}</ul></aside>
    <div class="narrative">${project.story.map(([heading, body])=>`<section><h2>${esc(heading)}</h2><p>${esc(body)}</p></section>`).join('')}</div></div>
    <div class="case-next">${label('Next project')}${link(workUrl(next),next.name,'next-link')}</div></article>`,
  });
}

await writeFile(new URL('index.html',dist),home);
for (const [index, project] of projects.entries()) {
  const folder = new URL('work/'+project.slug+'/',dist);
  await mkdir(folder,{recursive:true});
  await writeFile(new URL('index.html',folder),caseStudy(project, projects[(index+1)%projects.length]));
}
const paths = ['/', ...projects.map(workUrl)];
await writeFile(new URL('sitemap.xml',dist), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path=>`<url><loc>${esc(origin+path)}</loc></url>`).join('')}</urlset>\n`);
await writeFile(new URL('robots.txt',dist),`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
