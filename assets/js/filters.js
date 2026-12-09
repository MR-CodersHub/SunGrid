/* ==========================================================================
   SUNGRID INTERACTIVE FILTER & SEARCH ENGINES
   (Products, Projects, Solutions, Blog)
   ========================================================================== */

(function () {
  'use strict';

  function renderProductsCatalog() {
    const grid = document.getElementById('products-grid');
    if (!grid || !window.SunGridData) return;

    const { products } = window.SunGridData;
    const categoryBar = document.getElementById('products-filters');
    const searchInput = document.getElementById('products-search');
    const sortSelect = document.getElementById('products-sort');
    const countLabel = document.getElementById('products-count');

    let activeCat = 'All';
    let searchTerm = '';
    let sortBy = 'featured';
    const compareIds = new Set();

    const compareTray = document.getElementById('compare-tray');
    const compareCount = document.getElementById('compare-count');
    const compareOpenBtn = document.getElementById('compare-open-btn');
    const compareClearBtn = document.getElementById('compare-clear-btn');
    const compareBackdrop = document.getElementById('compare-modal-backdrop');
    const compareCloseBtn = document.getElementById('compare-close-btn');
    const compareBody = document.getElementById('compare-table-body');

    function syncCompareTray() {
      if (!compareTray || !compareCount) return;
      compareTray.classList.toggle('is-visible', compareIds.size > 0);
      compareCount.textContent = `${compareIds.size} of 3 hardware selected`;
    }

    // Support URL category pre-selection
    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('category');
    if (urlCat) activeCat = urlCat;

    function updateCards() {
      let filtered = products.filter((p) => {
        const matchCat = activeCat === 'All' || p.category === activeCat;
        const q = searchTerm.trim().toLowerCase();
        const matchSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      if (sortBy === 'efficiency') {
        filtered = [...filtered].sort((a, b) => b.efficiency - a.efficiency);
      } else if (sortBy === 'price-asc') {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${products.length} hardware systems`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="card" style="grid-column: 1 / -1; padding: 3rem; text-align: center;">
            <h3>No hardware matches your filter</h3>
            <p style="margin: 0.75rem auto 1.25rem;">Try resetting your search query or switching to All Categories.</p>
            <div><button type="button" class="btn btn--outline" id="reset-product-filters">Reset Filters</button></div>
          </div>`;
        const resetBtn = document.getElementById('reset-product-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            activeCat = 'All';
            searchTerm = '';
            if (searchInput) searchInput.value = '';
            syncFilterPills();
            updateCards();
          });
        }
        return;
      }

      grid.innerHTML = filtered
        .map(
          (p) => `
          <article class="card" data-category="${p.category}">
            <div class="card__media card__media--square">
              <span class="badge badge--dark card__overlay-badge">${p.badge}</span>
              <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="card__body">
              <div class="card__meta">
                <span>${p.category}</span>
                <span>•</span>
                <span class="tabular">${p.efficiency}% Eff.</span>
              </div>
              <h3 class="card__title">${p.name}</h3>
              <p>${p.summary}</p>
              <div class="spec-list">
                <span class="spec-chip">${p.warranty}</span>
                <span class="spec-chip tabular">${p.powerWatts >= 1000 ? (p.powerWatts / 1000).toFixed(1) + ' kW' : p.powerWatts + ' W'}</span>
              </div>
              <div class="card__footer">
                <div>
                  <span style="font-size:0.75rem;color:var(--text-muted);display:block;">Est. Hardware Unit</span>
                  <strong class="tabular" style="font-size:1.25rem;font-family:var(--font-heading);">$${p.price.toLocaleString()}</strong>
                </div>
                <div style="display:flex;gap:0.45rem;align-items:center;">
                  <button type="button" class="btn ${compareIds.has(p.id) ? 'btn--lime' : 'btn--outline'} btn--sm" data-compare-id="${p.id}">
                    ${compareIds.has(p.id) ? 'Added' : '+ Compare'}
                  </button>
                  <a href="product-details.html?id=${encodeURIComponent(p.id)}" class="btn btn--primary btn--sm">
                    Specs
                  </a>
                </div>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-compare-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-compare-id');
      if (compareIds.has(id)) {
        compareIds.delete(id);
      } else {
        if (compareIds.size >= 3) {
          if (window.SunGridUI) window.SunGridUI.showToast('You can compare up to 3 hardware units at once.', 'warn');
          return;
        }
        compareIds.add(id);
      }
      syncCompareTray();
      updateCards();
    });

    if (compareOpenBtn && compareBackdrop && compareBody) {
      compareOpenBtn.addEventListener('click', () => {
        const selected = products.filter((p) => compareIds.has(p.id));
        if (!selected.length) return;
        compareBody.innerHTML = `
          <table class="spec-table">
            <thead>
              <tr>
                <th>Specification</th>
                ${selected.map((p) => `<th>${p.name}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              <tr><th>Category</th>${selected.map((p) => `<td>${p.category}</td>`).join('')}</tr>
              <tr><th>Peak Efficiency</th>${selected.map((p) => `<td class="tabular"><strong>${p.efficiency}%</strong></td>`).join('')}</tr>
              <tr><th>Rated Output</th>${selected.map((p) => `<td class="tabular">${p.powerWatts >= 1000 ? (p.powerWatts / 1000).toFixed(1) + ' kW' : p.powerWatts + ' W'}</td>`).join('')}</tr>
              <tr><th>Warranty</th>${selected.map((p) => `<td>${p.warranty}</td>`).join('')}</tr>
              <tr><th>Est. Unit Price</th>${selected.map((p) => `<td class="tabular"><strong>$${p.price.toLocaleString()}</strong></td>`).join('')}</tr>
              <tr><th>Action</th>${selected.map((p) => `<td><a href="product-details.html?id=${encodeURIComponent(p.id)}" class="btn btn--primary btn--sm">Inspect</a></td>`).join('')}</tr>
            </tbody>
          </table>`;
        compareBackdrop.classList.add('is-open');
      });
    }

    if (compareCloseBtn && compareBackdrop) {
      compareCloseBtn.addEventListener('click', () => compareBackdrop.classList.remove('is-open'));
      compareBackdrop.addEventListener('click', (e) => {
        if (e.target === compareBackdrop) compareBackdrop.classList.remove('is-open');
      });
    }

    if (compareClearBtn) {
      compareClearBtn.addEventListener('click', () => {
        compareIds.clear();
        syncCompareTray();
        updateCards();
      });
    }

    function syncFilterPills() {
      if (!categoryBar) return;
      categoryBar.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-filter') === activeCat);
      });
    }

    if (categoryBar) {
      categoryBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        activeCat = btn.getAttribute('data-filter');
        syncFilterPills();
        updateCards();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        updateCards();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        updateCards();
      });
    }

    syncFilterPills();
    updateCards();
  }

  function renderProjectsCatalog() {
    const grid = document.getElementById('projects-grid');
    if (!grid || !window.SunGridData) return;

    const { projects } = window.SunGridData;
    const filterBar = document.getElementById('projects-filters');
    const searchInput = document.getElementById('projects-search');
    let activeCat = 'All';
    let searchTerm = '';

    function updateCards() {
      const filtered = projects.filter((proj) => {
        const matchCat = activeCat === 'All' || proj.category === activeCat;
        const q = searchTerm.trim().toLowerCase();
        const matchSearch =
          !q ||
          proj.title.toLowerCase().includes(q) ||
          proj.location.toLowerCase().includes(q) ||
          proj.capacity.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      grid.innerHTML = filtered
        .map(
          (proj) => `
          <article class="card">
            <div class="card__media">
              <span class="badge badge--dark card__overlay-badge">${proj.category}</span>
              <img src="${proj.image}" alt="${proj.title}" loading="lazy">
            </div>
            <div class="card__body">
              <div class="card__meta">
                <span>${proj.location}</span>
                <span>•</span>
                <span>${proj.completion}</span>
              </div>
              <h3 class="card__title">${proj.title}</h3>
              <p>${proj.summary}</p>
              <div class="spec-list">
                <span class="spec-chip tabular">${proj.capacity}</span>
                <span class="spec-chip tabular">${proj.annualGen}</span>
                <span class="spec-chip tabular">${proj.co2Offset} CO2 saved</span>
              </div>
              <div class="card__footer">
                <span style="font-size:0.84rem;color:var(--text-muted);">Commissioned Case Study</span>
                <a href="project-details.html?project=${encodeURIComponent(proj.id)}" class="btn btn--primary btn--sm">
                  Case Study
                  <svg class="icon-directional" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        activeCat = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateCards();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        updateCards();
      });
    }

    updateCards();
  }

  function renderSolutionsCatalog() {
    const grid = document.getElementById('solutions-grid');
    if (!grid || !window.SunGridData) return;

    const { solutions } = window.SunGridData;
    const filterBar = document.getElementById('solutions-filters');
    let activeCat = 'All';

    function updateCards() {
      const filtered = solutions.filter((s) => activeCat === 'All' || s.category === activeCat);
      grid.innerHTML = filtered
        .map(
          (sol) => `
          <article class="card">
            <div class="card__media">
              <span class="badge badge--dark card__overlay-badge">${sol.category}</span>
              <img src="${sol.image}" alt="${sol.title}" loading="lazy">
            </div>
            <div class="card__body">
              <div class="card__meta">
                <span class="tabular">${sol.capacityRange}</span>
                <span>•</span>
                <span>Payback: ${sol.payback}</span>
              </div>
              <h3 class="card__title">${sol.title}</h3>
              <p>${sol.description}</p>
              <div class="spec-list">
                ${sol.highlights.slice(0, 2).map((h) => `<span class="spec-chip">${h.split(' ').slice(0, 4).join(' ')}...</span>`).join('')}
              </div>
              <div class="card__footer">
                <a href="request-quote.html?solution=${encodeURIComponent(sol.id)}" class="btn btn--outline btn--sm">Request Quote</a>
                <a href="solution-details.html?solution=${encodeURIComponent(sol.id)}" class="btn btn--primary btn--sm">
                  Architecture
                  <svg class="icon-directional" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        activeCat = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateCards();
      });
    }

    updateCards();
  }

  function renderBlogCatalog() {
    const grid = document.getElementById('blog-grid');
    if (!grid || !window.SunGridData) return;

    const { articles } = window.SunGridData;
    const filterBar = document.getElementById('blog-filters');
    const searchInput = document.getElementById('blog-search');
    let activeCat = 'All';
    let searchTerm = '';

    function updateCards() {
      const filtered = articles.filter((a) => {
        const matchCat = activeCat === 'All' || a.category === activeCat;
        const q = searchTerm.trim().toLowerCase();
        const matchSearch =
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.author.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      grid.innerHTML = filtered
        .map(
          (art) => `
          <article class="card">
            <div class="card__media">
              <span class="badge badge--dark card__overlay-badge">${art.category}</span>
              <img src="${art.image}" alt="${art.title}" loading="lazy">
            </div>
            <div class="card__body">
              <div class="card__meta">
                <span>${art.date}</span>
                <span>•</span>
                <span>${art.readTime}</span>
              </div>
              <h3 class="card__title">${art.title}</h3>
              <p>${art.excerpt}</p>
              <div class="card__footer">
                <span style="font-size:0.84rem;font-weight:600;color:var(--text-primary);">${art.author}</span>
                <a href="blog-details.html?article=${encodeURIComponent(art.id)}" class="btn btn--primary btn--sm">
                  Read Article
                  <svg class="icon-directional" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        activeCat = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateCards();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        updateCards();
      });
    }

    updateCards();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderProductsCatalog();
    renderProjectsCatalog();
    renderSolutionsCatalog();
    renderBlogCatalog();
  });
})();
