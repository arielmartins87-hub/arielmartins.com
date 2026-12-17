const fs = require('fs');
const path = require('path');

const SITE = 'https://arielmartins.com';
const CONTACT_EMAIL = 'ariel@arielmartins.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/arielmartinsbr';
const ORDER = ['en', 'de', 'fr', 'es', 'pt'];
const LABEL = { en: 'EN', de: 'DE', fr: 'FR', es: 'ES', pt: 'PT' };
const OUT = 'dist';

// Google Analytics 4 measurement ID. Empty = no banner, no tag, no cookies.
const GA4_ID = process.env.GA4_ID || 'G-P2VWV5P3SE';

const { ICONS, DATA } = JSON.parse(fs.readFileSync('_content_full.json', 'utf8'));
const META = JSON.parse(fs.readFileSync('meta.json', 'utf8'));
const FORM = JSON.parse(fs.readFileSync('form.json', 'utf8'));
const PRIV = JSON.parse(fs.readFileSync('privacy.json', 'utf8'));
const CONSENT = JSON.parse(fs.readFileSync('consent.json', 'utf8'));
const baseCss = fs.readFileSync('_css_full.txt', 'utf8');
const DESIGN = JSON.parse(fs.readFileSync('design.json', 'utf8'));
if (process.env.FORMER) {
  const FORMER = JSON.parse(fs.readFileSync('former.json', 'utf8'));
  for (const l of Object.keys(FORMER)) { DATA[l].credential = FORMER[l].credential; DESIGN[l].proof[0] = FORMER[l].proof0; }
}
const HAS_PORTRAIT = fs.existsSync('portrait.png');
const FONT_CSS = fs.readFileSync('fonts/fonts.css', 'utf8');
const PORTRAIT = fs.existsSync('portrait.webp') ? 'portrait.webp' : 'portrait.png';
const designCss = fs.readFileSync('design.css', 'utf8') + (process.env.HYBRID ? fs.readFileSync('hybrid.css', 'utf8') : '');

const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replace(/"/g, '&quot;');

const navCss = `
  nav.langs a {
    background: transparent;
    color: var(--ink-soft);
    border: 1px solid #D9D2C4;
    padding: 7px 13px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
    line-height: 1.4;
    display: inline-block;
  }
  nav.langs a:hover { color: var(--ink); border-color: var(--brass); }
  nav.langs a.active {
    background: var(--brass);
    color: var(--ivory-card);
    border-color: var(--brass);
    font-weight: 600;
  }
  nav.langs a.active:hover { color: var(--ivory-card); }

  .contact-section {
    padding: 0 5vw 76px;
    display: flex;
    justify-content: center;
    scroll-margin-top: 110px;
  }
  @media (max-width: 560px) {
    .contact-section { scroll-margin-top: 186px; }
  }
  .contact-card {
    max-width: 620px;
    width: 100%;
    background: var(--ivory-card);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: clamp(28px, 4vw, 44px);
  }
  .contact-card h2 {
    margin: 0 0 10px;
    font-size: clamp(22px, 3vw, 28px);
    font-weight: 600;
    line-height: 1.3;
  }
  .contact-card .lead {
    margin: 0 0 26px;
    font-size: 15px;
    line-height: 1.65;
    color: var(--muted);
  }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; }
  .field label { font-size: 13.5px; font-weight: 600; color: var(--ink-soft); }
  .field input, .field textarea {
    font-family: inherit;
    font-size: 15px;
    color: var(--ink);
    background: var(--surface);
    border: 1px solid var(--line-strong);
    border-radius: 6px;
    padding: 11px 13px;
    width: 100%;
  }
  .field textarea { min-height: 130px; resize: vertical; line-height: 1.55; }
  .field input:focus, .field textarea:focus {
    outline: none;
    border-color: var(--brass);
    box-shadow: 0 0 0 3px rgba(209, 154, 91, 0.22);
  }
  .form-submit {
    background: var(--brass);
    color: var(--ivory-card);
    border: none;
    padding: 14px 30px;
    border-radius: 6px;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.2px;
    width: 100%;
    margin-top: 4px;
  }
  .form-submit:hover { background: var(--brass-hover); }
  .privacy-note { margin: 14px 0 0; font-size: 12.5px; line-height: 1.55; color: var(--muted); }
  .hp { position: absolute; left: -9999px; }

  .thanks {
    padding: clamp(72px, 12vw, 140px) 5vw clamp(64px, 10vw, 120px);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 18px;
  }
  .thanks .check {
    width: 56px; height: 56px; border-radius: 50%;
    background: var(--ivory-card); border: 1px solid var(--line);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 4px;
  }
  .thanks .check svg { width: 28px; height: 28px; stroke: var(--brass); fill: none; stroke-width: 1.8; }
  .thanks h1 { margin: 0; font-size: clamp(26px, 3.6vw, 36px); font-weight: 600; }
  .thanks p { margin: 0; font-size: 16px; line-height: 1.7; color: var(--ink-soft); max-width: 520px; }
  .thanks .back { margin-top: 10px; font-size: 14.5px; font-weight: 600; text-decoration: none; }
  .thanks .back:hover { text-decoration: underline; }

  footer .legal { display: flex; gap: 18px; flex-wrap: wrap; justify-content: center; font-size: 12.5px; }
  footer .legal a { color: #9E9686; text-decoration: none; }
  footer .legal a:hover { color: var(--gold); text-decoration: underline; }

  .consent {
    position: fixed;
    left: 0; right: 0; bottom: 0;
    z-index: 100;
    background: var(--ivory-card);
    border-top: 1px solid var(--line);
    box-shadow: 0 -4px 24px rgba(33, 30, 26, 0.10);
    padding: 18px 5vw;
  }
  .consent[hidden] { display: none; }
  .consent-inner {
    max-width: 980px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 22px;
    flex-wrap: wrap;
  }
  .consent-text {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
    color: var(--ink-soft);
    flex: 1 1 320px;
  }
  .consent-text a { color: var(--brass); }
  .consent-actions { display: flex; gap: 10px; flex-shrink: 0; }
  .consent-btn {
    border: none;
    padding: 11px 26px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.2px;
    color: var(--ivory-card);
    min-width: 124px;
  }
  .consent-btn-reject { background: var(--ink-soft); }
  .consent-btn-reject:hover { background: var(--ink); }
  .consent-btn-accept { background: var(--brass); }
  .consent-btn-accept:hover { background: var(--brass-hover); }
  @media (max-width: 560px) {
    .consent-inner { flex-direction: column; align-items: stretch; gap: 14px; }
    .consent-actions { justify-content: stretch; }
    .consent-btn { flex: 1 1 0; min-width: 0; padding: 13px 10px; }
  }

  .legal-page { padding: clamp(48px, 7vw, 84px) 5vw clamp(56px, 8vw, 92px); display: flex; justify-content: center; }
  .legal-inner { max-width: 720px; width: 100%; }
  .legal-inner h1 { margin: 0 0 6px; font-size: clamp(28px, 4vw, 38px); font-weight: 600; line-height: 1.25; }
  .legal-inner .stamp { margin: 0 0 34px; font-size: 13.5px; color: var(--muted); }
  .legal-inner h2 { margin: 34px 0 10px; font-size: 18px; font-weight: 600; }
  .legal-inner p { margin: 0 0 13px; font-size: 15.5px; line-height: 1.75; color: var(--ink-soft); }
  .legal-inner .back { display: inline-block; margin-top: 34px; font-size: 14.5px; font-weight: 600; text-decoration: none; }
  .legal-inner .back:hover { text-decoration: underline; }
`;

const BRAND_MARK = `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="16" y="11" width="27" height="4" fill="var(--ink)" opacity="0.35"/>
      <path d="M14 8 L36 8 L44 16 L44 50 L14 50 Z" fill="var(--ivory-card)" stroke="var(--brass)" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M36 8 L36 16 L44 16 Z" fill="none" stroke="var(--brass)" stroke-width="2" stroke-linejoin="round"/>
      <line x1="19" y1="24" x2="39" y2="24" stroke="var(--brass)" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="19" y1="31" x2="39" y2="31" stroke="var(--ink-soft)" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="19" y1="38" x2="32" y2="38" stroke="var(--ink-soft)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="42" cy="42" r="13" fill="rgba(209,154,91,0.14)" stroke="var(--brass)" stroke-width="3.6"/>
      <path d="M35.5 46 Q 42 50 48.5 46" fill="none" stroke="var(--brass)" stroke-width="1.3" stroke-dasharray="0.6 3.4" stroke-linecap="round"/>
      <circle cx="35.5" cy="46" r="1.1" fill="var(--gold)"/>
      <circle cx="42" cy="48.4" r="1.1" fill="var(--gold)"/>
      <circle cx="48.5" cy="46" r="1.1" fill="var(--gold)"/>
      <path d="M34 33 A 9 9 0 0 1 43 35" fill="none" stroke="var(--ivory-card)" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
      <line x1="51" y1="51" x2="59.5" y2="59.5" stroke="var(--brass)" stroke-width="4.2" stroke-linecap="round"/>
    </svg>`;

const LINKEDIN_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" stroke-linejoin="round"/><line x1="7.2" y1="10.3" x2="7.2" y2="17" stroke-linecap="round"/><circle cx="7.2" cy="7" r="0.55" fill="currentColor" stroke="none"/><path d="M11 17v-4.4c0-1.6 1-2.6 2.6-2.6s2.6 1 2.6 2.6V17" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const url = lang => SITE + '/' + META[lang].path;
const privUrl = lang => '/' + PRIV[lang].path;

// Consent banner markup — rendered only when a GA4 id is configured.
function consentBanner(lang) {
  if (!GA4_ID) return '';
  const c = CONSENT[lang];
  return `
<div class="consent" id="consent-banner" role="dialog" aria-label="${escAttr(c.aria)}" hidden>
  <div class="consent-inner">
    <p class="consent-text">${esc(c.text)} <a href="${privUrl(lang)}">${esc(c.more)}</a></p>
    <div class="consent-actions">
      <button type="button" class="consent-btn consent-btn-reject" id="consent-reject">${esc(c.reject)}</button>
      <button type="button" class="consent-btn consent-btn-accept" id="consent-accept">${esc(c.accept)}</button>
    </div>
  </div>
</div>`;
}

// Consent Mode v2. Every signal denied by default; the tag is not even
// fetched until the visitor accepts, so a refusal produces no request
// to Google at all — stricter than cookieless pings.
function consentScript() {
  if (!GA4_ID) return '';
  return `
<script>
(function () {
  var KEY = 'am-consent', GA = '${GA4_ID}';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted'
  });

  var loaded = false;
  function loadTag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA);
  }

  function grant() {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    loadTag();
  }

  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function banner() { return document.getElementById('consent-banner'); }
  function show() { var b = banner(); if (b) b.hidden = false; }
  function hide() { var b = banner(); if (b) b.hidden = true; }

  function init() {
    var choice = load();
    if (choice === 'granted') grant();
    else if (choice !== 'denied') show();

    var ok = document.getElementById('consent-accept');
    var no = document.getElementById('consent-reject');
    var mg = document.getElementById('consent-manage');
    if (ok) ok.addEventListener('click', function () { save('granted'); grant(); hide(); });
    if (no) no.addEventListener('click', function () { save('denied'); gtag('consent', 'update', { analytics_storage: 'denied' }); hide(); });
    if (mg) mg.addEventListener('click', function (e) { e.preventDefault(); show(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
<\/script>`;
}

// Case studies, pre-rendered. <details>/<summary> keeps the accordion
// working with no JavaScript, and the full text stays in the HTML for
// crawlers even while collapsed.
function casesSection(lang) {
  const d = DATA[lang];
  if (!d.cases || !d.cases.length) return '';

  const chevron = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const isBr = c => /bra[sz]il|brésil/i.test(c.route.split(/→|->/).pop());
  const ordered = d.cases.filter(isBr).concat(d.cases.filter(c => !isBr(c)));
  const cards = ordered.map((c, i) => `      <details class="case-card">
        <summary>
          <div class="case-summary-text">
            <div class="case-route">${esc(c.route)}</div>
            <div class="case-title-row"><span class="case-title serif">${esc(c.title)}</span>${c.date ? `<span class="case-date">${esc(c.date)}</span>` : ''}</div>
          </div>
          ${chevron}
        </summary>
        <div class="case-body">
          <p>${esc(c.intro)}</p>
          <p><span class="label">${esc(d.redFlagLabel)}</span> ${esc(c.redFlag)}</p>
          <p><span class="label">${esc(d.actionLabel)}</span> ${esc(c.action)}</p>
          <p><span class="label">${esc(d.resultLabel)}</span> ${esc(c.result)}</p>
        </div>
      </details>`).join('\n');

  return `
<section class="cases" id="cases">
  <div class="cases-inner">
    <div class="cases-head">
      <h2 class="sec-title serif">${esc(d.casesTitle)}</h2>
      <p>${esc(d.casesSubtitle)}</p>
    </div>
    <div class="cases-grid">
${cards}
    </div>
  </div>
</section>
`;
}

function legalFooterRow(lang) {
  const p = PRIV[lang];
  const manage = GA4_ID
    ? `\n    <button type="button" class="linkbtn" id="consent-manage">${esc(p.manage)}</button>`
    : '';
  return `
  <div class="legal">
    <a href="${privUrl(lang)}">${esc(p.navLabel)}</a>${manage}
  </div>`;
}

function routeSvg(m) {
  return `<svg class="route-graphic" viewBox="0 0 560 130" aria-hidden="true">
      <path d="M 50 40 Q 165 115 280 100 T 510 40" fill="none" stroke="var(--gold)" stroke-width="1.6" stroke-dasharray="1 7" stroke-linecap="round"/>
      <circle class="node-ring" cx="50" cy="40" r="8"/>
      <circle class="node-dot" cx="50" cy="40" r="3.4"/>
      <text x="50" y="18" text-anchor="middle">${esc(m.left)}</text>

      <circle class="node-ring" cx="280" cy="100" r="8"/>
      <circle class="node-dot" cx="280" cy="100" r="3.4"/>
      <text x="280" y="124" text-anchor="middle">${esc(m.center)}</text>

      <circle class="node-ring" cx="510" cy="40" r="8"/>
      <circle class="node-dot" cx="510" cy="40" r="3.4"/>
      <text x="510" y="18" text-anchor="middle">${esc(m.right)}</text>
    </svg>`;
}

function page(lang) {
  const d = DATA[lang];
  const m = META[lang];
  const f = FORM[lang];
  const g = DESIGN[lang];

  const hreflangs = ORDER
    .map(l => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`)
    .concat([`<link rel="alternate" hreflang="x-default" href="${SITE}/">`])
    .join('\n');

  const altLocales = ORDER.filter(l => l !== lang)
    .map(l => `<meta property="og:locale:alternate" content="${META[l].locale}">`)
    .join('\n');

  const nav = ORDER.map(l =>
    `<a href="${l === 'en' ? '/' : '/' + META[l].path}"${l === lang ? ' class="active" aria-current="page"' : ''} hreflang="${l}">${LABEL[l]}</a>`
  ).join('\n    ');

  const cards = d.diffs.map((item, i) =>
    `    <div class="diff-card">
      <div class="icon">${ICONS[i]}</div>
      <div class="t">${esc(item.t)}</div>
      <div class="b">${esc(item.b)}</div>
    </div>`
  ).join('\n');

  const ogTitle = 'Ariel Martins — ' + d.role;

  return `<!doctype html>
<html lang="${lang === 'pt' ? 'pt-BR' : lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${escAttr(m.description)}">
<link rel="canonical" href="${url(lang)}">
${hreflangs}
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/favicon.png">
<meta name="theme-color" content="#171513">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Ariel Martins — ' + d.role,
  url: url(lang),
  image: SITE + '/og-image.png?v=2',
  email: CONTACT_EMAIL,
  description: m.description,
  inLanguage: lang,
  areaServed: { '@type': 'Country', name: 'Brazil' },
  address: { '@type': 'PostalAddress', addressCountry: 'BR' },
  knowsLanguage: ['pt', 'en', 'es'],
  founder: { '@type': 'Person', name: 'Ariel Martins', jobTitle: d.role, sameAs: [LINKEDIN_URL], ...(HAS_PORTRAIT ? { image: SITE + '/' + PORTRAIT } : {}) },
  sameAs: [LINKEDIN_URL]
}).replace(/</g, '\\u003c')}</script>

<meta property="og:type" content="website">
<meta property="og:url" content="${url(lang)}">
<meta property="og:site_name" content="Ariel Martins">
<meta property="og:locale" content="${m.locale}">
${altLocales}
<meta property="og:title" content="${escAttr(ogTitle)}">
<meta property="og:description" content="${escAttr(d.sub)}">
<meta property="og:image" content="${SITE}/og-image.png?v=2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escAttr(ogTitle)}">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escAttr(ogTitle)}">
<meta name="twitter:description" content="${escAttr(d.sub)}">
<meta name="twitter:image" content="${SITE}/og-image.png?v=2">
<meta name="twitter:image:alt" content="${escAttr(ogTitle)}">

<link rel="preload" href="/fonts/sourceserif4-latin-3084ac.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ibmplexsans-latin-a68a20.woff2" as="font" type="font/woff2" crossorigin>
<style>
${FONT_CSS}
${baseCss.trimEnd()}
${navCss}
${designCss}
</style>
</head>
<body>
<a class="skip" href="#main">${esc(g.ui.skip)}</a>
<header class="site-head">
  <a class="brand-row" href="${lang === 'en' ? '/' : '/' + META[lang].path}">
    ${BRAND_MARK}
    <div class="brand">
      <div class="name serif">Ariel Martins</div>
      <div class="role">${esc(d.role)}</div>
    </div>
  </a>
  <div class="head-right">
    <nav class="sections" aria-label="${escAttr(g.ui.sections)}">
      <a href="#services">${esc(g.nav[0])}</a>
      <a href="#process">${esc(g.nav[1])}</a>
      <a href="#cases">${esc(g.nav[2])}</a>
      <a href="#about">${esc(g.nav[3])}</a>
    </nav>
    <nav class="langs" aria-label="${escAttr(g.ui.language)}">
    ${nav}
    </nav>
    <a class="head-cta" href="#contact">${esc(d.contactLabel)}</a>
  </div>
</header>

<main id="main">
<section class="hero2">
  <div class="hero2-copy">
    <p class="eyebrow">${esc(g.eyebrow)}</p>
    <h1 class="serif">${esc(d.headline)}</h1>
    <p class="hero2-sub">${esc(d.sub)}</p>
    <div class="hero2-ctas">
      <a class="cta-btn" href="#contact">${esc(d.contactLabel)}</a>
      <a class="cta-ghost" href="#cases">${esc(d.casesTitle)}</a>
    </div>
  </div>
  <aside class="scope-card" aria-label="${escAttr(g.cardTitle)}">
    <div class="scope-head">${esc(g.cardTitle)}</div>
    <ol>
${g.cardItems.map(t => `      <li>${esc(t)}</li>`).join('\n')}
    </ol>
    <div class="scope-foot">${esc(g.cardFoot)}</div>
    <a class="scope-sample" href="/sample-due-diligence-report.pdf" target="_blank" rel="noopener">${esc(g.sampleLabel)} →</a>
  </aside>
</section>

<section class="proof2" aria-label="${escAttr(g.ui.credentials)}">
${g.proof.map(p => `  <div><b class="serif">${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join('\n')}
</section>

<div class="paper paper-wrap">
<section class="block" id="services">
  <h2 class="sec-title serif">${esc(g.whatTitle)}</h2>
  <p class="what2">${esc(d.whatIdo)}</p>
  <div class="tiers">
${g.tiers.map((t, i) => `    <article class="tier"><span class="why-n">0${i + 1}</span><h3 class="serif">${esc(t[0])}</h3><p>${esc(t[1])}</p><div class="tier-time">${esc(t[2])}</div></article>`).join('\n')}
  </div>
  <p class="tiers-note">${esc(g.tiersNote)}</p>
  <p class="sample-row"><a class="sample-link" href="/sample-due-diligence-report.pdf" target="_blank" rel="noopener">${esc(g.sampleLabel)} →</a></p>
</section>

<section class="block">
  <h2 class="sec-title serif">${esc(g.whyTitle)}</h2>
  <div class="why-grid">
${d.diffs.map((item, i) => `    <div class="why"><span class="why-n">0${i + 1}</span><div class="t">${esc(item.t)}</div><div class="b">${esc(item.b)}</div></div>`).join('\n')}
  </div>
</section>

<section class="block" id="process">
  <h2 class="sec-title serif">${esc(g.processTitle)}</h2>
  <ol class="steps2">
${g.steps.map((st, i) => `    <li><span class="step-n">0${i + 1}</span><b>${esc(st[0])}</b><span>${esc(st[1])}</span></li>`).join('\n')}
  </ol>
</section>
<section class="block">
  <div class="two-col">
    <div>
      <h2 class="sec-title serif">${esc(g.limitsTitle)}</h2>
      <ul class="limits">
${g.limits.map(t => `        <li>${esc(t)}</li>`).join('\n')}
      </ul>
    </div>
    <div class="firms">
      <h2 class="eyebrow">${esc(g.firmsTitle)}</h2>
      <p>${esc(g.firmsText)}</p>
      <a class="about-link" href="#contact">${esc(d.contactLabel)} →</a>
    </div>
  </div>
</section>
${casesSection(lang)}
<section class="block about2${HAS_PORTRAIT ? '' : ' no-photo'}" id="about">
  ${HAS_PORTRAIT ? `<img class="about-photo" src="/${PORTRAIT}" alt="Ariel Martins" width="280" height="320" loading="lazy" decoding="async">` : ''}
  <div>
    <p class="eyebrow">${esc(g.aboutTitle)}</p>
    <h2 class="serif">Ariel Martins</h2>
    <p class="about-text">${esc(d.credential)}</p>
    <p class="about-text">${esc(g.aboutLine)}</p>
    <p class="about-text muted">${esc(d.locationLine)}</p>
    <a class="about-link" href="${LINKEDIN_URL}" target="_blank" rel="noopener">LinkedIn →</a>
  </div>
</section>

<section class="contact-section" id="contact">
  <div class="contact-intro">
    <h2 class="sec-title serif">${esc(d.contactLabel)}</h2>
    <p class="lead">${esc(f.lead)}</p>
    <ul class="contact-direct">
      <li><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
      <li><a href="${LINKEDIN_URL}" target="_blank" rel="noopener">LinkedIn →</a></li>
    </ul>
  </div>
  <div class="contact-card">
    <form name="contact-${lang}" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/${f.thanksPath}">
      <input type="hidden" name="form-name" value="contact-${lang}">
      <input type="hidden" name="lang" value="${lang}">
      <p class="hp" aria-hidden="true"><label>${esc(g.ui.hp)} <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="field-row">
      <div class="field">
        <label for="f-name">${esc(f.name)}</label>
        <input id="f-name" type="text" name="name" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="f-company">${esc(f.company)}</label>
        <input id="f-company" type="text" name="company" autocomplete="organization">
      </div>
      </div>
      <div class="field">
        <label for="f-email">${esc(f.email)}</label>
        <input id="f-email" type="email" name="email" autocomplete="email" required>
      </div>
      <div class="field">
        <label for="f-message">${esc(f.message)}</label>
        <textarea id="f-message" name="message" required></textarea>
      </div>
      <button class="form-submit" type="submit">${esc(f.submit)}</button>
      <p class="privacy-note">${esc(f.privacy)}</p>
    </form>
  </div>
</section>

</div>
</main>
<footer>
  <div class="cta serif">${esc(d.cta)}</div>
  <div class="meta">${esc(d.languagesLine)}</div>
  <div class="contact">
    <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
    <a href="${LINKEDIN_URL}" target="_blank" rel="noopener">LinkedIn</a>
  </div>${legalFooterRow(lang)}
</footer>
${consentBanner(lang)}
${consentScript()}
</body>
</html>
`;
}

function privacyPage(lang) {
  const d = DATA[lang];
  const p = PRIV[lang];
  const home = lang === 'en' ? '/' : '/' + META[lang].path;

  const nav = ORDER.map(l =>
    `<a href="${privUrl(l)}"${l === lang ? ' class="active" aria-current="page"' : ''} hreflang="${l}">${LABEL[l]}</a>`
  ).join('\n    ');

  const body = p.sections.map(s =>
    `      <h2>${esc(s.h)}</h2>\n` + s.p.map(x => `      <p>${x}</p>`).join('\n')
  ).join('\n');

  return `<!doctype html>
<html lang="${lang === 'pt' ? 'pt-BR' : lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escAttr(p.metaTitle)}</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${SITE}${privUrl(lang)}">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preload" href="/fonts/sourceserif4-latin-3084ac.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ibmplexsans-latin-a68a20.woff2" as="font" type="font/woff2" crossorigin>
<style>
${FONT_CSS}
${baseCss.trimEnd()}
${navCss}
</style>
</head>
<body>

<header>
  <a class="brand-row" href="${home}" style="text-decoration: none; color: inherit;">
    ${BRAND_MARK}
    <div class="brand">
      <div class="name serif">Ariel Martins</div>
      <div class="role">${esc(d.role)}</div>
    </div>
  </a>
  <nav class="langs" aria-label="${escAttr(DESIGN[lang].ui.language)}">
    ${nav}
  </nav>
</header>

<section class="legal-page">
  <div class="legal-inner">
    <h1 class="serif">${esc(p.title)}</h1>
    <p class="stamp">${esc(p.updated)}</p>
${body}
    <a class="back" href="${home}">${esc(p.back)}</a>
  </div>
</section>

<footer>
  <div class="meta">${esc(d.languagesLine)}</div>
  <div class="contact">
    <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
    <a href="${LINKEDIN_URL}" target="_blank" rel="noopener">LinkedIn</a>
  </div>${legalFooterRow(lang)}
</footer>
${consentBanner(lang)}
${consentScript()}
</body>
</html>
`;
}

function thanksPage(lang) {
  const d = DATA[lang];
  const f = FORM[lang];
  const home = lang === 'en' ? '/' : '/' + META[lang].path;

  return `<!doctype html>
<html lang="${lang === 'pt' ? 'pt-BR' : lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escAttr(f.thanksTitle)} — Ariel Martins</title>
<meta name="robots" content="noindex, follow">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preload" href="/fonts/sourceserif4-latin-3084ac.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ibmplexsans-latin-a68a20.woff2" as="font" type="font/woff2" crossorigin>
<style>
${FONT_CSS}
${baseCss.trimEnd()}
${navCss}
</style>
</head>
<body>

<header>
  <a class="brand-row" href="${home}" style="text-decoration: none; color: inherit;">
    ${BRAND_MARK}
    <div class="brand">
      <div class="name serif">Ariel Martins</div>
      <div class="role">${esc(d.role)}</div>
    </div>
  </a>
</header>

<section class="thanks">
  <div class="check">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5.2 5.2L20 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </div>
  <h1 class="serif">${esc(f.thanksTitle)}</h1>
  <p>${esc(f.thanksBody)}</p>
  <a class="back" href="${home}">${esc(f.back)}</a>
</section>

<footer>
  <div class="meta">${esc(d.languagesLine)}</div>
  <div class="contact">
    <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
    <a href="${LINKEDIN_URL}" target="_blank" rel="noopener">LinkedIn</a>
  </div>${legalFooterRow(lang)}
</footer>

</body>
</html>
`;
}

// Página 404 única, com links para as cinco versões do site.
const NOT_FOUND = {
  en: ['Page not found', 'Home'], de: ['Seite nicht gefunden', 'Startseite'],
  fr: ['Page introuvable', 'Accueil'], es: ['Página no encontrada', 'Inicio'],
  pt: ['Página não encontrada', 'Início'],
};
function notFoundPage() {
  const d = DATA.en;
  const links = ORDER.map(l => `<a class="back" href="${l === 'en' ? '/' : '/' + META[l].path}" hreflang="${l}" lang="${l === 'pt' ? 'pt-BR' : l}">${esc(NOT_FOUND[l][1])} (${LABEL[l]})</a>`).join('\n    ');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 — Ariel Martins</title>
<meta name="robots" content="noindex, follow">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<style>
${FONT_CSS}
${baseCss.trimEnd()}
${navCss}
  .thanks .langs404 { display: flex; gap: 10px 18px; flex-wrap: wrap; justify-content: center; }
</style>
</head>
<body>

<header>
  <a class="brand-row" href="/" style="text-decoration: none; color: inherit;">
    ${BRAND_MARK}
    <div class="brand">
      <div class="name serif">Ariel Martins</div>
      <div class="role">${esc(d.role)}</div>
    </div>
  </a>
</header>

<main>
<section class="thanks">
  <h1 class="serif">404</h1>
  <p>${ORDER.map(l => `<span lang="${l === 'pt' ? 'pt-BR' : l}">${esc(NOT_FOUND[l][0])}</span>`).join(' · ')}</p>
  <div class="langs404">
    ${links}
  </div>
</section>
</main>

<footer>
  <div class="contact">
    <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
    <a href="${LINKEDIN_URL}" target="_blank" rel="noopener">LinkedIn</a>
  </div>
</footer>

</body>
</html>
`;
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const entries = ORDER.map(lang => {
    const alts = ORDER
      .map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l)}"/>`)
      .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`])
      .join('\n');
    return `  <url>
    <loc>${url(lang)}</loc>
${alts}
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${lang === 'en' ? '1.0' : '0.9'}</priority>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

// ---- build ----
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const lang of ORDER) {
  const dir = path.join(OUT, META[lang].path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(lang));
  console.log('wrote', path.join(dir, 'index.html'));

  const tdir = path.join(OUT, FORM[lang].thanksPath);
  fs.mkdirSync(tdir, { recursive: true });
  fs.writeFileSync(path.join(tdir, 'index.html'), thanksPage(lang));
  console.log('wrote', path.join(tdir, 'index.html'));

  const pdir = path.join(OUT, PRIV[lang].path);
  fs.mkdirSync(pdir, { recursive: true });
  fs.writeFileSync(path.join(pdir, 'index.html'), privacyPage(lang));
  console.log('wrote', path.join(pdir, 'index.html'));
}

console.log('\nGA4:', GA4_ID || '(não configurado — sem banner e sem tag)');

fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap());
fs.writeFileSync(path.join(OUT, '404.html'), notFoundPage());
fs.writeFileSync(path.join(OUT, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true });
for (const ff of fs.readdirSync('fonts').filter(x => x.endsWith('.woff2'))) fs.copyFileSync(path.join('fonts', ff), path.join(OUT, 'fonts', ff));
for (const asset of ['og-image.png', 'favicon.png', 'favicon.ico', 'google4a21d1780b580084.html', 'sample-due-diligence-report.pdf'].concat(HAS_PORTRAIT ? [PORTRAIT] : [])) {
  fs.copyFileSync(asset, path.join(OUT, asset));
}

console.log('\ndone.');
