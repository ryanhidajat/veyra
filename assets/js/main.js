/**
 * Mawar Sistem — Rose Editorial Company Profile JS (Pure Vanilla JS, Zero jQuery)
 * Identical modular interaction contract to company-profile-theme.
 */

(() => {
  'use strict';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Sticky Navbar & Back-to-Top Visibility */
  const stickyNav = document.querySelector('[data-sticky-nav]');
  const backToTopBtn = document.querySelector('[data-back-to-top]');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (stickyNav) stickyNav.classList.toggle('is-scrolled', y > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', y > 320);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* 2. Language Switcher (ID / EN) */
  const langButtons = document.querySelectorAll('[data-lang-btn]');
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      langButtons.forEach((other) => {
        const active = other.getAttribute('data-lang-btn') === lang;
        other.classList.toggle('fw-bold', active);
        other.classList.toggle('text-white', active);
        other.setAttribute('aria-pressed', String(active));
      });
      document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'id');
    });
  });

  /* 3. Key Metrics Counter */
  const counters = document.querySelectorAll('[data-counter]');
  const animateCounter = (el) => {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = parseInt(el.getAttribute('data-counter') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';

    if (prefersReducedMotion || Number.isNaN(target) || target <= 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 850;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };
    window.requestAnimationFrame(step);
  };

  if (counters.length > 0) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((el) => io.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* 4. Filterable Portfolio Grid */
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const projectItems = document.querySelectorAll('[data-project-item]');
  const projectCount = document.querySelector('[data-project-count]');

  if (filterBtns.length > 0 && projectItems.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter-btn');
        filterBtns.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });

        let visible = 0;
        projectItems.forEach((item) => {
          const itemCat = item.getAttribute('data-project-item');
          const match = category === 'all' || itemCat === category;
          item.classList.toggle('d-none', !match);
          if (match) visible += 1;
        });

        if (projectCount) {
          projectCount.textContent = `Menampilkan ${visible} studi kasus`;
        }
      });
    });
  }

  /* 5. Blog Search & Category Filter */
  const blogSearch = document.querySelector('[data-blog-search]');
  const blogCatBtns = document.querySelectorAll('[data-blog-cat]');
  const blogItems = document.querySelectorAll('[data-blog-item]');
  const blogEmpty = document.querySelector('[data-blog-empty]');

  if (blogItems.length > 0) {
    let activeCat = 'all';

    const updateBlog = () => {
      const q = (blogSearch ? blogSearch.value : '').trim().toLowerCase();
      let visible = 0;
      blogItems.forEach((item) => {
        const cat = item.getAttribute('data-blog-item') || '';
        const text = (item.textContent || '').toLowerCase();
        const show = (activeCat === 'all' || cat === activeCat) && (!q || text.includes(q));
        item.classList.toggle('d-none', !show);
        if (show) visible += 1;
      });
      if (blogEmpty) blogEmpty.classList.toggle('d-none', visible > 0);
    };

    if (blogSearch) blogSearch.addEventListener('input', updateBlog);

    blogCatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-blog-cat') || 'all';
        blogCatBtns.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        updateBlog();
      });
    });
  }

  /* 6. Client-Side Form Validation (Static Preview Feedback) */
  document.querySelectorAll('[data-validate-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.classList.add('was-validated');
      const feedback = form.querySelector('[data-form-feedback]');

      if (!form.checkValidity()) {
        if (feedback) {
          feedback.className = 'alert alert-warning border border-subtle rounded-0 mt-3 mb-0 py-2 px-3 small';
          feedback.textContent = 'Cek ulang kolom yang masih kosong atau format emailnya belum pas.';
        }
        return;
      }

      if (feedback) {
        feedback.className = 'alert bg-seafoam border border-subtle rounded-0 mt-3 mb-0 py-2 px-3 small';
        feedback.textContent =
          'Form tervalidasi di mode statis. Sambungkan atribut action form ini ke endpoint produksi Anda untuk menerima pesan langsung.';
      }
      form.reset();
      form.classList.remove('was-validated');
    });
  });

  /* 7. Copy Article URL on Post Detail */
  const copyUrlBtn = document.querySelector('[data-copy-url]');
  const copyUrlStatus = document.querySelector('[data-copy-url-status]');

  if (copyUrlBtn) {
    copyUrlBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(window.location.href);
        }
        if (copyUrlStatus) copyUrlStatus.textContent = 'Tautan tersalin.';
      } catch {
        if (copyUrlStatus) copyUrlStatus.textContent = 'Salin tautan dari bilah alamat.';
      }
    });
  }
})();
