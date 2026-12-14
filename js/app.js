/* ==========================================================================
   Anan Research — Interactive Blog Engine (AlignUI v1.2 Interaction Layer)
   Handles: Category filtering, inline search, Command Menu (⌘K / /),
   Integrated Original HTML Report Viewer + Executive Brief toggle,
   Longform Essay Reader with TOC & Reading Progress, Bookmarks,
   Theme/Accent/Radius Customizer, Accordion, Newsletter & Toast feedback.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.ANAN_DATA;
  if (!DATA) return;

  const darkMql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const getSystemTheme = () => (darkMql && darkMql.matches) ? 'dark' : 'light';

  // ---- Application State ----
  const state = {
    activeCategory: 'all',
    inlineQuery: '',
    coverageFilter: 'all',
    savedIds: loadJSON('anan_saved_ids', []),
    theme: getSystemTheme(),
    accent: localStorage.getItem('anan_accent') || 'blue',
    radius: localStorage.getItem('anan_radius') || 'medium',
    largeFont: false,
    readerArticleId: null,
    readerViewMode: 'full', // 'full' (original interactive report iframe) | 'brief' (structured summary)
    commandOpen: false,
    commandSelectedIndex: 0,
    commandItems: []
  };

  // ---- Utilities ----
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getBadgeClass(tone) {
    const map = {
      blue: 'badge-lighter-blue',
      green: 'badge-lighter-green',
      orange: 'badge-lighter-orange',
      teal: 'badge-lighter-teal',
      yellow: 'badge-lighter-yellow'
    };
    return map[tone] || 'badge-lighter-neutral';
  }

  function isSaved(id) {
    return state.savedIds.includes(id);
  }

  // ---- Toast Notification (AlignUI) ----
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </span>
      <span>${escapeHTML(message)}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 2800);
  }

  // ---- Theme, Accent & Radius Management ----
  function applyAppearance() {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-accent', state.accent);
    root.setAttribute('data-radius', state.radius);

    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.setTheme === state.theme);
    });
    document.querySelectorAll('[data-set-accent]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.setAccent === state.accent);
    });
    document.querySelectorAll('[data-set-radius]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.setRadius === state.radius);
    });
  }

  function setTheme(theme) {
    state.theme = theme;
    applyAppearance();
  }

  if (darkMql) {
    const onSysTheme = () => setTheme(getSystemTheme());
    if (typeof darkMql.addEventListener === 'function') darkMql.addEventListener('change', onSysTheme);
    else if (typeof darkMql.addListener === 'function') darkMql.addListener(onSysTheme);
  }

  function setAccent(accent) {
    state.accent = accent;
    localStorage.setItem('anan_accent', accent);
    applyAppearance();
  }

  function setRadius(radius) {
    state.radius = radius;
    localStorage.setItem('anan_radius', radius);
    applyAppearance();
  }

  // ---- Bookmarks ----
  function updateSavedCountUI() {
    const badge = document.getElementById('saved-count-badge');
    if (badge) {
      const count = state.savedIds.length;
      badge.dataset.count = String(count);
      badge.textContent = count > 0 ? String(count) : '';
    }
  }

  function toggleBookmark(articleId, event) {
    if (event) event.stopPropagation();
    const idx = state.savedIds.indexOf(articleId);
    if (idx === -1) {
      state.savedIds.push(articleId);
      showToast('已加入我的研报收藏');
    } else {
      state.savedIds.splice(idx, 1);
      showToast('已从收藏中移除');
    }
    saveJSON('anan_saved_ids', state.savedIds);
    updateSavedCountUI();
    renderCategoryTabs();
    renderFeatured();
    renderArticles();
    if (state.readerArticleId === articleId) {
      renderReaderTopbar(DATA.articles.find((a) => a.id === articleId));
    }
  }

  // ---- Render Featured Spotlight Report ----
  function renderFeatured() {
    const slot = document.getElementById('featured-slot');
    if (!slot) return;
    const article = DATA.articles.find((a) => a.featured) || DATA.articles[0];
    if (!article) return;

    const saved = isSaved(article.id);
    const kpiHTML = (article.kpis || [])
      .map(
        (k) => `
        <div>
          <div class="kpi-item-label">${escapeHTML(k.label)}</div>
          <div class="kpi-item-value tabular-nums">${escapeHTML(k.value)}</div>
        </div>`
      )
      .join('');

    slot.innerHTML = `
      <article class="featured-card">
        <div class="featured-media" data-open-article="${article.id}" data-open-mode="full" style="cursor:pointer;">
          <img src="${article.cover}" alt="${escapeHTML(article.title)}" loading="eager" />
          <span class="featured-media-badge">${escapeHTML(article.ticker)}</span>
        </div>
        <div class="featured-body">
          <div>
            <div class="featured-meta">
              <span class="badge badge-square ${getBadgeClass(article.badgeTone)}">${escapeHTML(article.categoryLabel)}</span>
              <span class="badge badge-square badge-lighter-neutral">${escapeHTML(article.readTime)}</span>
              <span class="article-date">${escapeHTML(article.date)}</span>
            </div>
            <h3 class="title-h5 featured-title" data-open-article="${article.id}" data-open-mode="full">
              ${escapeHTML(article.title)}
            </h3>
            <p class="paragraph-sm">${escapeHTML(article.excerpt)}</p>
          </div>

          <div class="featured-kpis">${kpiHTML}</div>

          <div class="featured-actions">
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" class="btn btn-fancy-primary btn-sm" data-open-article="${article.id}" data-open-mode="full">
                阅读完整交互研报
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
              <button type="button" class="btn btn-stroke btn-sm" data-open-article="${article.id}" data-open-mode="brief">
                核心摘要导读
              </button>
            </div>

            <button
              type="button"
              class="btn btn-stroke btn-icon-sm bookmark-btn ${saved ? 'is-saved' : ''}"
              data-toggle-bookmark="${article.id}"
              title="${saved ? '取消收藏' : '收藏研报'}"
              aria-label="${saved ? '取消收藏' : '收藏研报'}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // ---- Render Category Tabs ----
  function renderCategoryTabs() {
    const container = document.getElementById('category-tabs');
    if (!container) return;

    container.innerHTML = DATA.categories
      .map((cat) => {
        let count = 0;
        if (cat.id === 'all') count = DATA.articles.length;
        else if (cat.id === 'saved') count = state.savedIds.length;
        else count = DATA.articles.filter((a) => a.category === cat.id).length;

        const active = state.activeCategory === cat.id;
        return `
          <button
            type="button"
            class="segment-btn ${active ? 'is-active' : ''}"
            role="tab"
            aria-selected="${active}"
            data-category-id="${cat.id}"
          >
            <span>${escapeHTML(cat.label)}</span>
            <span class="segment-count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  // ---- Render Articles Grid ----
  function renderArticles() {
    const grid = document.getElementById('articles-grid');
    if (!grid) return;

    const q = state.inlineQuery.trim().toLowerCase();
    const filtered = DATA.articles.filter((a) => {
      if (state.activeCategory === 'saved') {
        if (!isSaved(a.id)) return false;
      } else if (state.activeCategory !== 'all' && a.category !== state.activeCategory) {
        return false;
      }
      if (!q) return true;
      const hay = [a.title, a.subtitle, a.excerpt, a.ticker, a.company, a.categoryLabel, ...(a.tags || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="title-h6" style="margin-bottom:6px;">
            ${state.activeCategory === 'saved' ? '暂无收藏的研报' : '没有找到匹配的研究档案'}
          </div>
          <p class="paragraph-sm" style="margin-bottom:16px;">
            ${state.activeCategory === 'saved' ? '点击任意文章卡片右下角的书签图标，即可将重点研报加入收藏清单。' : '可以尝试更换关键词，或重置分类筛选查看全部内容。'}
          </p>
          <button type="button" class="btn btn-stroke btn-sm" id="btn-reset-filters">查看全部研报</button>
        </div>
      `;
      const resetBtn = document.getElementById('btn-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.activeCategory = 'all';
          state.inlineQuery = '';
          const input = document.getElementById('inline-article-search');
          if (input) input.value = '';
          renderCategoryTabs();
          renderArticles();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((a) => {
        const saved = isSaved(a.id);
        const isReport = a.type === 'report';
        const mediaHTML = a.cover
          ? `
            <div class="article-card-media" data-open-article="${a.id}" data-open-mode="full">
              <img src="${a.cover}" alt="${escapeHTML(a.title)}" loading="lazy" />
              <span class="article-card-ticker">${escapeHTML(a.ticker)}</span>
            </div>`
          : '';

        const tagsHTML = (a.tags || [])
          .slice(0, 4)
          .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
          .join('');

        return `
          <article class="article-card">
            ${mediaHTML}
            <div class="article-card-body">
              <div class="article-card-top">
                <div class="article-card-meta-left">
                  <span class="badge badge-square ${getBadgeClass(a.badgeTone)}">${escapeHTML(a.categoryLabel)}</span>
                  ${!a.cover ? `<span class="badge badge-square badge-lighter-neutral font-mono">${escapeHTML(a.ticker)}</span>` : ''}
                  ${isReport ? `<span class="status-badge" style="height:22px;"><span class="status-dot status-dot-success"></span>完整研报</span>` : ''}
                </div>
                <span class="article-date">${escapeHTML(a.date)}</span>
              </div>

              <h3 class="article-card-title" data-open-article="${a.id}" data-open-mode="full">
                ${escapeHTML(a.title)}
              </h3>

              <p class="article-card-excerpt">${escapeHTML(a.excerpt)}</p>

              <div class="article-highlights">${tagsHTML}</div>

              <div class="article-card-footer">
                <span class="paragraph-xs">${escapeHTML(a.readTime)}</span>
                <div class="article-footer-actions">
                  ${
                    isReport
                      ? `<button type="button" class="btn btn-ghost btn-xs" data-open-article="${a.id}" data-open-mode="brief">导读</button>`
                      : ''
                  }
                  <button type="button" class="btn btn-stroke btn-xs" data-open-article="${a.id}" data-open-mode="full">
                    ${isReport ? '打开研报' : '阅读全文'} →
                  </button>
                  <button
                    type="button"
                    class="btn btn-stroke btn-icon-sm bookmark-btn ${saved ? 'is-saved' : ''}"
                    data-toggle-bookmark="${a.id}"
                    title="${saved ? '取消收藏' : '收藏'}"
                    aria-label="${saved ? '取消收藏' : '收藏'}"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ---- Render Company Coverage Data Table (AlignUI Data Table) ----
  function renderCoverageTable() {
    const tbody = document.getElementById('coverage-tbody');
    if (!tbody) return;

    const rows = DATA.coverage.filter((item) => {
      if (state.coverageFilter === 'all') return true;
      if (state.coverageFilter === 'published') return item.status === 'published';
      return item.status !== 'published';
    });

    tbody.innerHTML = rows
      .map((item) => {
        const actionBtn = item.articleId
          ? `<button type="button" class="btn btn-stroke btn-xs" data-open-article="${item.articleId}" data-open-mode="full">阅读研报 →</button>`
          : `<span class="paragraph-xs" style="color:var(--text-soft-400);">资料整理中</span>`;

        return `
          <tr>
            <td>
              <div class="company-cell">
                <span class="company-monogram">${escapeHTML(item.monogram)}</span>
                <div>
                  <div class="company-name">${escapeHTML(item.name)}</div>
                  <div class="company-ticker">${escapeHTML(item.ticker)} · ${escapeHTML(item.market)}</div>
                </div>
              </div>
            </td>
            <td><span class="label-sm" style="color:var(--text-sub-600);">${escapeHTML(item.focus)}</span></td>
            <td>
              <div class="font-mono tabular-nums" style="font-size:0.8125rem; font-weight:500;">${escapeHTML(item.metricLabel)}</div>
              <div class="paragraph-xs">${escapeHTML(item.metricSub)}</div>
            </td>
            <td style="max-width:240px;"><span class="paragraph-xs" style="color:var(--text-sub-600);">${escapeHTML(item.moat)}</span></td>
            <td>
              <span class="status-badge">
                <span class="status-dot status-dot-${item.statusDot}"></span>
                ${escapeHTML(item.statusLabel)}
              </span>
            </td>
            <td style="text-align:right;">${actionBtn}</td>
          </tr>
        `;
      })
      .join('');
  }

  // ---- Render Investment Principles Accordion ----
  function renderPrinciples() {
    const container = document.getElementById('principles-accordion');
    if (!container) return;

    container.innerHTML = DATA.principles
      .map(
        (p, idx) => `
        <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
          <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span class="accordion-trigger-left">
              <span class="accordion-index">${escapeHTML(p.num)}</span>
              <span class="accordion-title">${escapeHTML(p.title)}</span>
            </span>
            <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <div class="accordion-panel">
            <div class="accordion-panel-inner">
              <div class="accordion-body">${escapeHTML(p.body)}</div>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const wasOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !wasOpen);
        trigger.setAttribute('aria-expanded', String(!wasOpen));
      });
    });
  }

  // ---- Render Books Shelf ----
  function renderBooks() {
    const grid = document.getElementById('books-grid');
    if (!grid) return;

    grid.innerHTML = DATA.books
      .map(
        (b) => `
        <article class="book-card">
          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
              <span class="badge badge-square badge-lighter-neutral">${escapeHTML(b.tag)}</span>
              <span class="font-mono tabular-nums" style="font-size:0.75rem; color:var(--text-soft-400);">${b.progress}%</span>
            </div>
            <h3 class="title-h6">${escapeHTML(b.title)}</h3>
            <div class="book-author">${escapeHTML(b.author)}</div>
            <p class="book-quote">${escapeHTML(b.quote)}</p>
          </div>

          <div>
            <div class="book-progress-meta">
              <span>${escapeHTML(b.note)}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${b.progress}%;"></div>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  // ---- Full-Screen Reader & Integrated Original HTML Report Viewer ----
  function openArticle(articleId, mode = 'full') {
    const article = DATA.articles.find((a) => a.id === articleId);
    if (!article) return;

    state.readerArticleId = articleId;
    state.readerViewMode = article.type === 'report' ? mode : 'essay';

    const overlay = document.getElementById('reader-overlay');
    const tickerBadge = document.getElementById('reader-ticker-badge');
    const crumbTitle = document.getElementById('reader-breadcrumb-title');
    if (tickerBadge) tickerBadge.textContent = article.ticker;
    if (crumbTitle) crumbTitle.textContent = article.title;

    renderReaderTopbar(article);
    renderReaderBody(article);

    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const scrollBody = document.getElementById('reader-scroll-body');
    if (scrollBody) scrollBody.scrollTop = 0;
    updateReaderProgress();
  }

  function closeReader() {
    const overlay = document.getElementById('reader-overlay');
    const scrollBody = document.getElementById('reader-scroll-body');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    state.readerArticleId = null;
    // Clear iframe after closing transition so memory stays clean
    setTimeout(() => {
      if (!state.readerArticleId && scrollBody) {
        scrollBody.innerHTML = '';
      }
    }, 240);
  }

  function renderReaderTopbar(article) {
    const actions = document.getElementById('reader-topbar-actions');
    if (!actions || !article) return;

    const saved = isSaved(article.id);
    if (article.type === 'report') {
      actions.innerHTML = `
        <div class="segmented-control" style="padding:3px;">
          <button type="button" class="segment-btn ${state.readerViewMode === 'full' ? 'is-active' : ''}" id="btn-mode-full" style="height:26px; padding:0 10px; font-size:0.75rem;">
            完整原版研报
          </button>
          <button type="button" class="segment-btn ${state.readerViewMode === 'brief' ? 'is-active' : ''}" id="btn-mode-brief" style="height:26px; padding:0 10px; font-size:0.75rem;">
            核心摘要导读
          </button>
        </div>
        <a href="${article.reportUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-stroke btn-sm" title="在新标签页独立打开完整研报">
          新窗口打开
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        </a>
        <button type="button" class="btn btn-stroke btn-icon-sm bookmark-btn ${saved ? 'is-saved' : ''}" id="btn-reader-bookmark" title="${saved ? '取消收藏' : '收藏'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        </button>
      `;

      document.getElementById('btn-mode-full')?.addEventListener('click', () => {
        state.readerViewMode = 'full';
        renderReaderTopbar(article);
        renderReaderBody(article);
      });
      document.getElementById('btn-mode-brief')?.addEventListener('click', () => {
        state.readerViewMode = 'brief';
        renderReaderTopbar(article);
        renderReaderBody(article);
      });
    } else {
      actions.innerHTML = `
        <button type="button" class="btn btn-stroke btn-sm" id="btn-reader-font">
          ${state.largeFont ? '标准字号' : '舒适大字'}
        </button>
        <button type="button" class="btn btn-stroke btn-sm" id="btn-reader-share">
          复制链接
        </button>
        <button type="button" class="btn btn-stroke btn-icon-sm bookmark-btn ${saved ? 'is-saved' : ''}" id="btn-reader-bookmark" title="${saved ? '取消收藏' : '收藏'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        </button>
      `;

      document.getElementById('btn-reader-font')?.addEventListener('click', () => {
        state.largeFont = !state.largeFont;
        const prose = document.getElementById('prose-content-el');
        if (prose) prose.classList.toggle('is-large', state.largeFont);
        renderReaderTopbar(article);
      });
      document.getElementById('btn-reader-share')?.addEventListener('click', () => {
        copyText(window.location.href.split('#')[0] + '#article-' + article.id, '已复制文章链接');
      });
    }

    document.getElementById('btn-reader-bookmark')?.addEventListener('click', () => {
      toggleBookmark(article.id);
    });
  }

  function renderReaderBody(article) {
    const body = document.getElementById('reader-scroll-body');
    if (!body || !article) return;

    // Mode 1: Original Full Interactive Report embedded cleanly
    if (article.type === 'report' && state.readerViewMode === 'full') {
      body.innerHTML = `
        <div class="report-iframe-container">
          <iframe
            class="report-iframe"
            src="${article.reportUrl}"
            title="${escapeHTML(article.title)}"
          ></iframe>
        </div>
      `;
      document.getElementById('reader-progress-fill').style.width = '100%';
      return;
    }

    // Neighbor articles for bottom navigation
    const idx = DATA.articles.findIndex((a) => a.id === article.id);
    const prev = idx > 0 ? DATA.articles[idx - 1] : null;
    const next = idx < DATA.articles.length - 1 ? DATA.articles[idx + 1] : null;

    const navFooterHTML = `
      <div class="reader-nav-footer">
        ${
          prev
            ? `<button type="button" class="btn btn-stroke btn-sm" data-open-article="${prev.id}" data-open-mode="full">← 上一篇：${escapeHTML(prev.company)}</button>`
            : '<span></span>'
        }
        ${
          next
            ? `<button type="button" class="btn btn-stroke btn-sm" data-open-article="${next.id}" data-open-mode="full">下一篇：${escapeHTML(next.company)} →</button>`
            : '<span></span>'
        }
      </div>
    `;

    // Mode 2: Executive Brief Summary for Reports
    if (article.type === 'report' && state.readerViewMode === 'brief') {
      const kpiHTML = (article.kpis || [])
        .map(
          (k) => `
          <div>
            <div class="kpi-item-label">${escapeHTML(k.label)}</div>
            <div class="kpi-item-value tabular-nums">${escapeHTML(k.value)}</div>
          </div>`
        )
        .join('');

      const chaptersHTML = (article.chapters || [])
        .map((c) => `<li>${escapeHTML(c)}</li>`)
        .join('');

      body.innerHTML = `
        <div class="prose-layout" style="grid-template-columns:minmax(0, 780px); justify-content:center;">
          <article class="prose-article">
            <header class="prose-header">
              <div class="featured-meta">
                <span class="badge badge-square ${getBadgeClass(article.badgeTone)}">${escapeHTML(article.categoryLabel)}</span>
                <span class="badge badge-square badge-lighter-neutral font-mono">${escapeHTML(article.ticker)}</span>
                <span class="article-date">${escapeHTML(article.date)} · ${escapeHTML(article.readTime)}</span>
              </div>
              <h1 class="title-h2" style="margin-bottom:12px;">${escapeHTML(article.title)}</h1>
              <p class="paragraph-lg">${escapeHTML(article.subtitle)}</p>
            </header>

            ${article.cover ? `<img class="prose-cover" src="${article.cover}" alt="${escapeHTML(article.title)}" />` : ''}

            <div class="featured-kpis" style="margin-bottom:28px;">${kpiHTML}</div>

            <div class="prose-content">
              <h2>研报核心导读</h2>
              <p>${escapeHTML(article.excerpt)}</p>

              <h2>原版完整交互研报章节目录</h2>
              <ol>${chaptersHTML}</ol>

              <div class="prose-callout" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
                <div>
                  <div class="prose-callout-title">准备深入阅读完整数据、图表与交互核查清单？</div>
                  <p style="margin-bottom:0; font-size:0.875rem;">点击右侧按钮切换回完整交互式原版研报，或在新标签页全屏阅览。</p>
                </div>
                <div style="display:flex; gap:8px;">
                  <button type="button" class="btn btn-fancy-primary btn-sm" id="btn-brief-to-full">切换完整原版研报</button>
                  <a href="${article.reportUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-stroke btn-sm">新窗口打开</a>
                </div>
              </div>
            </div>

            ${navFooterHTML}
          </article>
        </div>
      `;

      document.getElementById('btn-brief-to-full')?.addEventListener('click', () => {
        state.readerViewMode = 'full';
        renderReaderTopbar(article);
        renderReaderBody(article);
      });
      return;
    }

    // Mode 3: Longform Essay Reader with Sticky TOC
    const tocHTML = (article.toc || [])
      .map(
        (t, i) => `
        <li>
          <a href="#${t.id}" class="toc-link ${i === 0 ? 'is-active' : ''}" data-toc-target="${t.id}">
            ${escapeHTML(t.title)}
          </a>
        </li>`
      )
      .join('');

    body.innerHTML = `
      <div class="prose-layout">
        <article class="prose-article">
          <header class="prose-header">
            <div class="featured-meta">
              <span class="badge badge-square ${getBadgeClass(article.badgeTone)}">${escapeHTML(article.categoryLabel)}</span>
              <span class="badge badge-square badge-lighter-neutral font-mono">${escapeHTML(article.ticker)}</span>
              <span class="article-date">${escapeHTML(article.date)} · ${escapeHTML(article.readTime)}</span>
            </div>
            <h1 class="title-h2" style="margin-bottom:12px;">${escapeHTML(article.title)}</h1>
            <p class="paragraph-lg">${escapeHTML(article.subtitle)}</p>
          </header>

          <div class="prose-content ${state.largeFont ? 'is-large' : ''}" id="prose-content-el">
            ${article.content}
          </div>

          ${navFooterHTML}
        </article>

        <aside class="prose-toc" aria-label="文章目录">
          <div class="toc-heading">目录索引</div>
          <ul class="toc-list">${tocHTML}</ul>
        </aside>
      </div>
    `;

    // TOC smooth scroll inside reader container
    body.querySelectorAll('[data-toc-target]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = body.querySelector('#' + link.dataset.tocTarget);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function updateReaderProgress() {
    const body = document.getElementById('reader-scroll-body');
    const bar = document.getElementById('reader-progress-fill');
    if (!body || !bar) return;
    const max = body.scrollHeight - body.clientHeight;
    if (max <= 0) {
      bar.style.width = '0%';
      return;
    }
    const pct = Math.min(100, Math.max(0, (body.scrollTop / max) * 100));
    bar.style.width = pct.toFixed(1) + '%';

    // Update active TOC heading
    const headings = body.querySelectorAll('.prose-content h2[id]');
    if (headings.length > 0) {
      let currentId = headings[0].id;
      headings.forEach((h) => {
        const rect = h.getBoundingClientRect();
        if (rect.top <= 140) currentId = h.id;
      });
      body.querySelectorAll('.toc-link').forEach((link) => {
        link.classList.toggle('is-active', link.dataset.tocTarget === currentId);
      });
    }
  }

  // ---- Command Menu (AlignUI Command.Dialog ⌘K / /) ----
  function openCommandMenu() {
    state.commandOpen = true;
    state.commandSelectedIndex = 0;
    const backdrop = document.getElementById('command-backdrop');
    const input = document.getElementById('command-input');
    backdrop.classList.add('is-open');
    input.value = '';
    renderCommandResults('');
    setTimeout(() => input.focus(), 40);
  }

  function closeCommandMenu() {
    state.commandOpen = false;
    document.getElementById('command-backdrop')?.classList.remove('is-open');
  }

  function renderCommandResults(query) {
    const list = document.getElementById('command-list');
    if (!list) return;
    const q = query.trim().toLowerCase();

    const matchedArticles = DATA.articles.filter((a) => {
      if (!q) return true;
      return [a.title, a.company, a.ticker, a.categoryLabel, ...(a.tags || [])]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    const quickCommands = [
      {
        id: 'cmd-toggle-theme',
        title: state.theme === 'dark' ? '切换为浅色模式 (Light Mode)' : '切换为深色模式 (Dark Mode)',
        sub: 'AlignUI 明暗外观切换',
        badge: '主题',
        run: () => {
          setTheme(state.theme === 'dark' ? 'light' : 'dark');
          showToast(state.theme === 'dark' ? '已切换至深色模式' : '已切换至浅色模式');
        }
      },
      {
        id: 'cmd-coverage',
        title: '跳转到公司覆盖清单 (Coverage Universe)',
        sub: '查看 GOOGL、ONON、MO、AAPL、COST 等跟踪标的',
        badge: '导航',
        run: () => {
          document.getElementById('coverage')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        id: 'cmd-saved',
        title: `查看我的研报收藏 (${state.savedIds.length})`,
        sub: '快速筛选已收藏的文章与研报',
        badge: '收藏',
        run: () => {
          state.activeCategory = 'saved';
          renderCategoryTabs();
          renderArticles();
          document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    ].filter((c) => !q || (c.title + ' ' + c.sub).toLowerCase().includes(q));

    state.commandItems = [];
    let html = '';

    if (matchedArticles.length > 0) {
      html += `<div class="command-group-label">深度研报与文章</div>`;
      matchedArticles.forEach((a) => {
        const idx = state.commandItems.length;
        state.commandItems.push({
          run: () => openArticle(a.id, 'full')
        });
        html += `
          <button type="button" class="command-item ${idx === state.commandSelectedIndex ? 'is-selected' : ''}" data-cmd-idx="${idx}">
            <span class="command-item-main">
              <span class="command-item-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
              </span>
              <span style="min-width:0;">
                <span class="command-item-title" style="display:block;">${escapeHTML(a.title)}</span>
                <span class="command-item-sub" style="display:block;">${escapeHTML(a.ticker)} · ${escapeHTML(a.categoryLabel)}</span>
              </span>
            </span>
            <span class="badge badge-square ${getBadgeClass(a.badgeTone)}">${a.type === 'report' ? '研报' : '框架'}</span>
          </button>
        `;
      });
    }

    if (quickCommands.length > 0) {
      html += `<div class="command-group-label">快捷操作</div>`;
      quickCommands.forEach((cmd) => {
        const idx = state.commandItems.length;
        state.commandItems.push({ run: cmd.run });
        html += `
          <button type="button" class="command-item ${idx === state.commandSelectedIndex ? 'is-selected' : ''}" data-cmd-idx="${idx}">
            <span class="command-item-main">
              <span class="command-item-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
              <span style="min-width:0;">
                <span class="command-item-title" style="display:block;">${escapeHTML(cmd.title)}</span>
                <span class="command-item-sub" style="display:block;">${escapeHTML(cmd.sub)}</span>
              </span>
            </span>
            <span class="badge badge-square badge-lighter-neutral">${escapeHTML(cmd.badge)}</span>
          </button>
        `;
      });
    }

    if (!html) {
      html = `<div style="padding:28px 16px; text-align:center; color:var(--text-soft-400); font-size:0.875rem;">未找到与 “${escapeHTML(query)}” 相关的内容</div>`;
    }

    list.innerHTML = html;
  }

  function updateCommandSelection() {
    const list = document.getElementById('command-list');
    if (!list) return;
    list.querySelectorAll('.command-item').forEach((el) => {
      const active = Number(el.dataset.cmdIdx) === state.commandSelectedIndex;
      el.classList.toggle('is-selected', active);
      if (active) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => showToast(successMsg));
    } else {
      showToast(successMsg);
    }
  }

  // ---- Event Wiring ----
  function bindEvents() {
    // Delegate article opening & bookmarking across page and reader
    document.addEventListener('click', (e) => {
      const bmBtn = e.target.closest('[data-toggle-bookmark]');
      if (bmBtn) {
        toggleBookmark(bmBtn.dataset.toggleBookmark, e);
        return;
      }

      const openEl = e.target.closest('[data-open-article]');
      if (openEl) {
        openArticle(openEl.dataset.openArticle, openEl.dataset.openMode || 'full');
        return;
      }

      const catBtn = e.target.closest('[data-category-id]');
      if (catBtn) {
        state.activeCategory = catBtn.dataset.categoryId;
        renderCategoryTabs();
        renderArticles();
        return;
      }

      const ddTrigger = e.target.closest('[data-dropdown-trigger]');
      if (ddTrigger) {
        const item = ddTrigger.closest('.nav-item');
        const wasOpen = item.classList.contains('is-open');
        document.querySelectorAll('.nav-item.is-open').forEach((el) => {
          el.classList.remove('is-open');
          el.querySelector('[data-dropdown-trigger]')?.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          ddTrigger.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      if (e.target.closest('.nav-dropdown-item')) {
        document.querySelectorAll('.nav-item.is-open').forEach((el) => {
          el.classList.remove('is-open');
          el.querySelector('[data-dropdown-trigger]')?.setAttribute('aria-expanded', 'false');
        });
      }

      const pillarEl = e.target.closest('[data-pillar-filter]');
      if (pillarEl) {
        state.activeCategory = pillarEl.dataset.pillarFilter;
        renderCategoryTabs();
        renderArticles();
        document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const covBtn = e.target.closest('[data-cov-filter]');
      if (covBtn) {
        state.coverageFilter = covBtn.dataset.covFilter;
        document.querySelectorAll('[data-cov-filter]').forEach((b) => {
          b.classList.toggle('is-active', b === covBtn);
        });
        renderCoverageTable();
        return;
      }

      const cmdItem = e.target.closest('[data-cmd-idx]');
      if (cmdItem) {
        const idx = Number(cmdItem.dataset.cmdIdx);
        const item = state.commandItems[idx];
        closeCommandMenu();
        if (item) item.run();
        return;
      }

      // Close nav dropdowns when clicking outside
      if (!e.target.closest('.nav-item')) {
        document.querySelectorAll('.nav-item.is-open').forEach((el) => {
          el.classList.remove('is-open');
          el.querySelector('[data-dropdown-trigger]')?.setAttribute('aria-expanded', 'false');
        });
      }

      // Close customizer popover when clicking outside
      const popover = document.getElementById('customizer-popover');
      const customizerBtn = document.getElementById('btn-theme-customizer');
      if (
        popover?.classList.contains('is-open') &&
        !popover.contains(e.target) &&
        !customizerBtn?.contains(e.target)
      ) {
        popover.classList.remove('is-open');
        customizerBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    // Inline article filter search
    document.getElementById('inline-article-search')?.addEventListener('input', (e) => {
      state.inlineQuery = e.target.value;
      renderArticles();
    });

    // Header saved shortcut
    document.getElementById('btn-header-saved')?.addEventListener('click', () => {
      state.activeCategory = 'saved';
      renderCategoryTabs();
      renderArticles();
      document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Theme Customizer controls
    const customizerBtn = document.getElementById('btn-theme-customizer');
    const customizerPopover = document.getElementById('customizer-popover');
    customizerBtn?.addEventListener('click', () => {
      const open = !customizerPopover.classList.contains('is-open');
      customizerPopover.classList.toggle('is-open', open);
      customizerBtn.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('btn-close-customizer')?.addEventListener('click', () => {
      customizerPopover.classList.remove('is-open');
      customizerBtn?.setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.dataset.setTheme));
    });
    document.querySelectorAll('[data-set-accent]').forEach((btn) => {
      btn.addEventListener('click', () => setAccent(btn.dataset.setAccent));
    });
    document.querySelectorAll('[data-set-radius]').forEach((btn) => {
      btn.addEventListener('click', () => setRadius(btn.dataset.setRadius));
    });

    // Mobile Menu
    const mobileBtn = document.getElementById('btn-mobile-menu');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    mobileBtn?.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Command Menu triggers
    document.getElementById('btn-open-search')?.addEventListener('click', openCommandMenu);
    document.getElementById('btn-mobile-search')?.addEventListener('click', () => {
      mobileDrawer?.classList.remove('is-open');
      openCommandMenu();
    });
    document.getElementById('command-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'command-backdrop') closeCommandMenu();
    });
    document.getElementById('command-input')?.addEventListener('input', (e) => {
      state.commandSelectedIndex = 0;
      renderCommandResults(e.target.value);
    });

    // Reader close & scroll progress
    document.getElementById('btn-reader-close')?.addEventListener('click', closeReader);
    document.getElementById('reader-scroll-body')?.addEventListener('scroll', updateReaderProgress, { passive: true });

    // About shortcuts
    document.getElementById('btn-copy-email')?.addEventListener('click', () => {
      copyText('antuotuo2000@gmail.com', '已复制联系邮箱：antuotuo2000@gmail.com');
    });
    document.getElementById('btn-open-methodology')?.addEventListener('click', () => {
      openArticle('framework-people-culture-moat', 'essay');
    });

    // Newsletter subscription
    document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const email = input.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('请输入有效的电子邮箱地址');
        input.focus();
        return;
      }
      input.value = '';
      showToast('订阅成功！下一份季度研究备忘录将同步发送至您的邮箱');
    });

    // Global Keyboard Shortcuts (⌘K / Ctrl+K / / / Esc / Arrows)
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        state.commandOpen ? closeCommandMenu() : openCommandMenu();
        return;
      }

      if (e.key === '/' && !inInput && !state.commandOpen && !state.readerArticleId) {
        e.preventDefault();
        openCommandMenu();
        return;
      }

      if (e.key === 'Escape') {
        if (state.commandOpen) {
          closeCommandMenu();
        } else if (state.readerArticleId) {
          closeReader();
        } else if (customizerPopover?.classList.contains('is-open')) {
          customizerPopover.classList.remove('is-open');
        }
        return;
      }

      if (state.commandOpen && state.commandItems.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          state.commandSelectedIndex = (state.commandSelectedIndex + 1) % state.commandItems.length;
          updateCommandSelection();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          state.commandSelectedIndex =
            (state.commandSelectedIndex - 1 + state.commandItems.length) % state.commandItems.length;
          updateCommandSelection();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const item = state.commandItems[state.commandSelectedIndex];
          closeCommandMenu();
          if (item) item.run();
        }
      }
    });

    // Scroll-spy for top nav links
    const sections = ['featured', 'articles', 'coverage', 'principles', 'reading', 'about'];
    window.addEventListener(
      'scroll',
      () => {
        let active = 'featured';
        sections.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 140) active = id;
        });
        document.querySelectorAll('.main-nav .nav-link').forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === active);
        });
      },
      { passive: true }
    );
  }

  // ---- Initialize Application ----
  function init() {
    applyAppearance();
    updateSavedCountUI();
    renderFeatured();
    renderCategoryTabs();
    renderArticles();
    renderCoverageTable();
    renderPrinciples();
    renderBooks();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
