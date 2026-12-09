#!/usr/bin/env node
/**
 * Rose Corp — Rose Editorial Company Profile Static Assembler
 * Composes partials/ + sections/ into standalone index.html and 13 pages/*.html.
 * Preserves the exact HTML architecture of company-profile-theme.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const readPart = (rel) => fs.readFileSync(path.join(__dirname, rel), 'utf8');

const partials = {
  topbar: readPart('partials/topbar.html'),
  navbar: readPart('partials/navbar.html'),
  banner: readPart('partials/breadcrumb-banner.html'),
  fab: readPart('partials/fab.html'),
  footer: readPart('partials/footer.html'),
};

const HOME_SECTIONS = [
  'sections/01-hero.html',
  'sections/02-trust-bar.html',
  'sections/03-about-snapshot.html',
  'sections/04-key-metrics.html',
  'sections/05-core-services.html',
  'sections/06-why-choose-us.html',
  'sections/07-featured-projects.html',
  'sections/08-work-process.html',
  'sections/09-testimonials.html',
  'sections/10-latest-news.html',
  'sections/11-pre-footer-cta.html',
];

function hydrate(html, root, navActive = '') {
  const navFlags = {
    NAV_HOME: navActive === 'home' ? 'active' : '',
    NAV_ABOUT: navActive === 'about' ? 'active' : '',
    NAV_SERVICES: navActive === 'services' ? 'active' : '',
    NAV_PROJECTS: navActive === 'projects' ? 'active' : '',
    NAV_BLOG: navActive === 'blog' ? 'active' : '',
    NAV_CAREERS: navActive === 'careers' ? 'active' : '',
  };
  let out = html.replaceAll('{{ROOT}}', root);
  for (const [k, v] of Object.entries(navFlags)) {
    out = out.replaceAll(`{{${k}}}`, v);
  }
  return out;
}

function renderBanner(root, title, subtitle, crumbs) {
  const items = crumbs
    .map((c, i) =>
      i === crumbs.length - 1
        ? `<li class="breadcrumb-item active" aria-current="page">${c.label}</li>`
        : `<li class="breadcrumb-item"><a href="${c.href}">${c.label}</a></li>`
    )
    .join('\n        ');
  return hydrate(partials.banner, root)
    .replace('{{PAGE_TITLE}}', title)
    .replace('{{PAGE_SUBTITLE}}', subtitle)
    .replace('{{BREADCRUMB_ITEMS}}', items);
}

function renderDocument({ title, description, root, navActive, mainHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Studio Rose Corp</title>
  <meta name="description" content="${description}" />
  <link rel="stylesheet" href="${root}assets/vendor/bootstrap.min.css" />
  <link rel="stylesheet" href="${root}assets/css/theme.css" />
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

${hydrate(partials.topbar, root, navActive)}
${hydrate(partials.navbar, root, navActive)}

  <main id="main-content">
${mainHtml}
  </main>

${hydrate(partials.footer, root, navActive)}
${hydrate(partials.fab, root, navActive)}

  <script src="${root}assets/vendor/bootstrap.bundle.min.js" defer></script>
  <script src="${root}assets/js/main.js" defer></script>
</body>
</html>
`;
}

const ctaBanner = (root) => hydrate(readPart('sections/11-pre-footer-cta.html'), root);

/* 1. Homepage (index.html) */
const homeSectionsHtml = HOME_SECTIONS.map((s) => hydrate(readPart(s), './')).join('\n');
fs.writeFileSync(
  path.join(__dirname, 'index.html'),
  renderDocument({
    title: 'Home',
    description:
      'Rose Corp Studio — Digital product engineering, editorial design systems, and workflow automation for operational teams.',
    root: './',
    navActive: 'home',
    mainHtml: homeSectionsHtml,
  })
);

/* 2. Inner Pages (13 pages/*.html) */
const PAGES = [
  {
    file: 'pages/about.html',
    title: 'About Us',
    description: 'The story behind Rose Corp Studio, its vision and mission, core team, and working principles.',
    navActive: 'about',
    banner: [
      'About Rose Corp Studio',
      'Deliberately small, precise on design detail, and firm on code quality since 2019.',
      [{ label: 'About Us' }],
    ],
    body: `
<!-- ===== START SECTION: COMPANY STORY & MILESTONE TIMELINE ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-6">
        <span class="eyebrow">Our Story</span>
        <h2 class="h2 mb-3">It started with frustration at office software nobody could use.</h2>
        <p class="text-secondary-ink">
          In 2019 in Bandung, three interface designers and two backend programmers agreed to build a small studio that rejects the classic compromise: beautiful but slow design, or fast systems that leave users dizzy.
        </p>
        <p class="text-secondary-ink mb-0">
          Today we are 18 senior practitioners across Bandung and Jakarta. We keep the team deliberately lean so every project is handled directly by the people who actually write the code.
        </p>
      </div>
      <div class="col-lg-6">
        <h3 class="h5 mb-3">Milestones</h3>
        <div class="border-start border-2 border-subtle ps-4 d-grid gap-3">
          <div>
            <span class="rw-pill rw-pill-rose mb-1">2019</span>
            <h4 class="h6 mb-1">First Studio on Jalan Progo, Bandung</h4>
            <p class="small text-secondary-ink mb-0">Opened design system and lightweight web interface services for local startups.</p>
          </div>
          <div>
            <span class="rw-pill rw-pill-seafoam mb-1">2021</span>
            <h4 class="h6 mb-1">Workflow Automation &amp; Documents Division</h4>
            <p class="small text-secondary-ink mb-0">Helped healthcare and logistics companies cut repetitive data entry.</p>
          </div>
          <div>
            <span class="rw-pill mb-1">2023</span>
            <h4 class="h6 mb-1">Jakarta Collaboration Studio &amp; 50+ Active Systems</h4>
            <p class="small text-secondary-ink mb-0">Opened a client meeting space in South Jakarta and released our internal WCAG audit standard.</p>
          </div>
          <div>
            <span class="rw-pill rw-pill-rose mb-1">2026</span>
            <h4 class="h6 mb-1">84+ Portals &amp; Design Systems Deployed</h4>
            <p class="small text-secondary-ink mb-0">93% of clients moved on to the next development phase.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: COMPANY STORY & MILESTONE TIMELINE ===== -->

<!-- ===== START SECTION: VISION, MISSION & CORE VALUES ===== -->
<section class="section-py bg-surface-muted border-bottom border-subtle">
  <div class="container">
    <div class="row g-4 mb-5">
      <div class="col-lg-6">
        <div class="card card-corporate h-100 p-4 bg-rose">
          <span class="eyebrow bg-cream">Vision</span>
          <h2 class="h4 mb-2">Make everyday work software feel human.</h2>
          <p class="small mb-0">Fast to open, clear to read, and never wasting an operations team's time on confusing buttons.</p>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="card card-corporate h-100 p-4 bg-seafoam">
          <span class="eyebrow bg-cream">Mission</span>
          <ul class="small d-grid gap-2 ps-3 mb-0">
            <li>Design systems that are easy to hand over to the client's internal team.</li>
            <li>Well-tested automation with human control at every critical decision.</li>
            <li>100% clean source code handed over with no closed-license lock-in.</li>
          </ul>
        </div>
      </div>
    </div>

    <h2 class="h4 mb-4">Three Studio Principles</h2>
    <div class="row g-4">
      <div class="col-md-4"><div class="p-4 bg-cream border border-subtle h-100"><h3 class="h6">Honest Up Front</h3><p class="small text-secondary-ink mb-0">If the problem is solvable in two weeks, we will not write a six-month proposal.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-butter border border-subtle h-100"><h3 class="h6">Tidy Behind the Scenes</h3><p class="small mb-0">A clean file structure matters as much as a front end that looks good.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-cream border border-subtle h-100"><h3 class="h6">Built to Last</h3><p class="small text-secondary-ink mb-0">We pick stable web standards so applications still run smoothly years later.</p></div></div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: VISION, MISSION & CORE VALUES ===== -->

<!-- ===== START SECTION: LEADERSHIP & LEGALITAS ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row mb-4">
      <div class="col-lg-7">
        <span class="eyebrow">Core Team</span>
        <h2 class="h2 mb-0">The people who personally hold your project.</h2>
      </div>
    </div>
    <div class="row g-4 mb-5">
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" aria-hidden="true">AN</div>
          <h3 class="h6 mb-1">Anisa Nurlaila</h3>
          <p class="small text-accent mb-2">Co-Founder &amp; Design Director</p>
          <p class="small text-secondary-ink mb-0">Guards typography direction, design tokens, and WCAG AA+ readability standards.</p>
        </div>
      </div>
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" style="background: var(--seafoam);" aria-hidden="true">BW</div>
          <h3 class="h6 mb-1">Bagas Wibowo</h3>
          <p class="small text-accent mb-2">Principal Systems Engineer</p>
          <p class="small text-secondary-ink mb-0">Architect of document automation pipelines, internal APIs, and backend resilience.</p>
        </div>
      </div>
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" style="background: var(--butter);" aria-hidden="true">CK</div>
          <h3 class="h6 mb-1">Citra Kirana</h3>
          <p class="small text-accent mb-2">Lead Frontend Architect</p>
          <p class="small text-secondary-ink mb-0">Specialist in modular Bootstrap 5, accessible components, and browser performance.</p>
        </div>
      </div>
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" aria-hidden="true">FP</div>
          <h3 class="h6 mb-1">Fajar Pratama</h3>
          <p class="small text-accent mb-2">Delivery &amp; Client Lead</p>
          <p class="small text-secondary-ink mb-0">Keeps weekly demos, release schedules, and team handovers running smoothly.</p>
        </div>
      </div>
    </div>

    <div class="p-4 bg-butter border border-subtle">
      <h2 class="h5 mb-3">Legal Entity &amp; Workspaces</h2>
      <div class="row g-3 small">
        <div class="col-md-4"><strong class="d-block">Legal Entity</strong>PT Rose Corp Creative, officially registered &amp; VAT-active for B2B contracts.</div>
        <div class="col-md-4"><strong class="d-block">Security Standards</strong>Full NDA confidentiality, baseline OWASP audits, and separated test environments.</div>
        <div class="col-md-4"><strong class="d-block">Physical Studios</strong>Jl. Progo No. 28, Bandung &amp; Kemang Meeting Room, South Jakarta.</div>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: LEADERSHIP & LEGALITAS ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/services.html',
    title: 'Our Services',
    description: 'The six core services of Rose Corp Studio: workflow automation, design systems, internal web apps, client portals, performance audits, and retainers.',
    navActive: 'services',
    banner: [
      'Rose Corp Studio Services',
      'Designed for teams that want tidy, fast-to-adopt systems they can maintain themselves.',
      [{ label: 'Services' }],
    ],
    body: `${hydrate(readPart('sections/05-core-services.html'), '../')}
<!-- ===== START SECTION: SECTORS SERVED ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <span class="eyebrow">Industries We Serve</span>
    <h2 class="h3 mb-4">The teams we work best with</h2>
    <div class="row g-3">
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-rose border border-subtle h-100"><h3 class="h6 mb-1">Healthcare &amp; Insurance</h3><p class="small mb-0">Claims document triage, clinic portals, and daily operational recaps.</p></div></div>
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-seafoam border border-subtle h-100"><h3 class="h6 mb-1">Financial Services &amp; B2B</h3><p class="small mb-0">Corporate customer portals, audit dashboards, and unified design systems.</p></div></div>
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-butter border border-subtle h-100"><h3 class="h6 mb-1">Logistics &amp; Distribution</h3><p class="small mb-0">Shipment status tracking, digital delivery notes, and invoice consolidation.</p></div></div>
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-surface-muted border border-subtle h-100"><h3 class="h6 mb-1">Media &amp; Publishing</h3><p class="small mb-0">Partner catalogs, royalty portals, and blazing-fast editorial sites.</p></div></div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: SECTORS SERVED ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/service-detail.html',
    title: 'Workflow Automation & Documents',
    description: 'Workflow and document automation in detail: the problems we solve, deliverables, and technical FAQ.',
    navActive: 'services',
    banner: [
      'Workflow Automation & Documents',
      'Turning piles of PDFs, emails, and manual spreadsheets into calm, traceable approval flows.',
      [
        { label: 'Services', href: './services.html' },
        { label: 'Workflow Automation' },
      ],
    ],
    body: `
<!-- ===== START SECTION: SERVICE DETAIL ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-8">
        <span class="eyebrow">Service Overview</span>
        <h2 class="h2 mb-3">Measured automation, with human control kept in your hands.</h2>
        <p class="text-secondary-ink mb-4">
          Many automation projects fail because they try to replace the whole team at once. We work the other way around: we map the most repetitive steps—invoice number extraction, amount checks, approval routing—then give your staff a one-click review screen.
        </p>

        <h3 class="h5 mb-3">The Daily Problems We Clear</h3>
        <ul class="text-secondary-ink d-grid gap-2 mb-4">
          <li>Typos when moving numbers from bill PDFs or client forms into spreadsheets.</li>
          <li>Approval documents buried in chat groups, so nobody can tell who is holding up the process.</li>
          <li>Difficulty tracing change history when the monthly audit arrives.</li>
        </ul>

        <h3 id="design-system" class="h5 mb-3">What You Receive (Deliverables)</h3>
        <div class="row g-3 mb-5">
          <div class="col-md-6"><div class="p-3 bg-rose border border-subtle h-100"><strong class="d-block small mb-1">1. Flow Map &amp; Data Schema</strong><span class="small">Documented inputs, validation rules, and edge-case escalation points.</span></div></div>
          <div class="col-md-6"><div class="p-3 bg-seafoam border border-subtle h-100"><strong class="d-block small mb-1">2. Compact Review Screen</strong><span class="small">A fast review interface highlighting the original source document.</span></div></div>
          <div class="col-md-6"><div class="p-3 bg-butter border border-subtle h-100"><strong class="d-block small mb-1">3. Complete Audit Log</strong><span class="small">Every approval and edit records its time and author.</span></div></div>
          <div class="col-md-6" id="web-app"><div class="p-3 bg-surface-muted border border-subtle h-100"><strong class="d-block small mb-1">4. Repository Handover</strong><span class="small">Clean code, an operations manual, and internal team training.</span></div></div>
        </div>

        <h3 class="h5 mb-3">Service FAQ</h3>
        <div class="accordion" id="serviceFaq">
          <div class="accordion-item">
            <h4 class="accordion-header" id="sfaq1">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#sfaq1Body" aria-expanded="true" aria-controls="sfaq1Body">
                How long until our team can try the first version?
              </button>
            </h4>
            <div id="sfaq1Body" class="accordion-collapse collapse show" aria-labelledby="sfaq1" data-bs-parent="#serviceFaq">
              <div class="accordion-body small text-secondary-ink">
                The workflow prototype is usually ready to try within 10 working days, and the first production version ships in week 4 to 6.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h4 class="accordion-header" id="sfaq2">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#sfaq2Body" aria-expanded="false" aria-controls="sfaq2Body">
                Can the system run on our own company servers?
              </button>
            </h4>
            <div id="sfaq2Body" class="accordion-collapse collapse" aria-labelledby="sfaq2" data-bs-parent="#serviceFaq">
              <div class="accordion-body small text-secondary-ink">
                Yes. Most of our B2B clients deploy on their own VPS or private cloud to keep document data secure.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <aside class="card card-corporate p-4 bg-butter sticky-top" style="top: 6rem;">
          <h3 class="h5 mb-2">Start With a 2-Day Audit</h3>
          <p class="small mb-3">Bring the most exhausting document flow in your office. We will map the potential time savings before you decide to build.</p>
          <a href="./contact.html" class="btn btn-primary w-100 mb-3">Schedule a System Audit</a>
          <div class="border-top border-subtle pt-3 small d-grid gap-2">
            <div><strong>Estimated Duration:</strong> 4&ndash;6 weeks / phase</div>
            <div><strong>Ownership:</strong> 100% client source code</div>
            <div><strong>Contact:</strong> +62 22 8765 4321</div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: SERVICE DETAIL ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/projects.html',
    title: 'Portfolio & Case Studies',
    description: 'Case studies in automation, design systems, internal web apps, and client portals by Rose Corp Studio.',
    navActive: 'projects',
    banner: [
      'Portfolio & Case Studies',
      'Pick a category below to see the projects closest to your team\'s needs.',
      [{ label: 'Portfolio' }],
    ],
    body: `
<!-- ===== START SECTION: FILTERABLE PROJECTS GRID ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter project categories">
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn is-active" data-filter-btn="all" aria-pressed="true">All</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="otomasi" aria-pressed="false">Automation</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="desain" aria-pressed="false">Design Systems</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="webapp" aria-pressed="false">Web App</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="portal" aria-pressed="false">Client Portals</button>
      </div>
      <div class="small text-secondary-ink" data-project-count aria-live="polite">Showing 6 case studies</div>
    </div>

    <div class="row g-4">
      <div class="col-md-6 col-lg-4" data-project-item="otomasi">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-rose p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">AUTOMATION &middot; 2025</span><span class="rw-pill bg-cream">-68% Time</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Binar Medika Insurance Claims Triage Desk</h2>
            <p class="small text-secondary-ink mb-4">Automatic claims file extraction with a one-click approval screen for medical analysts.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">View Case Study &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="desain">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-butter p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">DESIGN &middot; 2025</span><span class="rw-pill bg-cream">42 Components</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Design Systems &amp; Customer Portal for Kala Finance</h2>
            <p class="small text-secondary-ink mb-4">Unifying three corporate web apps into a single WCAG AA+ token library.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">View Case Study &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="webapp">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-seafoam p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">WEB APP &middot; 2024</span><span class="rw-pill bg-cream">4x Faster</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Fleet &amp; Billing Dashboard for Raya Logistics</h2>
            <p class="small text-secondary-ink mb-4">A daily shipment status board replacing 14 separate spreadsheets.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">View Case Study &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="portal">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-rose p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">PORTAL &middot; 2024</span><span class="rw-pill bg-cream">-41% Tickets</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Partner Catalog &amp; Royalties for Sora Publishing</h2>
            <p class="small text-secondary-ink mb-4">Self-service stock checks and sales report downloads for 240 partner stores.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">View Case Study &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="otomasi">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-butter p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">AUTOMATION &middot; 2024</span><span class="rw-pill bg-cream">Zero Discrepancy</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Supplier Invoice Reconciliation for Kerta Distribution</h2>
            <p class="small text-secondary-ink mb-4">Automatic matching of POs, delivery notes, and supplier bills across 6 warehouses.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">View Case Study &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="desain">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-seafoam p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">DESIGN &middot; 2023</span><span class="rw-pill bg-cream">0.5s Load</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Corporate Site Overhaul &amp; Editorial Kit for Aruna</h2>
            <p class="small text-secondary-ink mb-4">A 14-page modular Bootstrap 5 template with page weight under 80 KB.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">View Case Study &rarr;</a>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: FILTERABLE PROJECTS GRID ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/project-detail.html',
    title: 'Case Study: Binar Medika Claims Triage Desk',
    description: 'Case study detail for the Binar Medika health insurance claims triage desk: challenge, approach, and results.',
    navActive: 'projects',
    banner: [
      'Binar Medika Insurance Claims Triage Desk',
      'Cutting claims document sorting time by 68% while keeping the medical analyst review.',
      [
        { label: 'Portfolio', href: './projects.html' },
        { label: 'Binar Medika' },
      ],
    ],
    body: `
<!-- ===== START SECTION: PROJECT CASE STUDY DETAIL ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-3 mb-5">
      <div class="col-6 col-lg-3"><div class="p-3 bg-rose border border-subtle"><div class="small">Client</div><div class="fw-bold small">Binar Medika</div></div></div>
      <div class="col-6 col-lg-3"><div class="p-3 bg-butter border border-subtle"><div class="small">Sector</div><div class="fw-bold small">Healthcare &amp; Claims</div></div></div>
      <div class="col-6 col-lg-3"><div class="p-3 bg-seafoam border border-subtle"><div class="small">Duration</div><div class="fw-bold small">6 Weeks (2025)</div></div></div>
      <div class="col-6 col-lg-3"><div class="p-3 bg-surface-muted border border-subtle"><div class="small">Scope</div><div class="fw-bold small">Automation &amp; Internal UI</div></div></div>
    </div>

    <div class="row g-5">
      <div class="col-lg-8">
        <h2 class="h4 mb-2">The Challenge</h2>
        <p class="text-secondary-ink mb-4">
          More than 450 claim files arrive daily as scanned PDFs and photos of receipts in every format imaginable. Medical analysts spent more than half their working hours just copying policy numbers and checking attachment completeness before they could assess the medical content.
        </p>

        <h2 class="h4 mb-2">Our Approach</h2>
        <p class="text-secondary-ink mb-4">
          We built a web-based triage desk with validated schema extraction. Any ambiguous field is automatically flagged butter-yellow so analysts see the original page snippet on the right side of the screen without flipping back and forth through the file.
        </p>

        <h2 class="h4 mb-3">Measured Results</h2>
        <div class="row g-3 mb-5">
          <div class="col-sm-4"><div class="p-3 bg-rose border border-subtle"><div class="h3 mb-1">-68%</div><div class="small">Triage time per claims file</div></div></div>
          <div class="col-sm-4"><div class="p-3 bg-butter border border-subtle"><div class="h3 mb-1">99.4%</div><div class="small">Policy number matching accuracy</div></div></div>
          <div class="col-sm-4"><div class="p-3 bg-seafoam border border-subtle"><div class="h3 mb-1">0 Jam</div><div class="small">End-of-month recap overtime</div></div></div>
        </div>

        <h2 class="h4 mb-3">Interface Gallery</h2>
        <div class="row g-3">
          <div class="col-md-6">
            <figure class="visual-frame mb-0">
              <svg viewBox="0 0 420 260" role="img" aria-label="Mockup of the Binar Medika claims queue list screen">
                <rect width="420" height="260" fill="#bce0d5" />
                <rect x="0" y="0" width="420" height="26" fill="#231f20" />
                <circle cx="14" cy="13" r="4" fill="#f7c6d0" />
                <circle cx="28" cy="13" r="4" fill="#f6e2a1" />
                <rect x="20" y="42" width="120" height="196" fill="#faf6f0" stroke="#231f20" />
                <rect x="154" y="42" width="246" height="52" fill="#f7c6d0" stroke="#231f20" />
                <rect x="154" y="108" width="246" height="130" fill="#faf6f0" stroke="#231f20" />
                <text x="168" y="73" fill="#231f20" font-family="monospace" font-size="11">SCREEN 01: TRIAGE QUEUE</text>
              </svg>
            </figure>
          </div>
          <div class="col-md-6">
            <figure class="visual-frame visual-frame-seafoam mb-0">
              <svg viewBox="0 0 420 260" role="img" aria-label="Mockup of the side-by-side verification screen with the original document">
                <rect width="420" height="260" fill="#f7c6d0" />
                <rect x="0" y="0" width="420" height="26" fill="#231f20" />
                <circle cx="14" cy="13" r="4" fill="#bce0d5" />
                <circle cx="28" cy="13" r="4" fill="#f6e2a1" />
                <rect x="20" y="42" width="184" height="196" fill="#faf6f0" stroke="#231f20" />
                <rect x="216" y="42" width="184" height="196" fill="#f6e2a1" stroke="#231f20" />
                <text x="34" y="74" fill="#231f20" font-family="monospace" font-size="11">SCREEN 02: ONE-CLICK VERIFICATION</text>
              </svg>
            </figure>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <aside class="card card-corporate p-4 bg-surface-muted">
          <h3 class="h6 text-uppercase text-accent mb-3">Architecture Summary</h3>
          <ul class="small text-secondary-ink d-grid gap-2 ps-3 mb-4">
            <li>Modular Bootstrap 5 interface with no heavy framework</li>
            <li>Strict schema validation before entering the core database</li>
            <li>Complete audit trail for internal compliance</li>
            <li>Full handover to the Binar Medika IT team</li>
          </ul>
          <a href="./contact.html" class="btn btn-primary w-100">Discuss a Similar Project</a>
        </aside>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: PROJECT CASE STUDY DETAIL ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/blog.html',
    title: 'Studio Journal',
    description: 'Field notes from Rose Corp Studio on design systems, humane automation, and web performance.',
    navActive: 'blog',
    banner: [
      'Studio Journal',
      'Short essays from real work—on design systems, sane automation, and code that lasts.',
      [{ label: 'Journal' }],
    ],
    body: `
<!-- ===== START SECTION: BLOG LIST WITH SEARCH & CATEGORY FILTER ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-3 align-items-center mb-4">
      <div class="col-lg-7">
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter journal categories">
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn is-active" data-blog-cat="all" aria-pressed="true">All</button>
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-blog-cat="desain" aria-pressed="false">Design Systems</button>
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-blog-cat="otomasi" aria-pressed="false">Automation</button>
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-blog-cat="performa" aria-pressed="false">Web Performance</button>
        </div>
      </div>
      <div class="col-lg-5">
        <label for="blogSearchInput" class="visually-hidden">Search articles</label>
        <input id="blogSearchInput" type="search" class="form-control" placeholder="Search topics (e.g. palette, automation, 100 KB)..." data-blog-search />
      </div>
    </div>

    <div class="row g-4">
      <div class="col-md-4" data-blog-item="desain">
        <article class="card card-corporate h-100 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small text-secondary-ink mb-3">
            <span class="rw-pill rw-pill-rose">Design Systems</span>
            <time datetime="2026-11-24">24 Nov 2026</time>
          </div>
          <h2 class="h5 mb-2"><a href="./post-detail.html" class="text-decoration-none">Why Five Solid Colors Often Beat Gradient Palettes</a></h2>
          <p class="small text-secondary-ink mb-4">Our notes from rebuilding a customer portal interface with five strict tokens—faster to read, easier to maintain.</p>
          <a href="./post-detail.html" class="mt-auto small fw-semibold">Read Article &rarr;</a>
        </article>
      </div>

      <div class="col-md-4" data-blog-item="otomasi">
        <article class="card card-corporate h-100 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small text-secondary-ink mb-3">
            <span class="rw-pill rw-pill-seafoam">Automation</span>
            <time datetime="2026-11-10">10 Nov 2026</time>
          </div>
          <h2 class="h5 mb-2"><a href="./post-detail.html" class="text-decoration-none">Where Human Approval Points Must Remain in Automation</a></h2>
          <p class="small text-secondary-ink mb-4">Automating 100% of a financial process sounds great in a presentation, but it almost always breaks on edge cases.</p>
          <a href="./post-detail.html" class="mt-auto small fw-semibold">Read Article &rarr;</a>
        </article>
      </div>

      <div class="col-md-4" data-blog-item="performa">
        <article class="card card-corporate h-100 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small text-secondary-ink mb-3">
            <span class="rw-pill">Web Performance</span>
            <time datetime="2026-10-29">29 Oct 2026</time>
          </div>
          <h2 class="h5 mb-2"><a href="./post-detail.html" class="text-decoration-none">Trimming a Company Profile Page Under 100 KB</a></h2>
          <p class="small text-secondary-ink mb-4">How we combine modular Bootstrap 5, custom SVG, and vanilla JS so the site opens instantly on phones.</p>
          <a href="./post-detail.html" class="mt-auto small fw-semibold">Read Article &rarr;</a>
        </article>
      </div>
    </div>

    <div class="alert bg-butter border border-subtle rounded-0 mt-4 d-none" data-blog-empty>
      No entries match that keyword yet.
    </div>

    <nav aria-label="Journal page navigation" class="mt-5">
      <ul class="pagination justify-content-center mb-0">
        <li class="page-item disabled"><span class="page-link">Previous</span></li>
        <li class="page-item active" aria-current="page"><span class="page-link">1</span></li>
        <li class="page-item"><a class="page-link" href="./blog.html">2</a></li>
        <li class="page-item"><a class="page-link" href="./blog.html">Next</a></li>
      </ul>
    </nav>
  </div>
</section>
<!-- ===== END SECTION: BLOG LIST ===== -->`,
  },
  {
    file: 'pages/post-detail.html',
    title: 'Why Five Solid Colors Beat Gradients',
    description: 'A studio essay on 5-token solid color discipline for corporate interfaces with character and accessibility.',
    navActive: 'blog',
    banner: [
      'Why Five Solid Colors Often Beat Gradient Palettes',
      'Published November 24, 2026 · Category: Design Systems · 4 min read',
      [
        { label: 'Journal', href: './blog.html' },
        { label: 'Article Detail' },
      ],
    ],
    body: `
<!-- ===== START SECTION: POST DETAIL ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <article class="col-lg-8 prose-legal">
        <p class="lead fs-6 text-dark">
          Open ten tech sites at random today and half of them use dark backgrounds with blue-purple gradients that are nearly indistinguishable from each other. Once everyone uses the same effect, the effect stops having character.
        </p>
        <h2>1. Color Constraints Force Hierarchy to Work</h2>
        <p>With only five tokens—cream for paper, charcoal for ink, rose for the primary accent, seafoam for balance, and butter for highlights—every visual decision has a clear reason. Contrast is measurable and readers grasp the page structure quickly.</p>
        <h2>2. Easier for Internal Teams to Maintain</h2>
        <p>When every color is locked to <code>:root</code> variables in a single <code>theme.css</code> file, a rebrand no longer means hunting hundreds of lines of shadow and gradient code scattered across dozens of components.</p>
        <h2>3. High Contrast Without Compromise</h2>
        <p>Solid colors make WCAG AA+ contrast testing deterministic. Charcoal text <code>#231f20</code> on rose <code>#f7c6d0</code> or cream <code>#faf6f0</code> stays sharp on old laptop screens and on phones in direct sunlight.</p>

        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 py-3 my-4 border-top border-bottom border-subtle">
          <div class="small fw-semibold">Share this note:</div>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="btn btn-sm btn-outline-primary" data-copy-url>Copy Link</button>
            <span class="small text-secondary-ink" data-copy-url-status aria-live="polite"></span>
          </div>
        </div>

        <div class="p-4 bg-seafoam border border-subtle d-flex gap-3 align-items-start">
          <div class="brand-mark flex-shrink-0" aria-hidden="true">AN</div>
          <div>
            <div class="fw-bold small">Anisa Nurlaila</div>
            <div class="small text-accent mb-1">Co-Founder &amp; Design Director — Studio Rose Corp</div>
            <p class="small mb-0">Writes about practical design systems, typographic readability, and the working bridge between designers and frontend engineers.</p>
          </div>
        </div>
      </article>

      <aside class="col-lg-4">
        <div class="card card-corporate p-4 mb-4">
          <h2 class="h6 text-uppercase text-accent mb-3">Related Reading</h2>
          <ul class="list-unstyled d-grid gap-3 small mb-0">
            <li class="pb-3 border-bottom border-subtle">
              <a href="./post-detail.html" class="fw-semibold text-decoration-none d-block mb-1">Where Human Approval Points Must Remain in Automation</a>
              <span class="text-secondary-ink">10 Nov 2026 &middot; Automation</span>
            </li>
            <li>
              <a href="./post-detail.html" class="fw-semibold text-decoration-none d-block mb-1">Trimming a Company Profile Page Under 100 KB</a>
              <span class="text-secondary-ink">29 Oct 2026 &middot; Web Performance</span>
            </li>
          </ul>
        </div>
        <div class="card card-corporate p-4 bg-butter">
          <h2 class="h6 mb-2">Want to Tidy Up Your Design System?</h2>
          <p class="small mb-3">We can start with an audit of the busiest single page in your product.</p>
          <a href="./contact.html" class="btn btn-primary btn-sm">Contact Studio</a>
        </div>
      </aside>
    </div>
  </div>
</section>
<!-- ===== END SECTION: POST DETAIL ===== -->`,
  },
  {
    file: 'pages/contact.html',
    title: 'Contact Us',
    description: 'Consultation form, Bandung and Jakarta studio addresses, and a responsive 16:9 map slot for Rose Corp Studio.',
    navActive: '',
    banner: [
      'Start a Conversation With Us',
      'Tell us the problem you want cleared. You do not need a perfect specification document to begin.',
      [{ label: 'Contact' }],
    ],
    body: `
<!-- ===== START SECTION: CONTACT FORM & INFO ===== -->
<section id="contact-form" class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-7">
        <span class="eyebrow">Discussion Form</span>
        <h2 class="h3 mb-3">Send a Short Outline of Your Project</h2>
        <form class="row g-3 needs-validation" novalidate data-validate-form>
          <div class="col-md-6">
            <label for="cName" class="form-label small fw-semibold">Full Name *</label>
            <input type="text" class="form-control" id="cName" placeholder="Your name" required />
          </div>
          <div class="col-md-6">
            <label for="cEmail" class="form-label small fw-semibold">Work Email *</label>
            <input type="email" class="form-control" id="cEmail" placeholder="name@company.com" required />
          </div>
          <div class="col-md-6">
            <label for="cCompany" class="form-label small fw-semibold">Company / Organization *</label>
            <input type="text" class="form-control" id="cCompany" placeholder="Company name" required />
          </div>
          <div class="col-md-6">
            <label for="cService" class="form-label small fw-semibold">Topic / Service *</label>
            <select id="cService" class="form-select" required>
              <option value="">Select a topic...</option>
              <option>Workflow Automation &amp; Documents</option>
              <option>Design Systems &amp; Product UI</option>
              <option>Internal Web Applications</option>
              <option>Client Portals &amp; Data Dashboards</option>
              <option>Performance &amp; Accessibility Audits</option>
            </select>
          </div>
          <div class="col-12">
            <label for="cMessage" class="form-label small fw-semibold">Describe Your Bottleneck or Goal *</label>
            <textarea id="cMessage" class="form-control" rows="5" placeholder="e.g. our team needs a new client portal or wants to tidy up the document approval flow..." required></textarea>
          </div>
          <div class="col-12">
            <button type="submit" class="btn btn-primary px-4 py-2">Send Message</button>
            <div data-form-feedback aria-live="polite"></div>
          </div>
        </form>
      </div>

      <div class="col-lg-5">
        <div class="d-grid gap-3 mb-4">
          <div class="p-4 bg-rose border border-subtle">
            <h3 class="h6 mb-1">Main Studio — Bandung</h3>
            <p class="small mb-2">Jl. Progo No. 28, Kel. Citarum, Kec. Bandung Wetan, Bandung 40115</p>
            <div class="small"><strong>Phone:</strong> +62 22 8765 4321 &middot; <strong>Email:</strong> hello@rosecorp.example</div>
          </div>
          <div class="p-4 bg-seafoam border border-subtle">
            <h3 class="h6 mb-1">Jakarta Meeting Room</h3>
            <p class="small mb-0">Kemang Raya No. 44, South Jakarta (by appointment only).</p>
          </div>
        </div>

        <div class="ratio ratio-16x9 border border-subtle bg-butter">
          <div class="d-flex flex-column justify-content-center align-items-center text-center p-4">
            <span class="rw-pill bg-cream mb-2">RATIO 16:9 MAP EMBED SLOT</span>
            <p class="small fw-semibold mb-1">Jl. Progo No. 28, Bandung</p>
            <p class="small text-secondary-ink mb-0">Drop your Google Maps <code>&lt;iframe&gt;</code> tag into this block at production release.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: CONTACT FORM & INFO ===== -->`,
  },
  {
    file: 'pages/careers.html',
    title: 'Careers',
    description: 'Work culture, team benefits, and open roles at Rose Corp Studio.',
    navActive: 'careers',
    banner: [
      'Join Our Desks',
      'Sane working hours, long focus blocks without meeting overload, and work standards you can be proud of.',
      [{ label: 'Careers' }],
    ],
    body: `
<!-- ===== START SECTION: CAREERS CULTURE & OPEN ROLES ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-4 mb-5">
      <div class="col-md-4"><div class="p-4 bg-rose border border-subtle h-100"><h2 class="h6 mb-2">Minimal Meetings</h2><p class="small mb-0">Written discussion comes first so you get a full 4-hour focus block every day.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-seafoam border border-subtle h-100"><h2 class="h6 mb-2">Learning Budget</h2><p class="small mb-0">An annual allowance for technical books, chosen courses, and ergonomic gear.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-butter border border-subtle h-100"><h2 class="h6 mb-2">Hybrid Work</h2><p class="small mb-0">Three days at the Bandung/Jakarta studio for collaboration, two days working from anywhere.</p></div></div>
    </div>

    <h2 class="h3 mb-3">Open Roles</h2>
    <div class="accordion" id="careersAccordion">
      <div class="accordion-item">
        <h3 class="accordion-header" id="role1">
          <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#role1Body" aria-expanded="true" aria-controls="role1Body">
            Frontend Design Engineer (Bootstrap 5 / CSS Systems) — Bandung · Hybrid
          </button>
        </h3>
        <div id="role1Body" class="accordion-collapse collapse show" aria-labelledby="role1" data-bs-parent="#careersAccordion">
          <div class="accordion-body small text-secondary-ink">
            <p class="mb-2">Translate DESIGN.md specs into modular, fast, keyboard-friendly web interfaces.</p>
            <ul class="mb-3">
              <li>Comfortable writing semantic HTML, CSS custom properties, and vanilla JS without excessive dependencies.</li>
              <li>Sensitive to typographic rhythm, color contrast, and detail from a 320px screen up to 1440px.</li>
            </ul>
            <a href="./contact.html" class="btn btn-sm btn-primary">Send Portfolio via Contact</a>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h3 class="accordion-header" id="role2">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#role2Body" aria-expanded="false" aria-controls="role2Body">
            Backend Workflow Engineer (PHP 8.4 / Node.js) — Jakarta · Hybrid
          </button>
        </h3>
        <div id="role2Body" class="accordion-collapse collapse" aria-labelledby="role2" data-bs-parent="#careersAccordion">
          <div class="accordion-body small text-secondary-ink">
            <p class="mb-2">Build document process queues, B2B API integrations, and reliable audit-log systems.</p>
            <ul class="mb-3">
              <li>At least 3 years of experience building tested production applications.</li>
              <li>Used to writing concise API docs and automated tests.</li>
            </ul>
            <a href="./contact.html" class="btn btn-sm btn-primary">Send Portfolio via Contact</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: CAREERS ===== -->`,
  },
  {
    file: 'pages/faq.html',
    title: 'Frequently Asked Questions (FAQ)',
    description: 'Concise answers about how we work, cost estimates, and code handover at Rose Corp Studio.',
    navActive: '',
    banner: [
      'Frequently Asked Questions',
      'Straight answers, no runaround, about how we work.',
      [{ label: 'FAQ' }],
    ],
    body: `
<!-- ===== START SECTION: GROUPED FAQ ACCORDIONS ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-6">
        <h2 class="h4 mb-3">01. Process &amp; Timeline</h2>
        <div class="accordion" id="faqGroup1">
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq1">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#fq1b" aria-expanded="true" aria-controls="fq1b">
                Can we commission design and code together?
              </button>
            </h3>
            <div id="fq1b" class="accordion-collapse collapse show" aria-labelledby="fq1" data-bs-parent="#faqGroup1">
              <div class="accordion-body small text-secondary-ink">
                Yes—in fact we recommend it. With one team owning both design and implementation, no detail gets lost along the way.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq2">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fq2b" aria-expanded="false" aria-controls="fq2b">
                How do we monitor project progress?
              </button>
            </h3>
            <div id="fq2b" class="accordion-collapse collapse" aria-labelledby="fq2" data-bs-parent="#faqGroup1">
              <div class="accordion-body small text-secondary-ink">
                Every Friday we send a live preview link with a five-line summary: what shipped, what was tested, and what next week focuses on.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <h2 class="h4 mb-3">02. Code Ownership &amp; Support</h2>
        <div class="accordion" id="faqGroup2">
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq3">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#fq3b" aria-expanded="true" aria-controls="fq3b">
                Who owns the copyright to the design and code once the project is done?
              </button>
            </h3>
            <div id="fq3b" class="accordion-collapse collapse show" aria-labelledby="fq3" data-bs-parent="#faqGroup2">
              <div class="accordion-body small text-secondary-ink">
                It is fully yours. The entire Git repository, DESIGN.md files, and assets are handed over with no hidden subscription fees.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq4">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fq4b" aria-expanded="false" aria-controls="fq4b">
                Is there a fix warranty after the site launches?
              </button>
            </h3>
            <div id="fq4b" class="accordion-collapse collapse" aria-labelledby="fq4" data-bs-parent="#faqGroup2">
              <div class="accordion-body small text-secondary-ink">
                Yes. Every production release includes a full 60-day bug-fix warranty, plus an optional monthly retainer if you want ongoing support.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: GROUPED FAQ ACCORDIONS ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/404.html',
    title: 'Page Not Found (404)',
    description: 'The page you opened is not available on the Rose Corp Studio site.',
    navActive: '',
    banner: null,
    body: `
<!-- ===== START SECTION: 404 ERROR ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container py-5 text-center">
    <div class="mx-auto p-5 bg-rose border border-subtle" style="max-width: 36rem; box-shadow: 6px 6px 0 var(--ink);">
      <span class="eyebrow bg-cream">Error 404</span>
      <h1 class="display-4 fw-bold mb-3">Page Not Found</h1>
      <p class="mb-4">
        The link you followed may have changed address or been moved. Head back home or straight to our contact page.
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-3">
        <a href="../index.html" class="btn btn-outline-primary bg-cream px-4">Back to Home</a>
        <a href="./contact.html" class="btn btn-primary px-4">Hubungi Studio</a>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: 404 ERROR ===== -->`,
  },
  {
    file: 'pages/privacy-policy.html',
    title: 'Privacy Policy',
    description: 'How Rose Corp Studio handles contact data and visitor information.',
    navActive: '',
    banner: [
      'Privacy Policy',
      'Last updated: December 1, 2026',
      [{ label: 'Privacy Policy' }],
    ],
    body: `
<!-- ===== START SECTION: LEGAL PRIVACY POLICY (max-width: 72ch) ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <article class="prose-legal">
      <p>Rose Corp Studio only collects information you send us yourself when contacting us, subscribing to monthly notes, or applying for an open role.</p>
      <h2>1. Data We Store</h2>
      <p>This includes your name, work email address, organization name, and the project-needs summary you enter in the contact form.</p>
      <h2>2. Purpose of Use</h2>
      <ul>
        <li>Responding to system audit requests and preparing project estimates.</li>
        <li>Sending studio monthly notes only if you subscribe voluntarily.</li>
        <li>Processing job applications from candidates who apply.</li>
      </ul>
      <h2>3. No Data Selling</h2>
      <p>We do not install invasive third-party trackers and never sell client contact lists to anyone.</p>
      <h2>4. Data Deletion Requests</h2>
      <p>You can request a copy or deletion of your contact data at any time by emailing <strong>hello@rosecorp.example</strong>.</p>
    </article>
  </div>
</section>
<!-- ===== END SECTION: LEGAL PRIVACY POLICY ===== -->`,
  },
  {
    file: 'pages/terms.html',
    title: 'Terms & Conditions',
    description: 'Terms of use for the official Rose Corp Studio website.',
    navActive: '',
    banner: [
      'Terms & Conditions',
      'Last updated: December 1, 2026',
      [{ label: 'Terms & Conditions' }],
    ],
    body: `
<!-- ===== START SECTION: LEGAL TERMS (max-width: 72ch) ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <article class="prose-legal">
      <p>The following terms govern use of the public Rose Corp Studio website.</p>
      <h2>1. Scope of Information</h2>
      <p>All time estimates, case studies, and component examples on this site are general illustrations. Project schedules, costs, and intellectual property rights are officially set in a written engagement agreement.</p>
      <h2>2. Site Material Copyright</h2>
      <p>Journal writing, vector illustrations, and the layout of this site are the work of Rose Corp Studio and may not be republished commercially without written permission.</p>
      <h2>3. Updates to These Terms</h2>
      <p>We may update this page from time to time as studio services evolve, with the update date always shown clearly at the top.</p>
    </article>
  </div>
</section>
<!-- ===== END SECTION: LEGAL TERMS ===== -->`,
  },
];

for (const page of PAGES) {
  const bannerHtml = page.banner ? renderBanner('../', ...page.banner) : '';
  const mainHtml = `${bannerHtml}\n${page.body}`;
  fs.writeFileSync(
    path.join(__dirname, page.file),
    renderDocument({
      title: page.title,
      description: page.description,
      root: '../',
      navActive: page.navActive,
      mainHtml,
    })
  );
}

console.log(`Built rose-company-profile: index.html + ${PAGES.length} inner pages.`);
