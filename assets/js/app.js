/* ==========================================================================
   SUNGRID CORE ENGINE (Theme, RTL, Nav, Reveal, Counters, Spotlight, Energy Flow)
   ========================================================================== */

(function () {
  'use strict';

  const THEME_KEY = 'sungrid_theme';
  const DIR_KEY = 'sungrid_dir';

  function getSavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function getSavedDir() {
    const saved = localStorage.getItem(DIR_KEY);
    return saved === 'rtl' ? 'rtl' : 'ltr';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      const label = btn.querySelector('[data-theme-label]');
      if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
      const sunIcon = btn.querySelector('[data-icon-sun]');
      const moonIcon = btn.querySelector('[data-icon-moon]');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
        moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
      }
    });
  }

  function applyDir(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(DIR_KEY, dir);

    document.querySelectorAll('[data-dir-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', dir === 'rtl' ? 'true' : 'false');
      const label = btn.querySelector('[data-dir-label]');
      if (label) label.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
    });

    window.dispatchEvent(new CustomEvent('sungrid:dirchange', { detail: { dir } }));
  }

  function initPreferences() {
    applyTheme(getSavedTheme());
    applyDir(getSavedDir());

    document.addEventListener('click', (e) => {
      const themeBtn = e.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      }

      const dirBtn = e.target.closest('[data-dir-toggle]');
      if (dirBtn) {
        const next = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
        applyDir(next);
      }
    });
  }

  function ensureToastRegion() {
    let region = document.querySelector('.toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    return region;
  }

  function showToast(message, variant = 'success') {
    const region = ensureToastRegion();
    const toast = document.createElement('div');
    toast.className = `toast toast--${variant}`;
    toast.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initScrollProgress() {
    if (!document.body || !document.createElement) return;
    const bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    const update = () => {
      const doc = document.documentElement;
      const max = (doc.scrollHeight || 1) - (window.innerHeight || 0);
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = `${pct.toFixed(1)}%`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function initCardSpotlights() {
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.card, .bento-card, .h1-stat-card, .h1-bento-card, .h1-project-hero, .h1-sustain-item, .h2-panel-shell, .h2-hw-card, .h2-proposal-card, .h2-briefing-card, .ab-kpi-card, .ab-compass-card, .ab-tl-card, .ab-team-card, .ab-cred-card, .pr-eco-node, .pr-bench-card, .pr-tier-card, .pr-assurance-card, .pd-qa-hero-card, .pd-qa-item, .sol-kpi-card, .sol-step-card, .sol-finance-card, .sol-flow-kpi, .sd-ready-dossier, .sd-ready-item, .sd-phase-card, .ec-wealth-step, .ec-zone-card, .ec-econ-card, .ec-metric-box, .pj-climate-card, .pj-impact-card, .pj-spot-kpi, .pjd-dossier-panel, .pjd-brief-strip, .pjd-kpi-card, .pjd-challenge-card, .pjd-execution-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  }

  function initEnergyFlowStage() {
    document.querySelectorAll('[data-energy-stage]').forEach((stage) => {
      const buttons = stage.querySelectorAll('[data-flow-mode]');
      const modes = {
        solar: {
          pv: '14.2 kW Harvesting',
          bat: '+6.4 kW Charging',
          home: '4.1 kW Active Load',
          grid: '+3.7 kW Exporting',
          caption: 'Midday Peak Harvest: N-Type rooftop panels supply live home demand, top up VaultCell storage, and export clean surplus to the grid.',
          pvOpacity: '1',
          batOpacity: '1',
          gridOpacity: '0.9',
          homeOpacity: '1'
        },
        battery: {
          pv: '0.4 kW Dusk Ambient',
          bat: '4.8 kW Discharging',
          home: '5.2 kW Evening Load',
          grid: '0.0 kW Zero Peak Import',
          caption: 'Evening Tariff Arbitrage: Stored sunlight powers home HVAC, induction cooking, and EV charging while dodging expensive evening utility rates.',
          pvOpacity: '0.28',
          batOpacity: '1',
          gridOpacity: '0.2',
          homeOpacity: '1'
        },
        island: {
          pv: '9.8 kW Autonomous',
          bat: '92% Backup Reserve',
          home: '<10 ms Protected',
          grid: 'ISLANDED (Grid Down)',
          caption: 'Outage Islanding Mode: AuroraPro isolates from utility faults in under 10 milliseconds, keeping critical circuits powered indefinitely.',
          pvOpacity: '1',
          batOpacity: '1',
          gridOpacity: '0.12',
          homeOpacity: '1'
        }
      };

      function setMode(key) {
        const m = modes[key] || modes.solar;
        buttons.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-flow-mode') === key));

        const pvEl = stage.querySelector('[data-kpi-pv]');
        const batEl = stage.querySelector('[data-kpi-bat]');
        const homeEl = stage.querySelector('[data-kpi-home]');
        const gridEl = stage.querySelector('[data-kpi-grid]');
        const capEl = stage.querySelector('[data-flow-caption]');

        if (pvEl) pvEl.textContent = m.pv;
        if (batEl) batEl.textContent = m.bat;
        if (homeEl) homeEl.textContent = m.home;
        if (gridEl) gridEl.textContent = m.grid;
        if (capEl) capEl.textContent = m.caption;

        const pPv = stage.querySelector('[data-path-pv]');
        const pBat = stage.querySelector('[data-path-bat]');
        const pGrid = stage.querySelector('[data-path-grid]');
        const pHome = stage.querySelector('[data-path-home]');
        if (pPv) pPv.style.opacity = m.pvOpacity;
        if (pBat) pBat.style.opacity = m.batOpacity;
        if (pGrid) pGrid.style.opacity = m.gridOpacity;
        if (pHome) pHome.style.opacity = m.homeOpacity;
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => setMode(btn.getAttribute('data-flow-mode')));
      });
      setMode('solar');
    });
  }

  function initNavigation() {
    const header = document.querySelector('.site-header');
    if (header) {
      const syncScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 18);
      syncScroll();
      window.addEventListener('scroll', syncScroll, { passive: true });
    }

    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav-desktop a, .mobile-drawer a').forEach((link) => {
      const href = (link.getAttribute('href') || '').split('?')[0].split('#')[0].toLowerCase();
      if (href && href === currentFile) {
        link.classList.add('is-active');
        const parentItem = link.closest('.nav-item');
        if (parentItem) {
          const topTrigger = parentItem.querySelector(':scope > .nav-link');
          if (topTrigger) topTrigger.classList.add('is-active');
        }
      }
    });

    function syncNavDropdownAria() {
      document.querySelectorAll('.nav-item.is-open > [aria-expanded]').forEach((trigger) => {
        trigger.setAttribute('aria-expanded', 'true');
      });
      document.querySelectorAll('.nav-item:not(.is-open) > [aria-expanded]').forEach((trigger) => {
        trigger.setAttribute('aria-expanded', 'false');
      });
    }

    document.querySelectorAll('.nav-item > button').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = trigger.closest('.nav-item');
        const wasOpen = item.classList.contains('is-open');
        document.querySelectorAll('.nav-item.is-open').forEach((el) => el.classList.remove('is-open'));
        if (!wasOpen) item.classList.add('is-open');
        syncNavDropdownAria();
      });
    });

    document.addEventListener('click', (e) => {
      const dropdownLink = e.target.closest('.nav-dropdown a');
      if (dropdownLink || !e.target.closest('.nav-item')) {
        document.querySelectorAll('.nav-item.is-open').forEach((el) => el.classList.remove('is-open'));
        syncNavDropdownAria();
      }
    });

    const openBtn = document.querySelector('[data-mobile-open]');
    const closeBtn = document.querySelector('[data-mobile-close]');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        document.querySelectorAll('.nav-item.is-open').forEach((el) => el.classList.remove('is-open'));
        syncNavDropdownAria();
      }
    });

    document.querySelectorAll('.mobile-nav-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.mobile-nav-group');
        const isOpen = group.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => obs.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count-to') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = `${prefix}${current.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      })}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => obs.observe(el));
  }

  function initAccordions() {
    document.querySelectorAll('.accordion').forEach((acc) => {
      acc.addEventListener('click', (e) => {
        const trigger = e.target.closest('.accordion-trigger');
        if (!trigger) return;
        const item = trigger.closest('.accordion-item');
        const wasOpen = item.classList.contains('is-open');

        acc.querySelectorAll('.accordion-item').forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.accordion-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tab-group]').forEach((group) => {
      const buttons = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-tab-target');
          buttons.forEach((b) => {
            b.classList.remove('is-active');
            b.setAttribute('aria-selected', 'false');
          });
          panels.forEach((p) => {
            p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === targetId);
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-selected', 'true');
        });
      });
    });
  }

  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach((shell) => {
      const track = shell.querySelector('.slider-track');
      const slides = shell.querySelectorAll('.testimonial-slide');
      const dotsWrap = shell.querySelector('.slider-dots');
      const prevBtn = shell.querySelector('[data-slide-prev]');
      const nextBtn = shell.querySelector('[data-slide-next]');
      if (!track || slides.length === 0) return;

      let idx = 0;

      if (dotsWrap) {
        dotsWrap.innerHTML = '';
        slides.forEach((_, i) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = `slider-dot ${i === 0 ? 'is-active' : ''}`;
          dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
          dot.addEventListener('click', () => goTo(i));
          dotsWrap.appendChild(dot);
        });
      }

      function render() {
        slides.forEach((slide, i) => {
          const active = i === idx;
          slide.classList.toggle('is-active', active);
          slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        if (dotsWrap) {
          dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
            d.classList.toggle('is-active', i === idx);
          });
        }
      }

      render();

      function goTo(newIdx) {
        idx = (newIdx + slides.length) % slides.length;
        render();
      }

      if (prevBtn) prevBtn.addEventListener('click', () => goTo(idx - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(idx + 1));

      window.addEventListener('sungrid:dirchange', render);

      let timer = setInterval(() => goTo(idx + 1), 6500);
      shell.addEventListener('mouseenter', () => clearInterval(timer));
      shell.addEventListener('mouseleave', () => {
        timer = setInterval(() => goTo(idx + 1), 6500);
      });
    });
  }

  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    const toggleVis = () => btn.classList.toggle('is-visible', window.scrollY > 420);
    toggleVis();
    window.addEventListener('scroll', toggleVis, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function initPageTransitions() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        link.target === '_blank' ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }
      if (/\.html(\?|#|$)/i.test(href)) {
        e.preventDefault();
        document.body.classList.add('is-navigating');
        setTimeout(() => {
          window.location.href = href;
        }, 150);
      }
    });
  }

  function initSolarCanvas() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.solar-canvas').forEach((canvas) => {
      if (!canvas.getContext) return;
      const ctx = canvas.getContext('2d');
      let w = 0, h = 0;
      const particles = Array.from({ length: 28 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 1.4 + Math.random() * 2.4,
        vy: 0.00045 + Math.random() * 0.00075,
        vx: (Math.random() - 0.5) * 0.00025,
        color: i % 3 === 0 ? 'rgba(242, 184, 75, 0.55)' : 'rgba(182, 217, 87, 0.45)'
      }));

      function resize() {
        const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 1200, height: 600 };
        w = canvas.width = Math.max(300, Math.floor(rect.width));
        h = canvas.height = Math.max(200, Math.floor(rect.height));
      }
      resize();
      window.addEventListener('resize', resize, { passive: true });

      function tick() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= p.vy;
          p.x += p.vx;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < 0) p.x = 1;
          if (p.x > 1) p.x = 0;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function initCardTilt() {
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('[data-tilt-card]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  function initMagneticButtons() {
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.btn--lime, .slider-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initHeroSlider() {
    const slider = document.querySelector('[data-hero-slider]');
    if (!slider) return;

    const slides = slider.querySelectorAll('[data-hero-slide]');
    const bgs = slider.querySelectorAll('[data-hero-bg]');
    const dots = slider.querySelectorAll('[data-hero-dot]');
    const prevBtn = slider.querySelector('[data-hero-prev]');
    const nextBtn = slider.querySelector('[data-hero-next]');
    const counterEl = slider.querySelector('[data-hero-current]');
    if (slides.length < 2) return;

    const DURATION = 6500;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIdx = 0;
    let remaining = DURATION;
    let startTime = Date.now();
    let timer = null;
    let isPaused = false;

    function restartProgress(dot) {
      const bar = dot && dot.querySelector('.hero-indicator__progress');
      if (!bar) return;
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    }

    function scheduleNext() {
      clearTimeout(timer);
      if (reducedMotion || isPaused) return;
      startTime = Date.now();
      timer = setTimeout(() => goTo(activeIdx + 1), remaining);
    }

    function pause() {
      if (isPaused) return;
      isPaused = true;
      clearTimeout(timer);
      remaining = Math.max(250, remaining - (Date.now() - startTime));
      slider.classList.add('is-paused');
    }

    function resume() {
      if (!isPaused) return;
      isPaused = false;
      slider.classList.remove('is-paused');
      scheduleNext();
    }

    function goTo(targetIdx) {
      activeIdx = (targetIdx + slides.length) % slides.length;
      remaining = DURATION;

      slides.forEach((slide, i) => {
        const active = i === activeIdx;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });

      bgs.forEach((bg, i) => {
        bg.classList.toggle('is-active', i === activeIdx);
      });

      dots.forEach((dot, i) => {
        const active = i === activeIdx;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active) restartProgress(dot);
      });

      if (counterEl) {
        counterEl.textContent = String(activeIdx + 1).padStart(2, '0');
      }

      scheduleNext();
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goTo(i));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(activeIdx + 1));

    slider.addEventListener('keydown', (e) => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(isRtl ? activeIdx - 1 : activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(isRtl ? activeIdx + 1 : activeIdx - 1);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    slider.addEventListener('touchstart', (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (dx < 0) {
        goTo(isRtl ? activeIdx - 1 : activeIdx + 1);
      } else {
        goTo(isRtl ? activeIdx + 1 : activeIdx - 1);
      }
    }, { passive: true });

    slider.addEventListener('mouseenter', pause);
    slider.addEventListener('mouseleave', resume);
    slider.addEventListener('focusin', pause);
    slider.addEventListener('focusout', (e) => {
      if (!slider.contains(e.relatedTarget)) resume();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause();
      else resume();
    });

    scheduleNext();
  }

  function initHeroLiveTelemetry() {
    const channels = [
      { el: document.getElementById('hero-live-kw'), values: ['14.2 kW', '14.4 kW', '14.3 kW', '14.6 kW', '14.5 kW'] },
      { el: document.getElementById('hero-live-soc'), values: ['96% SOC', '97% SOC', '96% SOC', '95% SOC'] },
      { el: document.getElementById('hero-live-mw'), values: ['2.84 MW', '2.87 MW', '2.85 MW', '2.89 MW', '2.86 MW'] },
      { el: document.getElementById('home2-live-mw'), values: ['4.28 MW', '4.32 MW', '4.29 MW', '4.35 MW', '4.31 MW'] }
    ].filter((c) => Boolean(c.el));

    if (!channels.length) return;
    let idx = 0;
    setInterval(() => {
      idx += 1;
      channels.forEach((ch) => {
        ch.el.textContent = ch.values[idx % ch.values.length];
      });
    }, 2400);
  }

  function initAboutLifecycle() {
    document.querySelectorAll('[data-ab-lifecycle]').forEach((stage) => {
      const buttons = stage.querySelectorAll('[data-lc-phase]');
      const nodes = stage.querySelectorAll('[data-lc-node]');
      const titleEl = stage.querySelector('[data-lc-title]');
      const descEl = stage.querySelector('[data-lc-desc]');
      const centerVal = stage.querySelector('[data-lc-center-val]');
      const centerLbl = stage.querySelector('[data-lc-center-lbl]');

      const phases = {
        payback: {
          title: 'Energy Payback in Under 14 Months.',
          desc: 'Our modules generate more clean electricity in their first 14 months than required for raw silicon refining, lamination, shipping, and closed-loop recycling.',
          val: '14 Mo',
          lbl: 'ENERGY PAYBACK',
          node: '1'
        },
        roi: {
          title: '30+ Years of 25x Net-Zero Output.',
          desc: 'Zero-busbar N-Type cell architecture resists thermal micro-cracking and moisture ingress to sustain high energy yield past year 30 across global climates.',
          val: '25x',
          lbl: 'NET ENERGY ROI',
          node: '2'
        },
        recycle: {
          title: '98.5% Closed-Loop Silicon & Aluminum.',
          desc: 'At end-of-service, ultra-clear solar glass, marine aluminum rails, silver traces, and purified silicon wafers re-enter low-carbon domestic manufacturing loops.',
          val: '98.5%',
          lbl: 'RECOVERABLE MASS',
          node: '3'
        }
      };

      function selectPhase(key) {
        const data = phases[key] || phases.payback;
        buttons.forEach((btn) => {
          const active = btn.getAttribute('data-lc-phase') === key;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        nodes.forEach((node) => {
          const active = node.getAttribute('data-lc-node') === data.node;
          node.classList.toggle('is-active', active);
          node.style.opacity = active ? '1' : '0.45';
        });
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (centerVal) centerVal.textContent = data.val;
        if (centerLbl) centerLbl.textContent = data.lbl;
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => selectPhase(btn.getAttribute('data-lc-phase')));
      });
      selectPhase('payback');
    });
  }

  function initAboutTimeline() {
    document.querySelectorAll('[data-ab-timeline]').forEach((root) => {
      const filters = root.querySelectorAll('[data-tl-filter]');
      const items = root.querySelectorAll('[data-tl-item]');

      function applyFilter(era) {
        filters.forEach((btn) => {
          const active = btn.getAttribute('data-tl-filter') === era;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        let visibleIndex = 0;
        items.forEach((item) => {
          const matches = era === 'all' || item.getAttribute('data-era') === era;
          item.classList.toggle('is-hidden', !matches);
          if (matches) {
            item.setAttribute('data-tl-side', visibleIndex % 2 === 0 ? 'start' : 'end');
            item.classList.add('is-visible');
            visibleIndex += 1;
          }
        });
      }

      filters.forEach((btn) => {
        btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-tl-filter')));
      });
      applyFilter('all');
    });
  }

  function initProductsEcosystem() {
    document.querySelectorAll('[data-pr-ecosystem]').forEach((stage) => {
      const buttons = stage.querySelectorAll('[data-eco-stack]');
      const stacks = {
        residential: {
          nodes: [
            { title: 'ApexSlate 440W Roof Array', desc: 'Zero-busbar obsidian shingles mounted flush via AeroLock rails for seamless rooftop architecture.', spec: '22.1% Eff · 165 mph Wind' },
            { title: 'AuroraPro 12kW Hybrid', desc: 'Triple-MPPT bi-directional inverter syncing rooftop DC harvest, LFP bank, and home split-phase loads.', spec: '98.4% Eff · IP66 Rated' },
            { title: 'VaultCell 15.4 kWh Tower', desc: 'Blind-mate modular LFP bank expands cleanly from 15.4 to 92.4 kWh with self-heating winter film.', spec: '8,000+ Cycles · 100% DoD' },
            { title: 'GridLink 22kW EV + UPS', desc: 'Routes excess afternoon PV directly into electric vehicles while guarding essential panels below 10ms.', spec: 'Dynamic 1A Solar Divert' }
          ],
          arch: 'Split-Phase 120/240V AC',
          eff: '96.8% Ecosystem Eff.',
          sw: '< 10 ms Blackout Lock',
          warranty: '25–30 Yr Unified Claim'
        },
        commercial: {
          nodes: [
            { title: 'HeliosCore 580W Bifacial', desc: 'Dual-glass N-Type TOPCon modules capturing up to 25% rear-side albedo gain off white TPO roofs.', spec: '22.8% Front + 25% Albedo' },
            { title: 'AuroraGrid 30kW 3-Phase', desc: '4-MPPT commercial converter with integrated AFCI protection, SCADA telemetry, and black-start grid lock.', spec: '98.7% Peak · 400/480V' },
            { title: 'TerraBank 48V Cluster', desc: 'High-surge industrial LFP rack array delivering 15 kW peak output for HVAC, cold rooms, and lifts.', spec: '94.8% RTE · Hot-Swap Trays' },
            { title: 'AeroLock Fleet Carports', desc: 'Heavy-span 6005-T6 canopies pairing EV fast charging bays directly with solar SCADA load shedding.', spec: 'UL 2703 Integrated Bond' }
          ],
          arch: '3-Phase 400V / 480V SCADA',
          eff: '97.4% Weighted Eff.',
          sw: '< 10 ms Microgrid Lock',
          warranty: '15–30 Yr Commercial SLA'
        },
        offgrid: {
          nodes: [
            { title: 'HeliosCore + AeroLock Span', desc: 'High-snow 5400 Pa dual-glass array tilted steep on 2.4 m structural spans to shed mountain winter snow.', spec: '5400 Pa Snow Load Spec' },
            { title: 'PulseTrack 100A MPPT', desc: '100 Hz dynamic global sweep harvesting up to 30% extra charge under shifting mountain cloud cover.', spec: '99.2% MPPT · 250V DC Max' },
            { title: 'TerraBank -15°C Rated', desc: 'Rugged DC-coupled LFP cabinet paired with dual DC breakers and automatic standby generator relays.', spec: 'CAN / Modbus RTU Link' },
            { title: 'Autonomous Cabin Bus', desc: 'Feeds continuous off-grid AC pumps, cold storage, and workshop machinery without utility reliance.', spec: '100% Grid-Independent' }
          ],
          arch: 'DC-Coupled 48V Microgrid',
          eff: '99.2% MPPT Tracking',
          sw: 'Zero Utility Dependency',
          warranty: '10–30 Yr Field Coverage'
        }
      };

      function applyStack(key) {
        const s = stacks[key] || stacks.residential;
        buttons.forEach((btn) => {
          const active = btn.getAttribute('data-eco-stack') === key;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        s.nodes.forEach((n, idx) => {
          const num = String(idx + 1);
          const tEl = stage.querySelector(`[data-eco-title="${num}"]`);
          const dEl = stage.querySelector(`[data-eco-desc="${num}"]`);
          const spEl = stage.querySelector(`[data-eco-spec="${num}"]`);
          if (tEl) tEl.textContent = n.title;
          if (dEl) dEl.textContent = n.desc;
          if (spEl) spEl.textContent = n.spec;
        });
        const archEl = stage.querySelector('[data-eco-bus-arch]');
        const effEl = stage.querySelector('[data-eco-bus-eff]');
        const swEl = stage.querySelector('[data-eco-bus-switch]');
        const warEl = stage.querySelector('[data-eco-bus-warranty]');
        if (archEl) archEl.textContent = s.arch;
        if (effEl) effEl.textContent = s.eff;
        if (swEl) swEl.textContent = s.sw;
        if (warEl) warEl.textContent = s.warranty;
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => applyStack(btn.getAttribute('data-eco-stack')));
      });
      applyStack('residential');
    });
  }

  function initProjectsSpotlight() {
    document.querySelectorAll('[data-pj-spotlight]').forEach((stage) => {
      if (!window.SunGridData || !window.SunGridData.projects) return;
      const projects = window.SunGridData.projects;
      const buttons = stage.querySelectorAll('[data-pj-select]');
      const badgeEl = stage.querySelector('[data-pj-badge]');
      const titleEl = stage.querySelector('[data-pj-title]');
      const descEl = stage.querySelector('[data-pj-desc]');
      const capEl = stage.querySelector('[data-pj-cap]');
      const genEl = stage.querySelector('[data-pj-gen]');
      const co2El = stage.querySelector('[data-pj-co2]');
      const locEl = stage.querySelector('[data-pj-location]');
      const linkEl = stage.querySelector('[data-pj-link]');
      const barsEl = stage.querySelector('[data-pj-bars]');
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      function selectProject(id) {
        const proj = projects.find((p) => p.id === id) || projects[0];
        if (!proj) return;
        buttons.forEach((b) => {
          const active = b.getAttribute('data-pj-select') === proj.id;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (badgeEl) badgeEl.textContent = `${proj.category} · ${proj.completion}`;
        if (titleEl) titleEl.textContent = proj.title;
        if (descEl) descEl.textContent = proj.implementation || proj.summary;
        if (capEl) capEl.textContent = proj.capacity;
        if (genEl) genEl.textContent = proj.annualGen;
        if (co2El) co2El.textContent = proj.co2Offset;
        if (locEl) locEl.textContent = proj.location;
        if (linkEl) linkEl.href = `project-details.html?project=${encodeURIComponent(proj.id)}`;
        if (barsEl && proj.monthlyMWh) {
          const maxVal = Math.max(...proj.monthlyMWh, 1);
          barsEl.innerHTML = proj.monthlyMWh
            .map((val, i) => {
              const pct = Math.max(14, Math.round((val / maxVal) * 100));
              return `
                <div class="pj-bar-col" title="${months[i]}: ${val.toLocaleString()} MWh">
                  <span class="pj-bar-fill" style="height:${pct}%;"></span>
                  <span class="pj-bar-lbl">${months[i]}</span>
                </div>`;
            })
            .join('');
        }
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => selectProject(btn.getAttribute('data-pj-select')));
      });
      selectProject('coastal-horizon-villa');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreferences();
    initNavigation();
    initScrollProgress();
    initCardSpotlights();
    initSolarCanvas();
    initCardTilt();
    initMagneticButtons();
    initHeroSlider();
    initHeroLiveTelemetry();
    initAboutLifecycle();
    initAboutTimeline();
    initProductsEcosystem();
    initProjectsSpotlight();
    initEnergyFlowStage();
    initScrollReveal();
    initCounters();
    initAccordions();
    initTabs();
    initSliders();
    initBackToTop();
    initPageTransitions();
  });

  window.SunGridUI = {
    showToast,
    escapeHtml
  };
})();
