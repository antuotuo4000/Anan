/* ==========================================================================
   Anan Research · AlignUI Pro Blocks Report Bridge
   Injects AlignUI Pro side pixel rulers, standalone Home / Blocks navigation,
   live bidirectional Light / Paper / Dark + 5 Accents + 3 Radii + Lang sync,
   and monumental outlined 王安安 / Anan footer across all 4 reports.
   ========================================================================== */
(function () {
  const VALID_THEMES = ['light', 'paper', 'dark'];
  const VALID_ACCENTS = ['blue', 'orange', 'green', 'teal', 'neutral'];
  const VALID_RADII = ['small', 'medium', 'large'];

  function safeGet(key, fallback) {
    try { return window.localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }

  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }

  function readQueryParams() {
    try {
      const p = new URLSearchParams(window.location.search);
      return {
        embed: p.get('embed') === '1',
        theme: p.get('theme'),
        accent: p.get('accent'),
        radius: p.get('radius'),
        lang: p.get('lang')
      };
    } catch (e) {
      return { embed: false, theme: null, accent: null, radius: null, lang: null };
    }
  }

  function updateThemeButtonLabel(theme) {
    const btn = document.getElementById('appbarThemeBtn');
    if (!btn) return;
    const labels = {
      light: '当前肤色：纯白 Light（点击切换暖纸 / 暗夜）',
      paper: '当前肤色：暖纸 Paper（点击切换暗夜 / 纯白）',
      dark: '当前肤色：暗夜 Dark（点击切换纯白 / 暖纸）'
    };
    btn.setAttribute('title', labels[theme] || labels.light);
    btn.setAttribute('data-skin-active', theme);
  }

  function updateFooterWordmark(lang) {
    const t = document.getElementById('anan-report-wm-text');
    if (t) t.textContent = lang === 'en' ? 'Anan' : '王安安';
    const copy = document.getElementById('anan-report-copy');
    if (copy) {
      copy.textContent = lang === 'en'
        ? '© 2026 Anan Research · AlignUI Pro Monographs. All rights reserved.'
        : '© 2026 王安安数据中心 · Anan Research. All rights reserved.';
    }
  }

  function applyAlignState(next, options) {
    const opts = options || {};
    const html = document.documentElement;

    if (next.theme && VALID_THEMES.includes(next.theme)) {
      html.setAttribute('data-theme', next.theme);
      updateThemeButtonLabel(next.theme);
    }

    if (next.accent && VALID_ACCENTS.includes(next.accent)) {
      html.setAttribute('data-accent', next.accent);
      safeSet('anan_accent', next.accent);
    }

    if (next.radius && VALID_RADII.includes(next.radius)) {
      html.setAttribute('data-radius', next.radius);
      safeSet('anan_radius', next.radius);
    }

    if (next.lang === 'zh' || next.lang === 'en') {
      html.lang = next.lang === 'en' ? 'en' : 'zh-CN';
      safeSet('anan_lang', next.lang);
      updateFooterWordmark(next.lang);
      const targetBtn = document.getElementById(next.lang === 'en' ? 'langEnBtn' : 'langZhBtn');
      if (targetBtn && !targetBtn.classList.contains('active')) {
        try { targetBtn.click(); } catch (e) {}
      }
    }

    if (!opts.skipRedraw) {
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }
  }

  function injectProChrome(isFramed, initialLang) {
    // 1. Subtle AlignUI Pro Vertical Pixel Rulers on Wide Screens
    if (!isFramed && !document.querySelector('.anan-pro-ruler')) {
      const ticks = ['0', '50', '100', '150', '200', '250', '300', '350', '400', '450', '500']
        .map(v => `<span>${v}</span>`).join('');
      const leftR = document.createElement('div');
      leftR.className = 'anan-pro-ruler anan-pro-ruler-left';
      leftR.setAttribute('aria-hidden', 'true');
      leftR.innerHTML = ticks;
      const rightR = document.createElement('div');
      rightR.className = 'anan-pro-ruler anan-pro-ruler-right';
      rightR.setAttribute('aria-hidden', 'true');
      rightR.innerHTML = ticks;
      document.body.appendChild(leftR);
      document.body.appendChild(rightR);
    }

    // 2. Standalone AlignUI Pro Quick Nav Pills (Home + Blocks Hub)
    if (!isFramed) {
      const appbarLeft = document.querySelector('.appbar-left');
      if (appbarLeft && !document.getElementById('anan-pro-nav-group')) {
        const grp = document.createElement('div');
        grp.id = 'anan-pro-nav-group';
        grp.className = 'anan-pro-nav-group';
        grp.innerHTML = `
          <a class="anan-pro-nav-pill" href="../index.html">← ${initialLang === 'en' ? 'Home' : '首页'}</a>
          <a class="anan-pro-nav-pill hide-xs" href="../blocks.html"><span>${initialLang === 'en' ? 'Blocks' : '研报库'}</span><span class="anan-pro-badge">PRO</span></a>
        `;
        appbarLeft.insertBefore(grp, appbarLeft.firstChild);
      }
    }

    // 3. Standalone AlignUI Pro Outlined Wordmark Footer (never duplicate when site-header.js manages #anan-site-footer)
    const hasUnifiedHeader = !!(document.getElementById('anan-site-footer') || document.getElementById('anan-site-header') || document.querySelector('script[src*="site-header.js"]'));
    if (!isFramed && !hasUnifiedHeader && !document.getElementById('anan-report-footer')) {
      const ft = document.createElement('footer');
      ft.id = 'anan-report-footer';
      ft.className = 'anan-report-footer';
      ft.innerHTML = `
        <div class="anan-report-footer-nav">
          <a class="anan-pro-nav-pill" href="../index.html">首页 Home</a>
          <a class="anan-pro-nav-pill" href="../blocks.html">研报总览 Blocks <span class="anan-pro-badge">PRO</span></a>
          <a class="anan-pro-nav-pill" href="./Google_20_Senior_Executives.single.html">GOOGL 20大高管</a>
          <a class="anan-pro-nav-pill" href="./On_11_Blockbuster_Products.html">ONON 11大爆款</a>
          <a class="anan-pro-nav-pill" href="./Altria_Corporate_Culture_Analysis.html">MO 企业文化</a>
          <a class="anan-pro-nav-pill" href="./steve_jobs_1955_2011_15.html">AAPL 乔布斯专论</a>
        </div>
        <div class="anan-report-footer-copy" id="anan-report-copy"></div>
        <div class="anan-report-wordmark" aria-hidden="true">
          <svg viewBox="0 0 800 175" preserveAspectRatio="xMidYMax meet">
            <text id="anan-report-wm-text" x="410" y="152" text-anchor="middle" font-size="162">王安安</text>
          </svg>
          <div class="anan-report-wordmark-fade"></div>
        </div>
      `;
      document.body.appendChild(ft);
      updateFooterWordmark(initialLang);
    }
  }

  function init() {
    const q = readQueryParams();
    let isFramed = q.embed;
    try { if (window.self !== window.top) isFramed = true; } catch (e) { isFramed = true; }
    if (isFramed) document.documentElement.classList.add('is-embedded');

    const darkMql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const getSystemTheme = () => (darkMql && darkMql.matches) ? 'dark' : 'light';
    const initialTheme = (isFramed && VALID_THEMES.includes(q.theme)) ? q.theme : getSystemTheme();
    const initialAccent = VALID_ACCENTS.includes(q.accent) ? q.accent : safeGet('anan_accent', 'blue');
    const initialRadius = VALID_RADII.includes(q.radius) ? q.radius : safeGet('anan_radius', 'medium');
    const initialLang = (q.lang === 'zh' || q.lang === 'en') ? q.lang : safeGet('anan_lang', 'zh');

    injectProChrome(isFramed, initialLang);

    applyAlignState({ theme: initialTheme, accent: initialAccent, radius: initialRadius, lang: initialLang }, { skipRedraw: true });
    setTimeout(() => {
      applyAlignState({ theme: isFramed && VALID_THEMES.includes(q.theme) ? q.theme : getSystemTheme(), accent: initialAccent, radius: initialRadius, lang: initialLang });
    }, 60);
    if (darkMql && !isFramed) {
      const onSysTheme = () => applyAlignState({ theme: getSystemTheme() });
      if (typeof darkMql.addEventListener === 'function') darkMql.addEventListener('change', onSysTheme);
      else if (typeof darkMql.addListener === 'function') darkMql.addListener(onSysTheme);
    }

    document.querySelectorAll('a[href$="index.html"]').forEach(a => {
      if (a.getAttribute('href').includes('../')) a.setAttribute('href', '../index.html');
    });

    const langZh = document.getElementById('langZhBtn');
    const langEn = document.getElementById('langEnBtn');
    if (langZh) langZh.addEventListener('click', () => { safeSet('anan_lang', 'zh'); updateFooterWordmark('zh'); });
    if (langEn) langEn.addEventListener('click', () => { safeSet('anan_lang', 'en'); updateFooterWordmark('en'); });

    // Support deep-linking directly to a specific executive or product via ?ip=<id>
    try {
      const targetIp = new URLSearchParams(window.location.search).get('ip');
      if (targetIp) {
        setTimeout(() => {
          const btn = document.querySelector(`[data-ip="${targetIp}"], [data-exec="${targetIp}"], [data-id="${targetIp}"]`);
          if (btn) btn.click();
        }, 160);
      }
    } catch (e) {}

    window.addEventListener('message', function (ev) {
      const data = ev && ev.data;
      if (!data || data.type !== 'anan-sync') return;
      applyAlignState(data);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
