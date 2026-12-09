/* ==========================================================================
   SUNGRID DYNAMIC DETAILS PAGES & GALLERY ZOOM ENGINE
   ========================================================================== */

(function () {
  'use strict';

  function initGalleryZoom(stage, imgEl, toggleBtn) {
    if (!stage || !imgEl) return;
    let lockedZoom = false;

    function applyZoomOrigin(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      imgEl.style.transformOrigin = `${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`;
    }

    stage.addEventListener('mousemove', (e) => {
      if (stage.classList.contains('is-zoomed') || window.matchMedia('(hover: hover)').matches) {
        applyZoomOrigin(e.clientX, e.clientY);
        if (window.matchMedia('(hover: hover)').matches && !lockedZoom) {
          imgEl.style.transform = 'scale(1.85)';
        }
      }
    });

    stage.addEventListener('mouseleave', () => {
      if (!lockedZoom) {
        imgEl.style.transform = 'scale(1)';
        imgEl.style.transformOrigin = 'center center';
        stage.classList.remove('is-zoomed');
      }
    });

    stage.addEventListener('click', (e) => {
      if (e.target.closest('.gallery-zoom-badge')) return;
      lockedZoom = !lockedZoom;
      stage.classList.toggle('is-zoomed', lockedZoom);
      if (lockedZoom) {
        applyZoomOrigin(e.clientX, e.clientY);
        imgEl.style.transform = 'scale(1.95)';
      } else {
        imgEl.style.transform = 'scale(1)';
      }
      if (toggleBtn) {
        toggleBtn.textContent = lockedZoom ? 'Exit Zoom (1.95×)' : 'Hover or Click to Zoom';
      }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        lockedZoom = !lockedZoom;
        stage.classList.toggle('is-zoomed', lockedZoom);
        imgEl.style.transform = lockedZoom ? 'scale(1.95)' : 'scale(1)';
        toggleBtn.textContent = lockedZoom ? 'Exit Zoom (1.95×)' : 'Hover or Click to Zoom';
      });
    }
  }

  function initProductDetails() {
    const root = document.getElementById('product-detail-root');
    if (!root || !window.SunGridData) return;

    const { products } = window.SunGridData;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || products[0].id;
    const product = products.find((p) => p.id === id) || products[0];

    document.title = `${product.name} | SunGrid Hardware`;

    const switcher = document.getElementById('product-switcher');
    if (switcher) {
      switcher.innerHTML = products
        .map(
          (p) => `
          <a href="product-details.html?id=${encodeURIComponent(p.id)}" class="filter-pill ${p.id === product.id ? 'is-active' : ''}">
            ${p.name.split(' ')[0]} ${p.name.split(' ')[1] || ''}
          </a>`
        )
        .join('');
    }

    const pdBreadcrumb = document.getElementById('pd-breadcrumb');
    if (pdBreadcrumb) pdBreadcrumb.textContent = product.name;
    document.getElementById('pd-category').textContent = product.category;
    document.getElementById('pd-badge').textContent = product.badge;
    document.getElementById('pd-title').textContent = product.name;
    document.getElementById('pd-summary').textContent = product.summary;
    document.getElementById('pd-price').textContent = `$${product.price.toLocaleString()}`;
    document.getElementById('pd-warranty').textContent = product.warranty;
    document.getElementById('pd-efficiency').textContent = `${product.efficiency}% Efficiency`;
    document.getElementById('pd-quote-cta').href = `request-quote.html?product=${encodeURIComponent(product.name)}`;

    const mainImg = document.getElementById('pd-main-img');
    const thumbsWrap = document.getElementById('pd-thumbs');
    mainImg.src = product.gallery[0];
    mainImg.alt = product.name;

    thumbsWrap.innerHTML = product.gallery
      .map(
        (src, i) => `
        <button type="button" class="gallery-thumb ${i === 0 ? 'is-active' : ''}" data-src="${src}" aria-label="View product angle ${i + 1}">
          <img src="${src}" alt="${product.name} view ${i + 1}">
        </button>`
      )
      .join('');

    thumbsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.gallery-thumb');
      if (!btn) return;
      mainImg.src = btn.getAttribute('data-src');
      thumbsWrap.querySelectorAll('.gallery-thumb').forEach((t) => t.classList.remove('is-active'));
      btn.classList.add('is-active');
    });

    initGalleryZoom(
      document.getElementById('pd-gallery-stage'),
      mainImg,
      document.getElementById('pd-zoom-toggle')
    );

    document.getElementById('pd-features').innerHTML = product.features
      .map(
        (f) => `
        <li>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
          <span>${f}</span>
        </li>`
      )
      .join('');

    document.getElementById('pd-compatibility').innerHTML = product.compatibility
      .map((c) => `<span class="spec-chip">${c}</span>`)
      .join('');

    document.getElementById('pd-specs-body').innerHTML = Object.entries(product.specs)
      .map(([k, v]) => `<tr><th>${k}</th><td class="tabular">${v}</td></tr>`)
      .join('');
  }

  function initSolutionDetails() {
    const root = document.getElementById('solution-detail-root');
    if (!root || !window.SunGridData) return;

    const { solutions } = window.SunGridData;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('solution') || solutions[0].id;
    const sol = solutions.find((s) => s.id === id) || solutions[0];

    document.title = `${sol.title} | SunGrid Solutions`;

    const switcher = document.getElementById('solution-switcher');
    if (switcher) {
      switcher.innerHTML = solutions
        .map(
          (s) => `
          <a href="solution-details.html?solution=${encodeURIComponent(s.id)}" class="filter-pill ${s.id === sol.id ? 'is-active' : ''}">
            ${s.category}
          </a>`
        )
        .join('');
    }

    const sdBreadcrumb = document.getElementById('sd-breadcrumb');
    if (sdBreadcrumb) sdBreadcrumb.textContent = sol.title;
    document.getElementById('sd-category').textContent = sol.category;
    document.getElementById('sd-title').textContent = sol.title;
    document.getElementById('sd-tagline').textContent = sol.tagline;
    document.getElementById('sd-desc').textContent = sol.description;
    document.getElementById('sd-capacity').textContent = sol.capacityRange;
    document.getElementById('sd-payback').textContent = sol.payback;
    document.getElementById('sd-requirements').textContent = sol.requirements;
    document.getElementById('sd-img').src = sol.image;
    document.getElementById('sd-img').alt = sol.title;
    document.getElementById('sd-quote-cta').href = `request-quote.html?solution=${encodeURIComponent(sol.id)}`;

    document.getElementById('sd-highlights').innerHTML = sol.highlights
      .map(
        (h) => `
        <li>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
          <span>${h}</span>
        </li>`
      )
      .join('');

    document.getElementById('sd-specs-body').innerHTML = sol.specs
      .map(([k, v]) => `<tr><th>${k}</th><td class="tabular">${v}</td></tr>`)
      .join('');
  }

  function initProjectDetails() {
    const root = document.getElementById('project-detail-root');
    if (!root || !window.SunGridData) return;

    const { projects } = window.SunGridData;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('project') || projects[0].id;
    const proj = projects.find((p) => p.id === id) || projects[0];

    document.title = `${proj.title} | SunGrid Projects`;

    const switcher = document.getElementById('project-switcher');
    if (switcher) {
      switcher.innerHTML = projects
        .map(
          (p) => `
          <a href="project-details.html?project=${encodeURIComponent(p.id)}" class="filter-pill ${p.id === proj.id ? 'is-active' : ''}">
            ${p.title.split(' ').slice(0, 2).join(' ')}
          </a>`
        )
        .join('');
    }

    const pjdBreadcrumb = document.getElementById('pjd-breadcrumb');
    if (pjdBreadcrumb) pjdBreadcrumb.textContent = proj.title;
    document.getElementById('pjd-category').textContent = proj.category;
    document.getElementById('pjd-title').textContent = proj.title;
    document.getElementById('pjd-summary').textContent = proj.summary;
    document.getElementById('pjd-location').textContent = proj.location;
    document.getElementById('pjd-capacity').textContent = proj.capacity;
    document.getElementById('pjd-generation').textContent = proj.annualGen;
    document.getElementById('pjd-co2').textContent = proj.co2Offset;
    document.getElementById('pjd-completion').textContent = proj.completion;
    document.getElementById('pjd-challenge').textContent = proj.challenge;
    document.getElementById('pjd-implementation').textContent = proj.implementation;

    const heroImg = document.getElementById('pjd-hero-img');
    heroImg.src = proj.image;
    heroImg.alt = proj.title;

    const galleryGrid = document.getElementById('pjd-gallery');
    galleryGrid.innerHTML = proj.gallery
      .map(
        (src, i) => `
        <div class="card">
          <div class="card__media">
            <img src="${src}" alt="${proj.title} site photo ${i + 1}" loading="lazy">
          </div>
        </div>`
      )
      .join('');

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const maxVal = Math.max(...proj.monthlyMWh);
    const chart = document.getElementById('pjd-chart');
    if (chart) {
      chart.innerHTML = proj.monthlyMWh
        .map((val, i) => {
          const pct = Math.max(14, Math.round((val / maxVal) * 100));
          return `
            <div class="bar-col" title="${months[i]}: ${val} MWh">
              <span style="font-size:0.68rem;font-weight:700;color:var(--text-primary);">${val}</span>
              <div class="bar-col__bar" style="height:${pct}%"></div>
              <span class="bar-col__lbl">${months[i]}</span>
            </div>`;
        })
        .join('');
    }
  }

  function initBlogDetails() {
    const root = document.getElementById('blog-detail-root');
    if (!root || !window.SunGridData) return;

    const { articles } = window.SunGridData;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('article') || articles[0].id;
    const article = articles.find((a) => a.id === id) || articles[0];

    document.title = `${article.title} | SunGrid Insights`;

    const bdBreadcrumb = document.getElementById('bd-breadcrumb');
    if (bdBreadcrumb) bdBreadcrumb.textContent = article.category;
    document.getElementById('bd-category').textContent = article.category;
    document.getElementById('bd-title').textContent = article.title;
    document.getElementById('bd-date').textContent = article.date;
    document.getElementById('bd-readtime').textContent = article.readTime;
    document.getElementById('bd-author').textContent = article.author;
    document.getElementById('bd-author-role').textContent = article.authorRole;
    document.getElementById('bd-excerpt').textContent = article.excerpt;

    const heroImg = document.getElementById('bd-img');
    heroImg.src = article.image;
    heroImg.alt = article.title;

    const bodyEl = document.getElementById('bd-content');
    bodyEl.innerHTML = `
      <p>${article.content[0]}</p>
      <h2>Engineering Perspective & Performance Impact</h2>
      <p>${article.content[1]}</p>
      <blockquote>“${article.quote}”</blockquote>
      <p>${article.content[2]}</p>
      ${article.content[3] ? `<p>${article.content[3]}</p>` : ''}
    `;

    // Share actions
    const copyBtn = document.getElementById('bd-copy-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        if (window.SunGridUI) window.SunGridUI.showToast('Article link copied to clipboard.');
      });
    }

    document.querySelectorAll('[data-share-platform]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const platform = btn.getAttribute('data-share-platform');
        if (window.SunGridUI) window.SunGridUI.showToast(`Prepared "${article.title.slice(0, 32)}..." for ${platform}.`);
      });
    });

    // Related articles
    const related = articles.filter((a) => a.id !== article.id).slice(0, 3);
    const relatedWrap = document.getElementById('bd-related');
    if (relatedWrap) {
      relatedWrap.innerHTML = related
        .map(
          (art) => `
          <article class="card">
            <div class="card__media">
              <span class="badge badge--dark card__overlay-badge">${art.category}</span>
              <img src="${art.image}" alt="${art.title}" loading="lazy">
            </div>
            <div class="card__body">
              <div class="card__meta"><span>${art.date}</span><span>•</span><span>${art.readTime}</span></div>
              <h3 class="card__title">${art.title}</h3>
              <div class="card__footer">
                <span>${art.author}</span>
                <a href="blog-details.html?article=${encodeURIComponent(art.id)}" class="btn btn--outline btn--sm">Read</a>
              </div>
            </div>
          </article>`
        )
        .join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initProductDetails();
    initSolutionDetails();
    initProjectDetails();
    initBlogDetails();
  });
})();
