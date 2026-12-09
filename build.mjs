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
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Studio Rose Corp</title>
  <meta name="description" content="${description}" />
  <link rel="stylesheet" href="${root}assets/vendor/bootstrap.min.css" />
  <link rel="stylesheet" href="${root}assets/css/theme.css" />
</head>
<body>
  <a class="skip-link" href="#main-content">Lewati ke konten utama</a>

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
      'Studio Rose Corp — Rekayasa produk digital, sistem desain editorial, dan otomasi alur kerja untuk tim operasional.',
    root: './',
    navActive: 'home',
    mainHtml: homeSectionsHtml,
  })
);

/* 2. Inner Pages (13 pages/*.html) */
const PAGES = [
  {
    file: 'pages/about.html',
    title: 'About Kami',
    description: 'Cerita berdirinya Studio Rose Corp, visi misi, jajaran tim inti, dan prinsip kerja studio.',
    navActive: 'about',
    banner: [
      'About Studio Rose Corp',
      'Kecil secara sengaja, teliti di detail desain, dan tegas di kualitas kode sejak 2019.',
      [{ label: 'About Kami' }],
    ],
    body: `
<!-- ===== START SECTION: COMPANY STORY & MILESTONE TIMELINE ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-6">
        <span class="eyebrow">Cerita Kami</span>
        <h2 class="h2 mb-3">Berawal dari rasa gemas melihat aplikasi kantor yang sulit dipakai.</h2>
        <p class="text-secondary-ink">
          Pada 2019 di Bandung, tiga desainer antarmuka dan dua programmer backend sepakat membangun studio kecil yang menolak kompromi klasik: desain cantik tapi lambat, atau sistem cepat tapi bikin pengguna pusing.
        </p>
        <p class="text-secondary-ink mb-0">
          Hari ini kami beranggotakan 18 praktisi senior lintas Bandung dan Jakarta. Kami sengaja menjaga ukuran tim tetap ramping supaya setiap proyek ditangani langsung oleh orang yang benar-benar mengerjakan kodenya.
        </p>
      </div>
      <div class="col-lg-6">
        <h3 class="h5 mb-3">Jejak Perjalanan</h3>
        <div class="border-start border-2 border-subtle ps-4 d-grid gap-3">
          <div>
            <span class="rw-pill rw-pill-rose mb-1">2019</span>
            <h4 class="h6 mb-1">Studio Pertama di Jalan Progo, Bandung</h4>
            <p class="small text-secondary-ink mb-0">Memulai layanan sistem desain dan antarmuka web ringan bagi perusahaan rintisan lokal.</p>
          </div>
          <div>
            <span class="rw-pill rw-pill-seafoam mb-1">2021</span>
            <h4 class="h6 mb-1">Divisi Workflow Automation &amp; Dokumen</h4>
            <p class="small text-secondary-ink mb-0">Membantu perusahaan layanan kesehatan dan logistik memangkas input data berulang.</p>
          </div>
          <div>
            <span class="rw-pill mb-1">2023</span>
            <h4 class="h6 mb-1">Studio Kolaborasi Jakarta &amp; 50+ Sistem Aktif</h4>
            <p class="small text-secondary-ink mb-0">Membuka ruang temu klien di Jakarta Selatan sekaligus merilis standar audit WCAG internal.</p>
          </div>
          <div>
            <span class="rw-pill rw-pill-rose mb-1">2026</span>
            <h4 class="h6 mb-1">84+ Portal &amp; Design Systems Terpasang</h4>
            <p class="small text-secondary-ink mb-0">93% klien melanjutkan kerja sama ke tahap pengembangan fase berikutnya.</p>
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
          <span class="eyebrow bg-cream">Visi</span>
          <h2 class="h4 mb-2">Menjadikan Perangkat Lunak Kerja Sehari-hari Terasa Manusiawi.</h2>
          <p class="small mb-0">Cepat dibuka, jelas dibaca, dan tidak membuat tim operasional kehilangan waktu karena tombol yang membingungkan.</p>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="card card-corporate h-100 p-4 bg-seafoam">
          <span class="eyebrow bg-cream">Misi</span>
          <ul class="small d-grid gap-2 ps-3 mb-0">
            <li>Merancang sistem desain yang mudah diwariskan ke tim internal klien.</li>
            <li>Membangun otomasi teruji dengan kendali manusia di setiap keputusan kritikal.</li>
            <li>Menyerahkan 100% kode sumber bersih tanpa ikatan lisensi tertutup.</li>
          </ul>
        </div>
      </div>
    </div>

    <h2 class="h4 mb-4">Tiga Pegangan Studio</h2>
    <div class="row g-4">
      <div class="col-md-4"><div class="p-4 bg-cream border border-subtle h-100"><h3 class="h6">Jujur di Awal</h3><p class="small text-secondary-ink mb-0">Kalau masalahnya selesai dalam 2 minggu, kami tidak akan membuat proposal 6 bulan.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-butter border border-subtle h-100"><h3 class="h6">Rapi di Balik Layar</h3><p class="small mb-0">Struktur berkas yang bersih sama pentingnya dengan tampilan depan yang enak dilihat.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-cream border border-subtle h-100"><h3 class="h6">Tahan Lama</h3><p class="small text-secondary-ink mb-0">Memilih standar web stabil agar aplikasi tetap mulus bertahun-tahun kemudian.</p></div></div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: VISION, MISSION & CORE VALUES ===== -->

<!-- ===== START SECTION: LEADERSHIP & LEGALITAS ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row mb-4">
      <div class="col-lg-7">
        <span class="eyebrow">Tim Inti</span>
        <h2 class="h2 mb-0">Orang-orang yang langsung memegang proyek Anda.</h2>
      </div>
    </div>
    <div class="row g-4 mb-5">
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" aria-hidden="true">AN</div>
          <h3 class="h6 mb-1">Anisa Nurlaila</h3>
          <p class="small text-accent mb-2">Co-Founder &amp; Design Director</p>
          <p class="small text-secondary-ink mb-0">Menjaga arah tipografi, token desain, dan standar keterbacaan WCAG AA+.</p>
        </div>
      </div>
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" style="background: var(--seafoam);" aria-hidden="true">BW</div>
          <h3 class="h6 mb-1">Bagas Wibowo</h3>
          <p class="small text-accent mb-2">Principal Systems Engineer</p>
          <p class="small text-secondary-ink mb-0">Arsitek pipeline otomasi dokumen, API internal, dan ketahanan backend.</p>
        </div>
      </div>
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" style="background: var(--butter);" aria-hidden="true">CK</div>
          <h3 class="h6 mb-1">Citra Kirana</h3>
          <p class="small text-accent mb-2">Lead Frontend Architect</p>
          <p class="small text-secondary-ink mb-0">Spesialis modular Bootstrap 5, komponen aksesibel, dan performa browser.</p>
        </div>
      </div>
      <div class="col-sm-6 col-lg-3">
        <div class="card card-corporate h-100 p-4">
          <div class="brand-mark mb-3" aria-hidden="true">FP</div>
          <h3 class="h6 mb-1">Fajar Pratama</h3>
          <p class="small text-accent mb-2">Delivery &amp; Client Lead</p>
          <p class="small text-secondary-ink mb-0">Memastikan demo mingguan, jadwal rilis, dan transfer tim berjalan mulus.</p>
        </div>
      </div>
    </div>

    <div class="p-4 bg-butter border border-subtle">
      <h2 class="h5 mb-3">Legalitas &amp; Ruang Kerja</h2>
      <div class="row g-3 small">
        <div class="col-md-4"><strong class="d-block">Badan Usaha</strong>PT Rose Corp Kreatif terdaftar resmi &amp; PKP aktif untuk kontrak B2B.</div>
        <div class="col-md-4"><strong class="d-block">Standar Keamanan</strong>Kerahasiaan NDA penuh, audit OWASP dasar, dan pemisahan lingkungan uji.</div>
        <div class="col-md-4"><strong class="d-block">Studio Fisik</strong>Jl. Progo No. 28 Bandung &amp; Ruang Pertemuan Kemang, Jakarta Selatan.</div>
      </div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: LEADERSHIP & LEGALITAS ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/services.html',
    title: 'Services Kami',
    description: 'Enam layanan inti Studio Rose Corp: otomasi alur kerja, sistem desain, aplikasi web internal, portal klien, audit performa, dan retainer.',
    navActive: 'services',
    banner: [
      'Services Studio Rose Corp',
      'Dirancang untuk tim yang ingin sistem rapi, cepat dipakai, dan mudah dirawat sendiri.',
      [{ label: 'Services' }],
    ],
    body: `${hydrate(readPart('sections/05-core-services.html'), '../')}
<!-- ===== START SECTION: SECTORS SERVED ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <span class="eyebrow">Cakupan Industri</span>
    <h2 class="h3 mb-4">Tim yang paling cocok bekerja bersama kami</h2>
    <div class="row g-3">
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-rose border border-subtle h-100"><h3 class="h6 mb-1">Kesehatan &amp; Asuransi</h3><p class="small mb-0">Triase dokumen klaim, portal klinik, dan rekap operasional harian.</p></div></div>
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-seafoam border border-subtle h-100"><h3 class="h6 mb-1">Jasa Keuangan &amp; B2B</h3><p class="small mb-0">Portal nasabah korporat, dasbor audit, dan sistem desain terpadu.</p></div></div>
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-butter border border-subtle h-100"><h3 class="h6 mb-1">Logistik &amp; Distribusi</h3><p class="small mb-0">Pemantauan status pengiriman, surat jalan digital, dan konsolidasi tagihan.</p></div></div>
      <div class="col-sm-6 col-lg-3"><div class="p-3 bg-surface-muted border border-subtle h-100"><h3 class="h6 mb-1">Media &amp; Penerbitan</h3><p class="small mb-0">Katalog mitra, portal royalti, dan situs editorial super cepat.</p></div></div>
    </div>
  </div>
</section>
<!-- ===== END SECTION: SECTORS SERVED ===== -->
${ctaBanner('../')}`,
  },
  {
    file: 'pages/service-detail.html',
    title: 'Workflow Automation & Dokumen',
    description: 'Detail layanan otomasi alur kerja dan dokumen: masalah yang diatasi, deliverables, dan FAQ teknis.',
    navActive: 'services',
    banner: [
      'Workflow Automation & Dokumen',
      'Mengubah tumpukan PDF, email, dan spreadsheet manual menjadi alur persetujuan yang tenang dan terlacak.',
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
        <span class="eyebrow">Ringkasan Services</span>
        <h2 class="h2 mb-3">Otomasi yang terukur, dengan kendali manusia tetap di tangan Anda.</h2>
        <p class="text-secondary-ink mb-4">
          Banyak proyek otomasi gagal karena mencoba mengganti seluruh tim sekaligus. Kami bekerja sebaliknya: memetakan langkah paling berulang—seperti ekstraksi nomor faktur, pengecekan nominal, dan routing persetujuan—lalu memberi layar tinjauan 1-klik bagi staf Anda.
        </p>

        <h3 class="h5 mb-3">Masalah Harian yang Kami Bereskan</h3>
        <ul class="text-secondary-ink d-grid gap-2 mb-4">
          <li>Salah ketik saat memindahkan angka dari PDF tagihan atau formulir klien ke spreadsheet.</li>
          <li>Dokumen persetujuan terselip di grup chat sehingga tidak jelas siapa yang sedang menahan proses.</li>
          <li>Kesulitan melacak riwayat perubahan saat audit bulanan tiba.</li>
        </ul>

        <h3 id="design-system" class="h5 mb-3">Apa yang Anda Terima (Deliverables)</h3>
        <div class="row g-3 mb-5">
          <div class="col-md-6"><div class="p-3 bg-rose border border-subtle h-100"><strong class="d-block small mb-1">1. Peta Alur &amp; Skema Data</strong><span class="small">Dokumentasi input, aturan validasi, dan titik eskalasi kasus tepi.</span></div></div>
          <div class="col-md-6"><div class="p-3 bg-seafoam border border-subtle h-100"><strong class="d-block small mb-1">2. Layar Tinjauan Ringkas</strong><span class="small">Antarmuka review cepat dengan sorotan sumber dokumen asli.</span></div></div>
          <div class="col-md-6"><div class="p-3 bg-butter border border-subtle h-100"><strong class="d-block small mb-1">3. Log Audit Lengkap</strong><span class="small">Setiap persetujuan dan suntingan tercatat waktu serta pelakunya.</span></div></div>
          <div class="col-md-6" id="web-app"><div class="p-3 bg-surface-muted border border-subtle h-100"><strong class="d-block small mb-1">4. Serah Terima Repositori</strong><span class="small">Kode bersih, buku panduan operasi, dan pelatihan tim internal.</span></div></div>
        </div>

        <h3 class="h5 mb-3">FAQ Services</h3>
        <div class="accordion" id="serviceFaq">
          <div class="accordion-item">
            <h4 class="accordion-header" id="sfaq1">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#sfaq1Body" aria-expanded="true" aria-controls="sfaq1Body">
                Berapa lama sampai versi pertama bisa dicoba tim kami?
              </button>
            </h4>
            <div id="sfaq1Body" class="accordion-collapse collapse show" aria-labelledby="sfaq1" data-bs-parent="#serviceFaq">
              <div class="accordion-body small text-secondary-ink">
                Prototipe alur kerja biasanya siap dicoba dalam 10 hari kerja, dan versi produksi pertama meluncur di minggu ke-4 sampai ke-6.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h4 class="accordion-header" id="sfaq2">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#sfaq2Body" aria-expanded="false" aria-controls="sfaq2Body">
                Apakah sistem bisa dijalankan di server perusahaan kami sendiri?
              </button>
            </h4>
            <div id="sfaq2Body" class="accordion-collapse collapse" aria-labelledby="sfaq2" data-bs-parent="#serviceFaq">
              <div class="accordion-body small text-secondary-ink">
                Bisa. Sebagian besar klien B2B kami memasang sistem di VPS atau cloud privat mereka sendiri demi menjaga keamanan data dokumen.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <aside class="card card-corporate p-4 bg-butter sticky-top" style="top: 6rem;">
          <h3 class="h5 mb-2">Mulai dari Audit 2 Hari</h3>
          <p class="small mb-3">Bawa satu alur dokumen paling melelahkan di kantor Anda. Kami bantu petakan potensi hemat waktunya sebelum Anda memutuskan membangun.</p>
          <a href="./contact.html" class="btn btn-primary w-100 mb-3">Schedule a System Audit</a>
          <div class="border-top border-subtle pt-3 small d-grid gap-2">
            <div><strong>Estimasi Durasi:</strong> 4&ndash;6 minggu / fase</div>
            <div><strong>Kepemilikan:</strong> 100% source code klien</div>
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
    description: 'Kumpulan studi kasus otomasi, sistem desain, aplikasi web internal, dan portal klien Studio Rose Corp.',
    navActive: 'projects',
    banner: [
      'Portfolio & Case Studies',
      'Pilih kategori di bawah untuk melihat proyek yang paling dekat dengan kebutuhan tim Anda.',
      [{ label: 'Portfolio' }],
    ],
    body: `
<!-- ===== START SECTION: FILTERABLE PROJECTS GRID ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter kategori proyek">
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn is-active" data-filter-btn="all" aria-pressed="true">Semua</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="otomasi" aria-pressed="false">Otomasi</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="desain" aria-pressed="false">Design Systems</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="webapp" aria-pressed="false">Web App</button>
        <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-filter-btn="portal" aria-pressed="false">Client Portals</button>
      </div>
      <div class="small text-secondary-ink" data-project-count aria-live="polite">Menampilkan 6 studi kasus</div>
    </div>

    <div class="row g-4">
      <div class="col-md-6 col-lg-4" data-project-item="otomasi">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-rose p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">OTOMASI &middot; 2025</span><span class="rw-pill bg-cream">-68% Waktu</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Meja Triase Klaim Asuransi Binar Medika</h2>
            <p class="small text-secondary-ink mb-4">Ekstraksi berkas klaim otomatis lengkap dengan layar persetujuan 1-klik bagi analis medis.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">Lihat Case Studies &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="desain">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-butter p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">DESAIN &middot; 2025</span><span class="rw-pill bg-cream">42 Komponen</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Design Systems &amp; Portal Nasabah Kala Finansial</h2>
            <p class="small text-secondary-ink mb-4">Penyatuan tiga aplikasi web korporat ke dalam satu pustaka token WCAG AA+.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">Lihat Case Studies &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="webapp">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-seafoam p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">WEB APP &middot; 2024</span><span class="rw-pill bg-cream">4x Cepat</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Dasbor Armada &amp; Tagihan Raya Logistik</h2>
            <p class="small text-secondary-ink mb-4">Papan status pengiriman harian yang menggantikan 14 lembar spreadsheet terpisah.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">Lihat Case Studies &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="portal">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-rose p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">PORTAL &middot; 2024</span><span class="rw-pill bg-cream">-41% Tiket</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Katalog Mitra &amp; Royalti Sora Penerbit</h2>
            <p class="small text-secondary-ink mb-4">Services mandiri cek stok dan unduh laporan penjualan untuk 240 toko rekanan.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">Lihat Case Studies &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="otomasi">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-butter p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">OTOMASI &middot; 2024</span><span class="rw-pill bg-cream">Nol Selisih</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Rekonsiliasi Faktur Pemasok Kerta Distribusi</h2>
            <p class="small text-secondary-ink mb-4">Pencocokan otomatis antara PO, surat jalan, dan tagihan pemasok lintas 6 gudang.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">Lihat Case Studies &rarr;</a>
          </div>
        </article>
      </div>

      <div class="col-md-6 col-lg-4" data-project-item="desain">
        <article class="card card-corporate h-100 overflow-hidden">
          <div class="card-thumb-seafoam p-3 d-flex justify-content-between"><span class="small font-monospace fw-bold">DESAIN &middot; 2023</span><span class="rw-pill bg-cream">0.5s Load</span></div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 mb-2">Perombakan Situs Korporat &amp; Kit Editorial Aruna</h2>
            <p class="small text-secondary-ink mb-4">Template 14 halaman Bootstrap 5 modular dengan bobot halaman di bawah 80 KB.</p>
            <a href="./project-detail.html" class="mt-auto small fw-semibold">Lihat Case Studies &rarr;</a>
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
    title: 'Case Studies: Meja Triase Klaim Binar Medika',
    description: 'Detail studi kasus otomasi meja triase klaim asuransi kesehatan Binar Medika: tantangan, pendekatan, dan hasil.',
    navActive: 'projects',
    banner: [
      'Meja Triase Klaim Asuransi Binar Medika',
      'Memangkas waktu pemilahan dokumen klaim sebesar 68% sambil mempertahankan tinjauan analis medis.',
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
      <div class="col-6 col-lg-3"><div class="p-3 bg-rose border border-subtle"><div class="small">Klien</div><div class="fw-bold small">Binar Medika</div></div></div>
      <div class="col-6 col-lg-3"><div class="p-3 bg-butter border border-subtle"><div class="small">Sektor</div><div class="fw-bold small">Services Kesehatan &amp; Klaim</div></div></div>
      <div class="col-6 col-lg-3"><div class="p-3 bg-seafoam border border-subtle"><div class="small">Durasi</div><div class="fw-bold small">6 Minggu (2025)</div></div></div>
      <div class="col-6 col-lg-3"><div class="p-3 bg-surface-muted border border-subtle"><div class="small">Services</div><div class="fw-bold small">Otomasi &amp; UI Internal</div></div></div>
    </div>

    <div class="row g-5">
      <div class="col-lg-8">
        <h2 class="h4 mb-2">Tantangan (Challenge)</h2>
        <p class="text-secondary-ink mb-4">
          Setiap hari masuk lebih dari 450 berkas klaim dalam format PDF pindaian dan foto kuitansi yang berbeda-beda. Analis medis menghabiskan lebih dari separuh jam kerja hanya untuk menyalin nomor polis dan memeriksa kelengkapan lampiran sebelum mulai menilai isi medisnya.
        </p>

        <h2 class="h4 mb-2">Pendekatan Kami (Approach)</h2>
        <p class="text-secondary-ink mb-4">
          Kami membangun meja triase berbasis web dengan ekstraksi skema tervalidasi. Setiap bidang yang kurang jelas otomatis ditandai kuning (butter) agar analis langsung melihat potongan halaman aslinya di sisi kanan layar tanpa bolak-balik membuka berkas.
        </p>

        <h2 class="h4 mb-3">Hasil Terukur (Results)</h2>
        <div class="row g-3 mb-5">
          <div class="col-sm-4"><div class="p-3 bg-rose border border-subtle"><div class="h3 mb-1">-68%</div><div class="small">Waktu triase per berkas klaim</div></div></div>
          <div class="col-sm-4"><div class="p-3 bg-butter border border-subtle"><div class="h3 mb-1">99,4%</div><div class="small">Akurasi pencocokan nomor polis</div></div></div>
          <div class="col-sm-4"><div class="p-3 bg-seafoam border border-subtle"><div class="h3 mb-1">0 Jam</div><div class="small">Lembur rekap akhir bulan</div></div></div>
        </div>

        <h2 class="h4 mb-3">Galeri Antarmuka</h2>
        <div class="row g-3">
          <div class="col-md-6">
            <figure class="visual-frame mb-0">
              <svg viewBox="0 0 420 260" role="img" aria-label="Mockup layar daftar antrean klaim Binar Medika">
                <rect width="420" height="260" fill="#bce0d5" />
                <rect x="0" y="0" width="420" height="26" fill="#231f20" />
                <circle cx="14" cy="13" r="4" fill="#f7c6d0" />
                <circle cx="28" cy="13" r="4" fill="#f6e2a1" />
                <rect x="20" y="42" width="120" height="196" fill="#faf6f0" stroke="#231f20" />
                <rect x="154" y="42" width="246" height="52" fill="#f7c6d0" stroke="#231f20" />
                <rect x="154" y="108" width="246" height="130" fill="#faf6f0" stroke="#231f20" />
                <text x="168" y="73" fill="#231f20" font-family="monospace" font-size="11">LAYAR 01: ANTREAN TRIASE</text>
              </svg>
            </figure>
          </div>
          <div class="col-md-6">
            <figure class="visual-frame visual-frame-seafoam mb-0">
              <svg viewBox="0 0 420 260" role="img" aria-label="Mockup layar verifikasi berdampingan dokumen asli">
                <rect width="420" height="260" fill="#f7c6d0" />
                <rect x="0" y="0" width="420" height="26" fill="#231f20" />
                <circle cx="14" cy="13" r="4" fill="#bce0d5" />
                <circle cx="28" cy="13" r="4" fill="#f6e2a1" />
                <rect x="20" y="42" width="184" height="196" fill="#faf6f0" stroke="#231f20" />
                <rect x="216" y="42" width="184" height="196" fill="#f6e2a1" stroke="#231f20" />
                <text x="34" y="74" fill="#231f20" font-family="monospace" font-size="11">LAYAR 02: VERIFIKASI 1-KLIK</text>
              </svg>
            </figure>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <aside class="card card-corporate p-4 bg-surface-muted">
          <h3 class="h6 text-uppercase text-accent mb-3">Ringkasan Arsitektur</h3>
          <ul class="small text-secondary-ink d-grid gap-2 ps-3 mb-4">
            <li>Antarmuka Bootstrap 5 modular tanpa framework berat</li>
            <li>Validasi skema ketat sebelum masuk basis data inti</li>
            <li>Jejak audit lengkap untuk kepatuhan internal</li>
            <li>Serah terima penuh ke tim IT Binar Medika</li>
          </ul>
          <a href="./contact.html" class="btn btn-primary w-100">Diskusikan Proyek Serupa</a>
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
    title: 'Journal Studio',
    description: 'Catatan lapangan Studio Rose Corp seputar sistem desain, otomasi manusiawi, dan performa web.',
    navActive: 'blog',
    banner: [
      'Journal Studio',
      'Esai singkat dari pekerjaan nyata—tentang sistem desain, otomasi yang masuk akal, dan kode yang tahan lama.',
      [{ label: 'Journal' }],
    ],
    body: `
<!-- ===== START SECTION: BLOG LIST WITH SEARCH & CATEGORY FILTER ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-3 align-items-center mb-4">
      <div class="col-lg-7">
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter kategori jurnal">
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn is-active" data-blog-cat="all" aria-pressed="true">Semua</button>
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-blog-cat="desain" aria-pressed="false">Design Systems</button>
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-blog-cat="otomasi" aria-pressed="false">Otomasi</button>
          <button type="button" class="btn btn-sm btn-outline-primary filter-btn" data-blog-cat="performa" aria-pressed="false">Performa Web</button>
        </div>
      </div>
      <div class="col-lg-5">
        <label for="blogSearchInput" class="visually-hidden">Cari artikel</label>
        <input id="blogSearchInput" type="search" class="form-control" placeholder="Cari topik (misal: palet, otomasi, 100 KB)..." data-blog-search />
      </div>
    </div>

    <div class="row g-4">
      <div class="col-md-4" data-blog-item="desain">
        <article class="card card-corporate h-100 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small text-secondary-ink mb-3">
            <span class="rw-pill rw-pill-rose">Design Systems</span>
            <time datetime="2026-11-24">24 Nov 2026</time>
          </div>
          <h2 class="h5 mb-2"><a href="./post-detail.html" class="text-decoration-none">Kenapa Lima Warna Solid Sering Lebih Kuat daripada Palet Gradien</a></h2>
          <p class="small text-secondary-ink mb-4">Catatan kami saat merombak antarmuka portal nasabah menggunakan 5 token ketat—lebih cepat dibaca dan mudah dirawat.</p>
          <a href="./post-detail.html" class="mt-auto small fw-semibold">Baca Artikel &rarr;</a>
        </article>
      </div>

      <div class="col-md-4" data-blog-item="otomasi">
        <article class="card card-corporate h-100 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small text-secondary-ink mb-3">
            <span class="rw-pill rw-pill-seafoam">Otomasi</span>
            <time datetime="2026-11-10">10 Nov 2026</time>
          </div>
          <h2 class="h5 mb-2"><a href="./post-detail.html" class="text-decoration-none">Di Mana Titik Persetujuan Manusia Tetap Wajib Ada dalam Otomasi</a></h2>
          <p class="small text-secondary-ink mb-4">Mengotomatiskan 100% proses finansial terdengar menarik di presentasi, tapi hampir selalu bermasalah di kasus tepi.</p>
          <a href="./post-detail.html" class="mt-auto small fw-semibold">Baca Artikel &rarr;</a>
        </article>
      </div>

      <div class="col-md-4" data-blog-item="performa">
        <article class="card card-corporate h-100 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small text-secondary-ink mb-3">
            <span class="rw-pill">Performa Web</span>
            <time datetime="2026-10-29">29 Okt 2026</time>
          </div>
          <h2 class="h5 mb-2"><a href="./post-detail.html" class="text-decoration-none">Memangkas Ukuran Halaman Company Profile di Bawah 100 KB</a></h2>
          <p class="small text-secondary-ink mb-4">Cara kami memadukan Bootstrap 5 modular, SVG kustom, dan Vanilla JS agar situs terbuka instan di ponsel.</p>
          <a href="./post-detail.html" class="mt-auto small fw-semibold">Baca Artikel &rarr;</a>
        </article>
      </div>
    </div>

    <div class="alert bg-butter border border-subtle rounded-0 mt-4 d-none" data-blog-empty>
      Belum ada catatan yang cocok dengan kata kunci tersebut.
    </div>

    <nav aria-label="Navigasi halaman jurnal" class="mt-5">
      <ul class="pagination justify-content-center mb-0">
        <li class="page-item disabled"><span class="page-link">Sebelumnya</span></li>
        <li class="page-item active" aria-current="page"><span class="page-link">1</span></li>
        <li class="page-item"><a class="page-link" href="./blog.html">2</a></li>
        <li class="page-item"><a class="page-link" href="./blog.html">Berikutnya</a></li>
      </ul>
    </nav>
  </div>
</section>
<!-- ===== END SECTION: BLOG LIST ===== -->`,
  },
  {
    file: 'pages/post-detail.html',
    title: 'Kenapa Lima Warna Solid Lebih Kuat dari Gradien',
    description: 'Esai studio tentang disiplin 5 token warna solid untuk antarmuka korporat yang berkarakter dan aksesibel.',
    navActive: 'blog',
    banner: [
      'Kenapa Lima Warna Solid Sering Lebih Kuat daripada Palet Gradien',
      'Dipublikasikan 24 November 2026 · Kategori: Design Systems · Waktu baca 4 menit',
      [
        { label: 'Journal', href: './blog.html' },
        { label: 'Detail Artikel' },
      ],
    ],
    body: `
<!-- ===== START SECTION: POST DETAIL ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <article class="col-lg-8 prose-legal">
        <p class="lead fs-6 text-dark">
          Saat membuka sepuluh situs teknologi secara acak hari ini, separuhnya memakai latar gelap dengan gradasi ungu kebiruan yang nyaris tidak bisa dibedakan satu sama lain. Begitu semua orang memakai efek yang sama, efek itu berhenti punya karakter.
        </p>
        <h2>1. Batasan Warna Memaksa Hierarki Bekerja</h2>
        <p>Dengan hanya lima token—cream untuk kertas, charcoal untuk tinta, rose untuk aksen utama, seafoam untuk penyeimbang, dan butter untuk penanda—setiap keputusan visual langsung punya alasan jelas. Kontrasnya terukur dan mata pembaca cepat menangkap struktur halaman.</p>
        <h2>2. Lebih Mudah Dirawat oleh Tim Internal</h2>
        <p>Ketika seluruh warna dikunci pada variabel <code>:root</code> di satu berkas <code>theme.css</code>, proses rebrand tidak membutuhkan perburuan ratusan baris kode bayangan dan gradasi yang tersebar di puluhan komponen.</p>
        <h2>3. Kontras Tinggi Tanpa Kompromi</h2>
        <p>Warna solid membuat pengujian kontras WCAG AA+ menjadi pasti. Teks charcoal <code>#231f20</code> di atas rose <code>#f7c6d0</code> atau cream <code>#faf6f0</code> tetap tajam dibaca di layar laptop lama maupun ponsel di bawah sinar matahari.</p>

        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 py-3 my-4 border-top border-bottom border-subtle">
          <div class="small fw-semibold">Bagikan catatan ini:</div>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="btn btn-sm btn-outline-primary" data-copy-url>Salin Tautan</button>
            <span class="small text-secondary-ink" data-copy-url-status aria-live="polite"></span>
          </div>
        </div>

        <div class="p-4 bg-seafoam border border-subtle d-flex gap-3 align-items-start">
          <div class="brand-mark flex-shrink-0" aria-hidden="true">AN</div>
          <div>
            <div class="fw-bold small">Anisa Nurlaila</div>
            <div class="small text-accent mb-1">Co-Founder &amp; Design Director — Studio Rose Corp</div>
            <p class="small mb-0">Menulis soal sistem desain praktis, keterbacaan tipografi, dan jembatan kerja antara desainer serta insinyur frontend.</p>
          </div>
        </div>
      </article>

      <aside class="col-lg-4">
        <div class="card card-corporate p-4 mb-4">
          <h2 class="h6 text-uppercase text-accent mb-3">Bacaan Terkait</h2>
          <ul class="list-unstyled d-grid gap-3 small mb-0">
            <li class="pb-3 border-bottom border-subtle">
              <a href="./post-detail.html" class="fw-semibold text-decoration-none d-block mb-1">Di Mana Titik Persetujuan Manusia Tetap Wajib Ada dalam Otomasi</a>
              <span class="text-secondary-ink">10 Nov 2026 &middot; Otomasi</span>
            </li>
            <li>
              <a href="./post-detail.html" class="fw-semibold text-decoration-none d-block mb-1">Memangkas Ukuran Halaman Company Profile di Bawah 100 KB</a>
              <span class="text-secondary-ink">29 Okt 2026 &middot; Performa Web</span>
            </li>
          </ul>
        </div>
        <div class="card card-corporate p-4 bg-butter">
          <h2 class="h6 mb-2">Ingin Merapikan Design Systems?</h2>
          <p class="small mb-3">Kami bisa mulai dari audit satu halaman paling sibuk di produk Anda.</p>
          <a href="./contact.html" class="btn btn-primary btn-sm">Hubungi Studio</a>
        </div>
      </aside>
    </div>
  </div>
</section>
<!-- ===== END SECTION: POST DETAIL ===== -->`,
  },
  {
    file: 'pages/contact.html',
    title: 'Hubungi Kami',
    description: 'Formulir konsultasi, alamat studio Bandung dan Jakarta, serta slot peta responsif 16:9 Studio Rose Corp.',
    navActive: '',
    banner: [
      'Mulai Obrolan Bersama Kami',
      'Ceritakan masalah yang ingin dibereskan. Tidak perlu dokumen spesifikasi sempurna untuk memulai.',
      [{ label: 'Contact' }],
    ],
    body: `
<!-- ===== START SECTION: CONTACT FORM & INFO ===== -->
<section id="kontak-form" class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-7">
        <span class="eyebrow">Formulir Diskusi</span>
        <h2 class="h3 mb-3">Kirim Gambaran Singkat Proyek Anda</h2>
        <form class="row g-3 needs-validation" novalidate data-validate-form>
          <div class="col-md-6">
            <label for="cName" class="form-label small fw-semibold">Nama Lengkap *</label>
            <input type="text" class="form-control" id="cName" placeholder="Nama Anda" required />
          </div>
          <div class="col-md-6">
            <label for="cEmail" class="form-label small fw-semibold">Email Kerja *</label>
            <input type="email" class="form-control" id="cEmail" placeholder="nama@perusahaan.co.id" required />
          </div>
          <div class="col-md-6">
            <label for="cCompany" class="form-label small fw-semibold">Perusahaan / Organisasi *</label>
            <input type="text" class="form-control" id="cCompany" placeholder="Nama perusahaan" required />
          </div>
          <div class="col-md-6">
            <label for="cService" class="form-label small fw-semibold">Topik / Services *</label>
            <select id="cService" class="form-select" required>
              <option value="">Pilih topik...</option>
              <option>Workflow Automation &amp; Dokumen</option>
              <option>Design Systems &amp; UI Produk</option>
              <option>Internal Web Applications</option>
              <option>Client Portals &amp; Data Dashboards</option>
              <option>Audit Performa &amp; Aksesibilitas</option>
            </select>
          </div>
          <div class="col-12">
            <label for="cMessage" class="form-label small fw-semibold">Ceritakan Titik Macet atau Target Anda *</label>
            <textarea id="cMessage" class="form-control" rows="5" placeholder="Misal: tim kami butuh portal klien baru atau ingin merapikan alur persetujuan dokumen..." required></textarea>
          </div>
          <div class="col-12">
            <button type="submit" class="btn btn-primary px-4 py-2">Kirim Pesan</button>
            <div data-form-feedback aria-live="polite"></div>
          </div>
        </form>
      </div>

      <div class="col-lg-5">
        <div class="d-grid gap-3 mb-4">
          <div class="p-4 bg-rose border border-subtle">
            <h3 class="h6 mb-1">Studio Utama Bandung</h3>
            <p class="small mb-2">Jl. Progo No. 28, Kel. Citarum, Kec. Bandung Wetan, Bandung 40115</p>
            <div class="small"><strong>Telp:</strong> +62 22 8765 4321 &middot; <strong>Email:</strong> halo@rosecorp.example</div>
          </div>
          <div class="p-4 bg-seafoam border border-subtle">
            <h3 class="h6 mb-1">Ruang Temu Jakarta</h3>
            <p class="small mb-0">Kemang Raya No. 44, Jakarta Selatan (dengan janji temu terlebih dahulu).</p>
          </div>
        </div>

        <div class="ratio ratio-16x9 border border-subtle bg-butter">
          <div class="d-flex flex-column justify-content-center align-items-center text-center p-4">
            <span class="rw-pill bg-cream mb-2">RATIO 16:9 MAP EMBED SLOT</span>
            <p class="small fw-semibold mb-1">Jl. Progo No. 28, Bandung</p>
            <p class="small text-secondary-ink mb-0">Pasang tag <code>&lt;iframe&gt;</code> Google Maps Anda di blok ini saat rilis produksi.</p>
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
    description: 'Budaya kerja, benefit tim, dan lowongan terbuka di Studio Rose Corp.',
    navActive: 'careers',
    banner: [
      'Bergabung di Meja Kerja Kami',
      'Jam kerja wajar, ruang fokus panjang tanpa rapat berlebihan, dan standar karya yang bisa Anda banggakan.',
      [{ label: 'Careers' }],
    ],
    body: `
<!-- ===== START SECTION: CAREERS CULTURE & OPEN ROLES ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-4 mb-5">
      <div class="col-md-4"><div class="p-4 bg-rose border border-subtle h-100"><h2 class="h6 mb-2">Rapat Minimal</h2><p class="small mb-0">Diskusi tertulis lebih diutamakan supaya Anda punya blok waktu fokus 4 jam utuh setiap hari.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-seafoam border border-subtle h-100"><h2 class="h6 mb-2">Anggaran Belajar</h2><p class="small mb-0">Tunjangan tahunan untuk buku teknis, kursus pilihan, dan peralatan kerja ergonomis.</p></div></div>
      <div class="col-md-4"><div class="p-4 bg-butter border border-subtle h-100"><h2 class="h6 mb-2">Kerja Hibrida</h2><p class="small mb-0">Tiga hari di studio Bandung/Jakarta untuk kolaborasi, dua hari kerja dari mana saja.</p></div></div>
    </div>

    <h2 class="h3 mb-3">Posisi Terbuka</h2>
    <div class="accordion" id="careersAccordion">
      <div class="accordion-item">
        <h3 class="accordion-header" id="role1">
          <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#role1Body" aria-expanded="true" aria-controls="role1Body">
            Frontend Design Engineer (Bootstrap 5 / CSS Systems) — Bandung · Hibrida
          </button>
        </h3>
        <div id="role1Body" class="accordion-collapse collapse show" aria-labelledby="role1" data-bs-parent="#careersAccordion">
          <div class="accordion-body small text-secondary-ink">
            <p class="mb-2">Menerjemahkan spesifikasi DESIGN.md menjadi antarmuka web modular, cepat, dan ramah keyboard.</p>
            <ul class="mb-3">
              <li>Nyaman menulis HTML semantik, CSS custom properties, dan Vanilla JS tanpa ketergantungan berlebih.</li>
              <li>Peka terhadap ritme tipografi, kontras warna, dan kerapian detail di layar 320px hingga 1440px.</li>
            </ul>
            <a href="./contact.html" class="btn btn-sm btn-primary">Kirim Portfolio via Contact</a>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h3 class="accordion-header" id="role2">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#role2Body" aria-expanded="false" aria-controls="role2Body">
            Backend Workflow Engineer (PHP 8.4 / Node.js) — Jakarta · Hibrida
          </button>
        </h3>
        <div id="role2Body" class="accordion-collapse collapse" aria-labelledby="role2" data-bs-parent="#careersAccordion">
          <div class="accordion-body small text-secondary-ink">
            <p class="mb-2">Membangun antrean proses dokumen, integrasi API B2B, dan sistem audit log yang andal.</p>
            <ul class="mb-3">
              <li>Berpengalaman minimal 3 tahun membangun aplikasi produksi yang teruji.</li>
              <li>Terbiasa menulis dokumentasi API ringkas dan pengujian otomatis.</li>
            </ul>
            <a href="./contact.html" class="btn btn-sm btn-primary">Kirim Portfolio via Contact</a>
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
    title: 'Pertanyaan Umum (FAQ)',
    description: 'Jawaban ringkas mengenai cara kerja, estimasi biaya, dan serah terima kode Studio Rose Corp.',
    navActive: '',
    banner: [
      'Pertanyaan yang Sering Diajukan',
      'Jawaban langsung tanpa berputar-putar seputar cara kami bekerja.',
      [{ label: 'FAQ' }],
    ],
    body: `
<!-- ===== START SECTION: GROUPED FAQ ACCORDIONS ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-6">
        <h2 class="h4 mb-3">01. Proses &amp; Jadwal Kerja</h2>
        <div class="accordion" id="faqGroup1">
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq1">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#fq1b" aria-expanded="true" aria-controls="fq1b">
                Apakah kami bisa memesan desain dan kode sekaligus?
              </button>
            </h3>
            <div id="fq1b" class="accordion-collapse collapse show" aria-labelledby="fq1" data-bs-parent="#faqGroup1">
              <div class="accordion-body small text-secondary-ink">
                Bisa, bahkan itu yang paling kami sarankan. Dengan satu tim yang memegang desain dan implementasi, tidak ada detail yang hilang di tengah jalan.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq2">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fq2b" aria-expanded="false" aria-controls="fq2b">
                Bagaimana cara kami memantau kemajuan proyek?
              </button>
            </h3>
            <div id="fq2b" class="accordion-collapse collapse" aria-labelledby="fq2" data-bs-parent="#faqGroup1">
              <div class="accordion-body small text-secondary-ink">
                Setiap hari Jumat kami mengirim tautan pratinjau langsung beserta ringkasan 5 baris: apa yang selesai, apa yang diuji, dan apa fokus pekan depan.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <h2 class="h4 mb-3">02. Kepemilikan Kode &amp; Dukungan</h2>
        <div class="accordion" id="faqGroup2">
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq3">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#fq3b" aria-expanded="true" aria-controls="fq3b">
                Siapa pemilik hak cipta desain dan kode setelah proyek selesai?
              </button>
            </h3>
            <div id="fq3b" class="accordion-collapse collapse show" aria-labelledby="fq3" data-bs-parent="#faqGroup2">
              <div class="accordion-body small text-secondary-ink">
                Sepenuhnya milik perusahaan Anda. Seluruh repositori Git, berkas DESIGN.md, dan aset diserahkan tanpa biaya langganan tersembunyi.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h3 class="accordion-header" id="fq4">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fq4b" aria-expanded="false" aria-controls="fq4b">
                Apakah tersedia garansi perbaikan setelah situs diluncurkan?
              </button>
            </h3>
            <div id="fq4b" class="accordion-collapse collapse" aria-labelledby="fq4" data-bs-parent="#faqGroup2">
              <div class="accordion-body small text-secondary-ink">
                Ya. Setiap rilis produksi disertai masa garansi perbaikan bug selama 60 hari penuh, serta opsi retainer bulanan jika Anda ingin pendampingan lanjutan.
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
    title: 'Halaman Tidak Ditemukan (404)',
    description: 'Halaman yang Anda buka tidak tersedia di situs Studio Rose Corp.',
    navActive: '',
    banner: null,
    body: `
<!-- ===== START SECTION: 404 ERROR ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container py-5 text-center">
    <div class="mx-auto p-5 bg-rose border border-subtle" style="max-width: 36rem; box-shadow: 6px 6px 0 var(--ink);">
      <span class="eyebrow bg-cream">Galat 404</span>
      <h1 class="display-4 fw-bold mb-3">Halaman Tidak Ditemukan</h1>
      <p class="mb-4">
        Tautan yang Anda tuju mungkin sudah berganti alamat atau dipindahkan. Mari kembali ke halaman utama atau langsung ke kontak kami.
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-3">
        <a href="../index.html" class="btn btn-outline-primary bg-cream px-4">Kembali ke Home</a>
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
    description: 'Kebijakan pengelolaan data kontak dan informasi pengunjung Studio Rose Corp.',
    navActive: '',
    banner: [
      'Privacy Policy',
      'Terakhir diperbarui: 1 Desember 2026',
      [{ label: 'Privacy Policy' }],
    ],
    body: `
<!-- ===== START SECTION: LEGAL PRIVACY POLICY (max-width: 72ch) ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <article class="prose-legal">
      <p>Studio Rose Corp hanya mengumpulkan informasi yang memang Anda kirimkan sendiri saat menghubungi kami, mendaftar catatan bulanan, atau melamar posisi terbuka.</p>
      <h2>1. Data yang Kami Simpan</h2>
      <p>Meliputi nama, alamat email kantor, nama organisasi, dan ringkasan kebutuhan proyek yang Anda isi pada formulir kontak.</p>
      <h2>2. Tujuan Penggunaan</h2>
      <ul>
        <li>Membalas permintaan audit sistem dan menyiapkan estimasi proyek.</li>
        <li>Mengirimkan catatan bulanan studio hanya jika Anda mendaftar secara sukarela.</li>
        <li>Memproses lamaran kerja bagi kandidat yang melamar.</li>
      </ul>
      <h2>3. Tidak Ada Penjualan Data</h2>
      <p>Kami tidak memasang pelacak pihak ketiga yang invasif dan tidak pernah menjual daftar kontak klien kepada pihak mana pun.</p>
      <h2>4. Permintaan Penghapusan Data</h2>
      <p>Anda dapat meminta salinan atau penghapusan data kontak kapan saja melalui email ke <strong>halo@rosecorp.example</strong>.</p>
    </article>
  </div>
</section>
<!-- ===== END SECTION: LEGAL PRIVACY POLICY ===== -->`,
  },
  {
    file: 'pages/terms.html',
    title: 'Terms & Conditions',
    description: 'Ketentuan penggunaan situs web resmi Studio Rose Corp.',
    navActive: '',
    banner: [
      'Terms & Conditions',
      'Terakhir diperbarui: 1 Desember 2026',
      [{ label: 'Terms & Conditions' }],
    ],
    body: `
<!-- ===== START SECTION: LEGAL TERMS (max-width: 72ch) ===== -->
<section class="section-py bg-cream border-bottom border-subtle">
  <div class="container">
    <article class="prose-legal">
      <p>Ketentuan berikut mengatur penggunaan situs web publik Studio Rose Corp.</p>
      <h2>1. Ruang Lingkup Informasi</h2>
      <p>Seluruh estimasi waktu, studi kasus, dan contoh komponen pada situs ini bersifat gambaran umum. Jadwal, biaya, dan hak kekayaan intelektual proyek ditetapkan secara resmi dalam perjanjian kerja sama tertulis.</p>
      <h2>2. Hak Cipta Materi Situs</h2>
      <p>Tulisan jurnal, ilustrasi vektor, serta tata letak situs ini merupakan karya Studio Rose Corp dan tidak boleh diterbitkan ulang secara komersial tanpa izin tertulis.</p>
      <h2>3. Pembaruan Ketentuan</h2>
      <p>Kami dapat memperbarui halaman ini sewaktu-waktu seiring berkembangnya layanan studio, dengan tanggal pembaruan yang selalu dicantumkan jelas di bagian atas.</p>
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
