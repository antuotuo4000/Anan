/* ==========================================================================
   王安安数据中心 · 财报与研报正文全屏 PPT 演示引擎
   In-Place Live Slide Presentation Mode (Zero DOM Cloning · Live Canvas Charts)
   ========================================================================== */
(function () {
  'use strict';

  if (window.__ananReportPptLoaded) return;
  window.__ananReportPptLoaded = true;

  var isPreview = /[?&]preview=1\b/.test(window.location.search || '');
  if (isPreview) return;

  var AUTOPLAY_STEPS = [5, 10, 15, 30];

  var ICONS = {
    present: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><polygon points="10 7.5 15.5 10 10 12.5 10 7.5" fill="currentColor" stroke="none"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="8" y1="5" x2="8" y2="19"/><line x1="16" y1="5" x2="16" y2="19"/></svg>',
    fit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><polyline points="8 9 12 5 16 9"/><polyline points="16 15 12 19 8 15"/></svg>',
    laser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" stroke-dasharray="2.5 2.5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    fsExpand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    fsCompress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>'
  };

  function isEn() {
    var dl = (document.documentElement.getAttribute('data-lang') || '').toLowerCase();
    if (dl === 'en') return true;
    if (dl === 'zh') return false;
    var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    return lang.indexOf('en') === 0;
  }

  function isDark() {
    var t = (document.documentElement.getAttribute('data-theme') || '').toLowerCase();
    return t === 'dark' || document.documentElement.classList.contains('dark');
  }

  function txt(zh, en) {
    return isEn() ? en : zh;
  }

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
    if (el.isContentEditable) return true;
    return false;
  }

  function getFullscreenEl() {
    return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
  }

  function requestNativeFullscreen() {
    var el = document.documentElement;
    var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
    if (!fn) return Promise.resolve(false);
    try {
      var res = fn.call(el);
      if (res && typeof res.then === 'function') {
        return res.then(function () { return true; }, function () { return false; });
      }
      return Promise.resolve(true);
    } catch (e) {
      return Promise.resolve(false);
    }
  }

  function exitNativeFullscreen() {
    if (!getFullscreenEl()) return;
    var fn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
    if (!fn) return;
    try {
      var res = fn.call(document);
      if (res && typeof res.catch === 'function') res.catch(function () {});
    } catch (e) {}
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function cleanText(str, maxLen) {
    var s = String(str || '').replace(/\s+/g, ' ').trim();
    if (maxLen && s.length > maxLen) return s.slice(0, maxLen - 1) + '…';
    return s;
  }

  function discoverMainAndSlides() {
    var mainEl = document.querySelector('main.main-content') || document.querySelector('main');
    if (!mainEl) return null;

    var raw = [];
    var kids = mainEl.children;
    for (var i = 0; i < kids.length; i++) {
      var child = kids[i];
      var tag = (child.tagName || '').toLowerCase();
      if (tag !== 'section' && tag !== 'article') continue;
      if (child.id === 'ipHubSwitcher') continue;
      if (child.hasAttribute('data-ppt-skip')) continue;
      if (cleanText(child.textContent, 10).length === 0 && !child.querySelector('canvas, svg, img, table')) continue;
      raw.push(child);
    }

    if (raw.length < 2) {
      var fallback = mainEl.querySelectorAll('section[id^="sec-"], section.section-block, section.mui-paper');
      raw = [];
      for (var j = 0; j < fallback.length; j++) {
        if (fallback[j].id === 'ipHubSwitcher') continue;
        if (fallback[j].parentNode === mainEl) raw.push(fallback[j]);
      }
    }

    if (raw.length < 2) return null;
    return { main: mainEl, slides: raw };
  }

  function initReportPpt() {
    var found = discoverMainAndSlides();
    if (!found) return;

    var mainEl = found.main;
    var slides = found.slides;
    var switcherEl = document.getElementById('ipHubSwitcher');
    var hasSwitcher = !!switcherEl;
    mainEl.setAttribute('data-ppt-main', '1');

    var state = {
      active: false,
      index: 0,
      startIndex: 0,
      prevScrollY: 0,
      fitMode: false,
      laserOn: false,
      overviewOpen: false,
      switcherOpen: false,
      helpOpen: false,
      autoplay: false,
      autoplayIdx: 1, // default 10s
      autoplayRemain: 10,
      autoplayTimer: null,
      clockSec: 0,
      clockPaused: false,
      clockTimer: null,
      idleTimer: null,
      animTimer: null,
      toastTimer: null,
      enteredFullscreen: false,
      suppressFsExit: false
    };

    var chrome = null;
    var refs = {};

    function getReportTitle() {
      var sideTitle = document.getElementById('sideBrandTitle');
      if (sideTitle && cleanText(sideTitle.textContent)) return cleanText(sideTitle.textContent, 44);
      var t = (document.title || '').split('|')[0];
      return cleanText(t, 44) || txt('财报深度研报', 'Financial Monograph');
    }

    function getActivePeriodLabel() {
      if (!hasSwitcher) return '';
      var activeFy = switcherEl.querySelector('.q-yr-label.active, [data-select-fy].active');
      if (activeFy && cleanText(activeFy.textContent)) {
        var fyVal = activeFy.getAttribute('data-select-fy') || cleanText(activeFy.textContent);
        return cleanText(fyVal, 18);
      }
      var activeQ = switcherEl.querySelector('.q-pill.active, [data-select-q].active');
      if (activeQ) {
        var qVal = activeQ.getAttribute('data-select-q') || cleanText(activeQ.textContent);
        return cleanText(qVal, 18);
      }
      var chip = switcherEl.querySelector('#bannerModeChip, #hubModeChip, #switcherBadge, #swModeBadge, .mode-chip, .mui-chip');
      if (chip && cleanText(chip.textContent)) {
        var raw = cleanText(chip.textContent, 26);
        raw = raw.replace(/^VIEW\s*[·:]\s*/i, '').replace(/^MODE\s*:\s*/i, '');
        return raw;
      }
      try {
        var qp = new URLSearchParams(window.location.search).get('q');
        if (qp) return cleanText(qp, 18);
      } catch (e) {}
      return txt('切换周期', 'Period');
    }

    function getSlideMeta(slideEl, idx) {
      var secId = slideEl.id || '';
      var num = pad2(idx + 1);
      var title = '';

      if (secId) {
        var tocLink = document.querySelector('#tocNavList a[data-sec="' + secId + '"], aside a[href="#' + secId + '"]');
        if (tocLink) {
          var clone = tocLink.cloneNode(true);
          var idxNode = clone.querySelector('.nav-idx, .toc-idx');
          if (idxNode) idxNode.remove();
          title = cleanText(clone.textContent, 54);
        }
      }

      if (!title) {
        var heading = slideEl.querySelector('.sec-h2, h1, h2, h3');
        if (heading) title = cleanText(heading.textContent, 54);
      }
      if (!title) title = txt('第 ' + (idx + 1) + ' 节', 'Section ' + (idx + 1));

      var kickerEl = slideEl.querySelector('.sec-eyebrow, .hero-overline');
      var kicker = kickerEl ? cleanText(kickerEl.textContent, 58) : ('SLIDE ' + num);

      var descEl = slideEl.querySelector('.sec-sub, .lead-prose, .chart-title, p');
      var desc = descEl ? cleanText(descEl.textContent, 110) : '';

      var tags = [];
      if (slideEl.querySelector('canvas')) tags.push(txt('交互图表', 'Charts'));
      if (slideEl.querySelector('table')) tags.push(txt('数据表', 'Table'));
      if (slideEl.querySelector('input[type="range"]')) tags.push(txt('模拟器', 'Sim'));
      if (slideEl.querySelector('.checklist-grid, .check-card, [data-check-input]')) tags.push(txt('核查清单', 'Checklist'));

      return { idx: idx, num: num, id: secId, title: title, kicker: kicker, desc: desc, tags: tags };
    }

    function triggerChartsRedraw() {
      var fire = function () {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      };
      requestAnimationFrame(function () {
        fire();
        setTimeout(fire, 110);
        setTimeout(fire, 280);
      });
    }

    function showToast(msg) {
      if (!refs.toast) return;
      refs.toast.textContent = msg;
      refs.toast.classList.add('is-show');
      if (state.toastTimer) clearTimeout(state.toastTimer);
      state.toastTimer = setTimeout(function () {
        refs.toast.classList.remove('is-show');
      }, 1700);
    }

    function applyFitZoom() {
      var activeSlide = slides[state.index];
      if (!activeSlide) return;
      for (var i = 0; i < slides.length; i++) {
        slides[i].style.zoom = '';
      }
      if (!state.active || !state.fitMode) return;
      var availH = Math.max(360, window.innerHeight - 134);
      var naturalH = activeSlide.scrollHeight;
      if (naturalH > availH + 6) {
        var scale = Math.max(0.56, Math.min(1, availH / naturalH));
        activeSlide.style.zoom = scale.toFixed(3);
      }
    }

    function detectCurrentViewportSlide() {
      if (window.scrollY < 160) return 0;
      var targetY = window.innerHeight * 0.32;
      var bestIdx = 0;
      var bestDist = Infinity;
      for (var i = 0; i < slides.length; i++) {
        var r = slides[i].getBoundingClientRect();
        if (r.height === 0) continue;
        var dist = Math.abs(r.top - targetY);
        if (r.top <= targetY && r.bottom >= targetY) return i;
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      }
      return bestIdx;
    }

    function resetIdleTimer() {
      if (!state.active) return;
      document.documentElement.classList.remove('anan-ppt-idle');
      if (state.idleTimer) clearTimeout(state.idleTimer);
      if (state.overviewOpen || state.switcherOpen || state.helpOpen) return;
      state.idleTimer = setTimeout(function () {
        if (!state.active || state.overviewOpen || state.switcherOpen || state.helpOpen) return;
        if (refs.dock && refs.dock.matches(':hover')) return;
        document.documentElement.classList.add('anan-ppt-idle');
      }, 3200);
    }

    function updateClockUI() {
      if (!refs.timerVal) return;
      var mins = Math.floor(state.clockSec / 60);
      var secs = state.clockSec % 60;
      refs.timerVal.textContent = pad2(mins) + ':' + pad2(secs);
      if (refs.timerBtn) {
        refs.timerBtn.title = state.clockPaused
          ? txt('计时已暂停（点击继续，双击重置）', 'Timer paused (click to resume, dblclick to reset)')
          : txt('演讲计时器（点击暂停，双击重置）', 'Presentation timer (click to pause, dblclick to reset)');
      }
    }

    function startClock() {
      stopClock();
      state.clockSec = 0;
      state.clockPaused = false;
      updateClockUI();
      state.clockTimer = setInterval(function () {
        if (!state.active || state.clockPaused) return;
        state.clockSec++;
        updateClockUI();
      }, 1000);
    }

    function stopClock() {
      if (state.clockTimer) {
        clearInterval(state.clockTimer);
        state.clockTimer = null;
      }
    }

    function stopAutoplay() {
      state.autoplay = false;
      if (state.autoplayTimer) {
        clearInterval(state.autoplayTimer);
        state.autoplayTimer = null;
      }
      syncHudUI();
    }

    function startAutoplay() {
      if (state.autoplayTimer) clearInterval(state.autoplayTimer);
      state.autoplay = true;
      state.autoplayRemain = AUTOPLAY_STEPS[state.autoplayIdx];
      state.autoplayTimer = setInterval(function () {
        if (!state.active || !state.autoplay) return;
        if (state.overviewOpen || state.switcherOpen || state.helpOpen) return;
        state.autoplayRemain--;
        if (state.autoplayRemain <= 0) {
          var next = (state.index + 1) % slides.length;
          goToSlide(next, next === 0 ? 'fade' : 'next', true);
          state.autoplayRemain = AUTOPLAY_STEPS[state.autoplayIdx];
        }
        syncAutoplayBadge();
      }, 1000);
      syncHudUI();
    }

    function toggleAutoplay() {
      if (state.autoplay) {
        stopAutoplay();
        showToast(txt('已暂停自动轮播', 'Autoplay paused'));
      } else {
        startAutoplay();
        showToast(txt('已开启自动轮播（每 ' + AUTOPLAY_STEPS[state.autoplayIdx] + ' 秒翻页）', 'Autoplay ON (' + AUTOPLAY_STEPS[state.autoplayIdx] + 's / slide)'));
      }
    }

    function cycleAutoplaySpeed() {
      state.autoplayIdx = (state.autoplayIdx + 1) % AUTOPLAY_STEPS.length;
      state.autoplayRemain = AUTOPLAY_STEPS[state.autoplayIdx];
      syncAutoplayBadge();
      showToast(txt('轮播间隔：' + AUTOPLAY_STEPS[state.autoplayIdx] + ' 秒', 'Interval: ' + AUTOPLAY_STEPS[state.autoplayIdx] + 's'));
    }

    function syncAutoplayBadge() {
      if (!refs.autoBadge) return;
      var sec = state.autoplay ? state.autoplayRemain : AUTOPLAY_STEPS[state.autoplayIdx];
      refs.autoBadge.textContent = sec + 's';
    }

    function setOverviewOpen(open) {
      state.overviewOpen = !!open;
      document.documentElement.classList.toggle('anan-ppt-overview-open', state.overviewOpen);
      if (state.overviewOpen) {
        setSwitcherOpen(false);
        setHelpOpen(false);
        renderOverviewGrid();
        document.documentElement.classList.remove('anan-ppt-idle');
      } else {
        resetIdleTimer();
      }
      syncHudUI();
    }

    function setSwitcherOpen(open) {
      if (!hasSwitcher) return;
      state.switcherOpen = !!open;
      document.documentElement.classList.toggle('anan-ppt-switcher-open', state.switcherOpen);
      if (state.switcherOpen) {
        setOverviewOpen(false);
        setHelpOpen(false);
        document.documentElement.classList.remove('anan-ppt-idle');
      } else {
        resetIdleTimer();
      }
      syncHudUI();
    }

    function setHelpOpen(open) {
      state.helpOpen = !!open;
      document.documentElement.classList.toggle('anan-ppt-help-open', state.helpOpen);
      if (state.helpOpen) {
        setOverviewOpen(false);
        setSwitcherOpen(false);
        document.documentElement.classList.remove('anan-ppt-idle');
      } else {
        resetIdleTimer();
      }
      syncHudUI();
    }

    function renderOverviewGrid() {
      if (!refs.ovGrid) return;
      refs.ovTitle.textContent = txt('章节幻灯片总览（共 ' + slides.length + ' 页）', 'Slide Deck Overview (' + slides.length + ' Slides)');
      refs.ovKicker.textContent = getReportTitle() + (hasSwitcher ? ' · ' + getActivePeriodLabel() : '');
      refs.ovClose.textContent = txt('返回放映 Esc', 'Back Esc');

      var html = '';
      for (var i = 0; i < slides.length; i++) {
        var meta = getSlideMeta(slides[i], i);
        var isCur = i === state.index;
        var tagsHtml = meta.tags.map(function (tg) {
          return '<span class="anan-ppt-ov-tag">' + tg + '</span>';
        }).join('');
        html += '' +
          '<button type="button" class="anan-ppt-ov-card' + (isCur ? ' is-current' : '') + '" data-ov-idx="' + i + '">' +
            '<div class="anan-ppt-ov-top">' +
              '<span class="anan-ppt-ov-idx">' + meta.num + ' / ' + pad2(slides.length) + '</span>' +
              '<span class="anan-ppt-ov-tags">' + tagsHtml + '</span>' +
            '</div>' +
            '<h4 class="anan-ppt-ov-title">' + meta.title.replace(/</g, '&lt;') + '</h4>' +
            (meta.desc ? '<p class="anan-ppt-ov-desc">' + meta.desc.replace(/</g, '&lt;') + '</p>' : '') +
          '</button>';
      }
      refs.ovGrid.innerHTML = html;
    }

    function renderHelpRows() {
      if (!refs.helpGrid) return;
      refs.helpTitle.textContent = txt('PPT 演示快捷键', 'Presentation Shortcuts');
      var rows = [
        ['→ / Space / PgDn', txt('下一页幻灯片', 'Next slide')],
        ['← / PgUp', txt('上一页幻灯片', 'Previous slide')],
        ['Home / End', txt('第一页 / 最后一页', 'First / Last slide')],
        ['1 – 9', txt('快速跳转至第 N 页', 'Jump to slide N')],
        ['G', txt('打开 / 关闭目录总览', 'Toggle slide overview')],
        ['A', txt('开启 / 暂停自动轮播', 'Toggle autoplay')],
        ['Z', txt('切换「适应一屏 / 自然滚动」', 'Toggle fit-to-screen')],
        ['L', txt('开启 / 关闭红色激光笔', 'Toggle laser pointer')],
        ['T', txt('切换浅色 / 深色主题', 'Toggle light / dark')],
        ['F', txt('切换浏览器原生全屏', 'Toggle native fullscreen')],
        ['Esc', txt('关闭浮层或退出演示', 'Close modal or exit')]
      ];
      if (hasSwitcher) {
        rows.splice(5, 0, ['Q', txt('切换财年 / 财季视角', 'Switch FY / Quarter')]);
      }
      refs.helpGrid.innerHTML = rows.map(function (r) {
        return '<div class="anan-ppt-help-row"><span>' + r[1] + '</span><kbd class="anan-ppt-kbd">' + r[0] + '</kbd></div>';
      }).join('');
    }

    function syncTriggerLabels() {
      var hBtn = document.getElementById('ananPptHeaderBtn');
      if (hBtn) {
        var lbl = hBtn.querySelector('.anan-ppt-btn-label');
        if (lbl) lbl.textContent = txt('PPT 播放', 'Present');
        hBtn.title = txt('全屏 PPT 演示正文（快捷键 P / F5）', 'Fullscreen PPT presentation (P / F5)');
        hBtn.setAttribute('aria-label', txt('全屏 PPT 演示正文', 'Fullscreen PPT presentation'));
      }
      var hubBtn = document.getElementById('ananPptHubBtn');
      if (hubBtn) {
        var hLbl = hubBtn.querySelector('span');
        if (hLbl) hLbl.textContent = txt('PPT 播放', 'Present');
        hubBtn.title = txt('将当前财报正文切换为全屏 PPT 播放', 'Present report body as fullscreen PPT');
      }
      var sideBtn = document.getElementById('ananPptSideBtn');
      if (sideBtn) {
        var sLbl = sideBtn.querySelector('span');
        if (sLbl) sLbl.textContent = txt('全屏 PPT 播放正文', 'Present Slides (PPT)');
      }
    }

    function syncHudUI() {
      if (!chrome) return;
      var meta = getSlideMeta(slides[state.index], state.index);
      var pct = slides.length > 1 ? ((state.index + 1) / slides.length) * 100 : 100;

      refs.progressFill.style.width = pct.toFixed(2) + '%';
      refs.metaTitle.textContent = getReportTitle();
      refs.slideNum.textContent = meta.num + ' / ' + pad2(slides.length);
      refs.slideName.textContent = meta.title;

      var atFirst = state.index <= 0;
      var atLast = state.index >= slides.length - 1;
      refs.prevBtn.disabled = atFirst;
      refs.nextBtn.disabled = atLast;
      refs.edgePrev.disabled = atFirst;
      refs.edgeNext.disabled = atLast;

      refs.prevBtn.title = txt('上一页 (←)', 'Previous (←)');
      refs.nextBtn.title = txt('下一页 (→ / Space)', 'Next (→ / Space)');
      refs.slidePill.title = txt('查看全部幻灯片目录 (G)', 'Open slide overview (G)');

      if (hasSwitcher) {
        var pLbl = getActivePeriodLabel();
        refs.periodTopBtn.style.display = 'inline-flex';
        refs.periodTopLabel.textContent = pLbl + ' ▾';
        refs.periodTopBtn.title = txt('切换财年 / 财季 (Q)', 'Switch FY / Quarter (Q)');
        refs.periodDockBtn.style.display = 'inline-flex';
        refs.periodDockLabel.textContent = pLbl;
        refs.periodDockBtn.classList.toggle('is-active', state.switcherOpen);
        refs.periodDockBtn.title = txt('切换财年 / 财季 (Q)', 'Switch FY / Quarter (Q)');
        refs.switcherClose.textContent = txt('完成切换 Esc', 'Done Esc');
      } else {
        refs.periodTopBtn.style.display = 'none';
        refs.periodDockBtn.style.display = 'none';
      }

      refs.autoBtn.classList.toggle('is-active', state.autoplay);
      refs.autoIcon.innerHTML = state.autoplay ? ICONS.pause : ICONS.play;
      refs.autoLabel.textContent = state.autoplay ? txt('暂停', 'Pause') : txt('自动', 'Auto');
      refs.autoBtn.title = txt('开启/暂停自动播放 (A)，右键或点击秒数切换速度', 'Toggle autoplay (A), click seconds to change interval');
      syncAutoplayBadge();

      refs.fitBtn.classList.toggle('is-active', state.fitMode);
      refs.fitLabel.textContent = state.fitMode ? txt('原比例', '1:1') : txt('适屏', 'Fit');
      refs.fitBtn.title = txt('切换适应一屏 / 自然滚动 (Z)', 'Toggle fit-to-screen (Z)');

      refs.laserBtn.classList.toggle('is-active', state.laserOn);
      refs.laserBtn.title = txt('开启 / 关闭激光笔 (L)', 'Toggle laser pointer (L)');

      refs.themeBtn.innerHTML = isDark() ? ICONS.sun : ICONS.moon;
      refs.themeBtn.title = isDark() ? txt('切换浅色纸面主题 (T)', 'Switch to light theme (T)') : txt('切换深色暗夜主题 (T)', 'Switch to dark theme (T)');

      var hasLangSwitch = !!(document.getElementById('langZhBtn') && document.getElementById('langEnBtn'));
      refs.langBtn.style.display = hasLangSwitch ? 'inline-flex' : 'none';
      if (hasLangSwitch) {
        refs.langBtn.textContent = isEn() ? '中' : 'EN';
        refs.langBtn.title = isEn() ? '切换为中文' : 'Switch to English';
      }

      var isFs = !!getFullscreenEl();
      refs.fsBtn.innerHTML = isFs ? ICONS.fsCompress : ICONS.fsExpand;
      refs.fsBtn.title = isFs ? txt('退出浏览器全屏 (F)', 'Exit browser fullscreen (F)') : txt('进入浏览器全屏 (F)', 'Enter browser fullscreen (F)');

      refs.helpBtn.title = txt('快捷键说明 (?)', 'Keyboard shortcuts (?)');
      refs.exitLabel.textContent = txt('退出', 'Exit');
      refs.exitBtn.title = txt('退出演示模式 (Esc)', 'Exit presentation (Esc)');
    }

    function goToSlide(targetIdx, dir, fromAutoplay) {
      if (targetIdx < 0 || targetIdx >= slides.length) return;
      var prevIdx = state.index;
      state.index = targetIdx;

      if (state.animTimer) {
        clearTimeout(state.animTimer);
        state.animTimer = null;
      }

      for (var i = 0; i < slides.length; i++) {
        var s = slides[i];
        s.classList.remove('anan-ppt-slide-active', 'anan-ppt-enter-next', 'anan-ppt-enter-prev', 'anan-ppt-enter-fade');
        s.style.zoom = '';
      }

      var cur = slides[state.index];
      cur.classList.add('anan-ppt-slide-active');
      var animClass = dir === 'next' ? 'anan-ppt-enter-next' : (dir === 'prev' ? 'anan-ppt-enter-prev' : 'anan-ppt-enter-fade');
      cur.classList.add(animClass);

      mainEl.scrollTop = 0;

      // Clear animation class cleanly so no lingering transform breaks tooltips/fixed children
      state.animTimer = setTimeout(function () {
        cur.classList.remove('anan-ppt-enter-next', 'anan-ppt-enter-prev', 'anan-ppt-enter-fade');
        if (state.fitMode) applyFitZoom();
      }, 270);

      // Hide any lingering chart tooltips from previous slide
      var tips = document.querySelectorAll('#chartTooltip, #ananAutoChartTip');
      for (var t = 0; t < tips.length; t++) tips[t].style.display = 'none';

      if (!fromAutoplay && state.autoplay) {
        state.autoplayRemain = AUTOPLAY_STEPS[state.autoplayIdx];
      }

      syncHudUI();
      if (state.fitMode) {
        requestAnimationFrame(applyFitZoom);
      }
      if (prevIdx !== targetIdx || state.active) {
        triggerChartsRedraw();
      }
    }

    function toggleThemeInPpt() {
      var targetDark = !isDark();
      var btn = targetDark
        ? document.getElementById('sideThemeDarkBtn')
        : document.getElementById('sideThemeLightBtn');
      if (btn) {
        btn.click();
      } else {
        var ab = document.getElementById('appbarThemeBtn') || document.getElementById('themeToggle');
        if (ab) ab.click();
        else document.documentElement.setAttribute('data-theme', targetDark ? 'dark' : 'light');
      }
      setTimeout(function () {
        syncHudUI();
        triggerChartsRedraw();
      }, 40);
    }

    function toggleLangInPpt() {
      var target = document.getElementById(isEn() ? 'langZhBtn' : 'langEnBtn');
      if (target) target.click();
      setTimeout(function () {
        syncTriggerLabels();
        syncHudUI();
        if (state.overviewOpen) renderOverviewGrid();
        if (state.helpOpen) renderHelpRows();
        triggerChartsRedraw();
      }, 50);
    }

    function toggleFitMode() {
      state.fitMode = !state.fitMode;
      document.documentElement.classList.toggle('anan-ppt-fit', state.fitMode);
      applyFitZoom();
      syncHudUI();
      triggerChartsRedraw();
      showToast(state.fitMode ? txt('已开启「适应一屏」模式', 'Fit-to-Screen ON') : txt('已恢复「自然 1:1 比例」', 'Natural 1:1 Scale'));
    }

    function toggleLaser() {
      state.laserOn = !state.laserOn;
      document.documentElement.classList.toggle('anan-ppt-laser-on', state.laserOn);
      syncHudUI();
      showToast(state.laserOn ? txt('激光笔已开启 (按 L 关闭)', 'Laser pointer ON (L to turn off)') : txt('激光笔已关闭', 'Laser pointer OFF'));
    }

    function toggleNativeFullscreen() {
      if (getFullscreenEl()) {
        state.suppressFsExit = true;
        exitNativeFullscreen();
        setTimeout(function () { state.suppressFsExit = false; syncHudUI(); }, 350);
      } else {
        requestNativeFullscreen().then(function (ok) {
          if (ok) state.enteredFullscreen = true;
          syncHudUI();
          triggerChartsRedraw();
        });
      }
    }

    function mountChromeOnce() {
      if (chrome) return;
      chrome = document.createElement('div');
      chrome.id = 'ananPptChrome';
      chrome.innerHTML = '' +
        '<div class="anan-ppt-progress" aria-hidden="true"><div class="anan-ppt-progress-fill" id="ananPptProgressFill"></div></div>' +

        '<div class="anan-ppt-topbar" id="ananPptTopbar">' +
          '<div class="anan-ppt-topbar-left">' +
            '<div class="anan-ppt-meta-pill"><span class="anan-ppt-meta-dot"></span><span class="anan-ppt-meta-title" id="ananPptMetaTitle"></span></div>' +
            '<button type="button" class="anan-ppt-period-chip" id="ananPptPeriodTopBtn" style="display:none;"><span id="ananPptPeriodTopLabel"></span></button>' +
          '</div>' +
          '<div class="anan-ppt-topbar-right">' +
            '<button type="button" class="anan-ppt-timer-btn" id="ananPptTimerBtn">' + ICONS.clock + '<span id="ananPptTimerVal">00:00</span></button>' +
          '</div>' +
        '</div>' +

        '<button type="button" class="anan-ppt-edge-nav anan-ppt-edge-prev" id="ananPptEdgePrev" aria-label="Previous slide">' + ICONS.prev + '</button>' +
        '<button type="button" class="anan-ppt-edge-nav anan-ppt-edge-next" id="ananPptEdgeNext" aria-label="Next slide">' + ICONS.next + '</button>' +

        '<div class="anan-ppt-dock" id="ananPptDock" role="toolbar" aria-label="Presentation controls">' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptPrevBtn">' + ICONS.prev + '</button>' +
          '<button type="button" class="anan-ppt-slide-pill" id="ananPptSlidePill">' +
            ICONS.grid +
            '<span class="anan-ppt-slide-num" id="ananPptSlideNum">01 / 08</span>' +
            '<span class="anan-ppt-slide-name" id="ananPptSlideName"></span>' +
          '</button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptNextBtn">' + ICONS.next + '</button>' +
          '<span class="anan-ppt-dock-sep" aria-hidden="true"></span>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptPeriodDockBtn" style="display:none;">' + ICONS.calendar + '<span class="anan-ppt-dock-label" id="ananPptPeriodDockLabel"></span></button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptAutoBtn">' +
            '<span id="ananPptAutoIcon" style="display:inline-flex;">' + ICONS.play + '</span>' +
            '<span class="anan-ppt-dock-label" id="ananPptAutoLabel">自动</span>' +
            '<span class="anan-ppt-autoplay-badge" id="ananPptAutoBadge">10s</span>' +
          '</button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptFitBtn">' + ICONS.fit + '<span class="anan-ppt-dock-label" id="ananPptFitLabel">适屏</span></button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptLaserBtn">' + ICONS.laser + '</button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptThemeBtn">' + ICONS.moon + '</button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptLangBtn" style="display:none;">EN</button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptFsBtn">' + ICONS.fsExpand + '</button>' +
          '<button type="button" class="anan-ppt-dock-btn" id="ananPptHelpBtn">' + ICONS.help + '</button>' +
          '<span class="anan-ppt-dock-sep" aria-hidden="true"></span>' +
          '<button type="button" class="anan-ppt-dock-btn anan-ppt-exit-btn" id="ananPptExitBtn">' + ICONS.close + '<span class="anan-ppt-dock-label" id="ananPptExitLabel">退出</span></button>' +
        '</div>' +

        '<div class="anan-ppt-modal-backdrop" id="ananPptOverview" role="dialog" aria-modal="true">' +
          '<div class="anan-ppt-modal-head">' +
            '<div class="anan-ppt-modal-title-wrap">' +
              '<span class="anan-ppt-modal-kicker" id="ananPptOvKicker"></span>' +
              '<h3 class="anan-ppt-modal-title" id="ananPptOvTitle"></h3>' +
            '</div>' +
            '<button type="button" class="anan-ppt-modal-close" id="ananPptOvClose"></button>' +
          '</div>' +
          '<div class="anan-ppt-overview-grid" id="ananPptOvGrid"></div>' +
        '</div>' +

        '<div class="anan-ppt-help-backdrop" id="ananPptHelp" role="dialog" aria-modal="true">' +
          '<div class="anan-ppt-help-card">' +
            '<div class="anan-ppt-help-head">' +
              '<h3 id="ananPptHelpTitle"></h3>' +
              '<button type="button" class="anan-ppt-modal-close" id="ananPptHelpClose">' + ICONS.close + '</button>' +
            '</div>' +
            '<div class="anan-ppt-help-grid" id="ananPptHelpGrid"></div>' +
          '</div>' +
        '</div>' +

        '<div id="ananPptLaser" aria-hidden="true"></div>' +
        '<div id="ananPptToast" role="status" aria-live="polite"></div>';

      document.body.appendChild(chrome);

      if (hasSwitcher && switcherEl.parentNode) {
        var swBg = document.createElement('div');
        swBg.className = 'anan-ppt-switcher-backdrop';
        swBg.id = 'ananPptSwitcherBackdrop';
        switcherEl.parentNode.insertBefore(swBg, switcherEl);

        var swClose = document.createElement('button');
        swClose.type = 'button';
        swClose.className = 'anan-ppt-switcher-close';
        swClose.id = 'ananPptSwitcherClose';
        switcherEl.parentNode.insertBefore(swClose, switcherEl.nextSibling);
      }

      refs = {
        progressFill: document.getElementById('ananPptProgressFill'),
        metaTitle: document.getElementById('ananPptMetaTitle'),
        periodTopBtn: document.getElementById('ananPptPeriodTopBtn'),
        periodTopLabel: document.getElementById('ananPptPeriodTopLabel'),
        timerBtn: document.getElementById('ananPptTimerBtn'),
        timerVal: document.getElementById('ananPptTimerVal'),
        edgePrev: document.getElementById('ananPptEdgePrev'),
        edgeNext: document.getElementById('ananPptEdgeNext'),
        dock: document.getElementById('ananPptDock'),
        prevBtn: document.getElementById('ananPptPrevBtn'),
        nextBtn: document.getElementById('ananPptNextBtn'),
        slidePill: document.getElementById('ananPptSlidePill'),
        slideNum: document.getElementById('ananPptSlideNum'),
        slideName: document.getElementById('ananPptSlideName'),
        periodDockBtn: document.getElementById('ananPptPeriodDockBtn'),
        periodDockLabel: document.getElementById('ananPptPeriodDockLabel'),
        autoBtn: document.getElementById('ananPptAutoBtn'),
        autoIcon: document.getElementById('ananPptAutoIcon'),
        autoLabel: document.getElementById('ananPptAutoLabel'),
        autoBadge: document.getElementById('ananPptAutoBadge'),
        fitBtn: document.getElementById('ananPptFitBtn'),
        fitLabel: document.getElementById('ananPptFitLabel'),
        laserBtn: document.getElementById('ananPptLaserBtn'),
        themeBtn: document.getElementById('ananPptThemeBtn'),
        langBtn: document.getElementById('ananPptLangBtn'),
        fsBtn: document.getElementById('ananPptFsBtn'),
        helpBtn: document.getElementById('ananPptHelpBtn'),
        exitBtn: document.getElementById('ananPptExitBtn'),
        exitLabel: document.getElementById('ananPptExitLabel'),
        ovWrap: document.getElementById('ananPptOverview'),
        ovKicker: document.getElementById('ananPptOvKicker'),
        ovTitle: document.getElementById('ananPptOvTitle'),
        ovClose: document.getElementById('ananPptOvClose'),
        ovGrid: document.getElementById('ananPptOvGrid'),
        switcherBackdrop: document.getElementById('ananPptSwitcherBackdrop'),
        switcherClose: document.getElementById('ananPptSwitcherClose'),
        helpWrap: document.getElementById('ananPptHelp'),
        helpTitle: document.getElementById('ananPptHelpTitle'),
        helpClose: document.getElementById('ananPptHelpClose'),
        helpGrid: document.getElementById('ananPptHelpGrid'),
        laser: document.getElementById('ananPptLaser'),
        toast: document.getElementById('ananPptToast')
      };

      refs.prevBtn.addEventListener('click', function () { goToSlide(state.index - 1, 'prev'); });
      refs.nextBtn.addEventListener('click', function () { goToSlide(state.index + 1, 'next'); });
      refs.edgePrev.addEventListener('click', function () { goToSlide(state.index - 1, 'prev'); });
      refs.edgeNext.addEventListener('click', function () { goToSlide(state.index + 1, 'next'); });
      refs.slidePill.addEventListener('click', function () { setOverviewOpen(!state.overviewOpen); });

      refs.periodTopBtn.addEventListener('click', function () { setSwitcherOpen(!state.switcherOpen); });
      refs.periodDockBtn.addEventListener('click', function () { setSwitcherOpen(!state.switcherOpen); });
      if (refs.switcherBackdrop) refs.switcherBackdrop.addEventListener('click', function () { setSwitcherOpen(false); });
      if (refs.switcherClose) refs.switcherClose.addEventListener('click', function () { setSwitcherOpen(false); });

      refs.autoBtn.addEventListener('click', function (e) {
        if (e.target && e.target.id === 'ananPptAutoBadge') {
          e.stopPropagation();
          cycleAutoplaySpeed();
          return;
        }
        toggleAutoplay();
      });
      refs.autoBtn.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        cycleAutoplaySpeed();
      });

      refs.fitBtn.addEventListener('click', toggleFitMode);
      refs.laserBtn.addEventListener('click', toggleLaser);
      refs.themeBtn.addEventListener('click', toggleThemeInPpt);
      refs.langBtn.addEventListener('click', toggleLangInPpt);
      refs.fsBtn.addEventListener('click', toggleNativeFullscreen);
      refs.helpBtn.addEventListener('click', function () {
        renderHelpRows();
        setHelpOpen(!state.helpOpen);
      });
      refs.exitBtn.addEventListener('click', function () { exitPpt(); });

      refs.timerBtn.addEventListener('click', function () {
        state.clockPaused = !state.clockPaused;
        updateClockUI();
      });
      refs.timerBtn.addEventListener('dblclick', function (e) {
        e.preventDefault();
        state.clockSec = 0;
        state.clockPaused = false;
        updateClockUI();
      });

      refs.ovClose.addEventListener('click', function () { setOverviewOpen(false); });
      refs.ovWrap.addEventListener('click', function (e) {
        if (e.target === refs.ovWrap) { setOverviewOpen(false); return; }
        var card = e.target.closest('[data-ov-idx]');
        if (!card) return;
        var idx = parseInt(card.getAttribute('data-ov-idx'), 10);
        if (!isNaN(idx)) {
          setOverviewOpen(false);
          goToSlide(idx, idx > state.index ? 'next' : (idx < state.index ? 'prev' : 'fade'));
        }
      });

      refs.helpClose.addEventListener('click', function () { setHelpOpen(false); });
      refs.helpWrap.addEventListener('click', function (e) {
        if (e.target === refs.helpWrap) setHelpOpen(false);
      });

      // Live interaction inside popped-up #ipHubSwitcher
      if (hasSwitcher) {
        switcherEl.addEventListener('click', function (e) {
          if (!state.active) return;
          var btn = e.target.closest('button, a');
          if (!btn || btn.id === 'ananPptHubBtn') return;
          var isPrevNext = /prev|next/i.test(btn.id || '');
          setTimeout(function () {
            syncHudUI();
            if (!isPrevNext && state.switcherOpen) {
              setSwitcherOpen(false);
            }
            mainEl.scrollTop = 0;
            if (state.fitMode) applyFitZoom();
            triggerChartsRedraw();
          }, 55);
        });
      }

      // Intercept internal #sec-XX anchor links inside slides while in PPT mode
      mainEl.addEventListener('click', function (e) {
        if (!state.active) return;
        var a = e.target.closest('a[href^="#"]');
        if (!a) return;
        var targetId = (a.getAttribute('href') || '').slice(1);
        if (!targetId) return;
        for (var i = 0; i < slides.length; i++) {
          if (slides[i].id === targetId || slides[i].querySelector('#' + CSS.escape(targetId))) {
            e.preventDefault();
            goToSlide(i, i > state.index ? 'next' : 'prev');
            return;
          }
        }
      });

      // Mouse activity wakes HUD & moves laser pointer
      window.addEventListener('mousemove', function (e) {
        if (!state.active) return;
        resetIdleTimer();
        if (state.laserOn && refs.laser) {
          refs.laser.style.transform = 'translate3d(' + (e.clientX + 100) + 'px,' + (e.clientY + 100) + 'px,0)';
        }
      }, { passive: true });

      // Touch horizontal swipe navigation
      var touchStartX = 0;
      var touchStartY = 0;
      var touchIgnore = false;
      mainEl.addEventListener('touchstart', function (e) {
        if (!state.active || !e.touches || e.touches.length !== 1) return;
        touchIgnore = !!(e.target && e.target.closest('.table-wrap, input[type="range"], canvas'));
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        resetIdleTimer();
      }, { passive: true });

      mainEl.addEventListener('touchend', function (e) {
        if (!state.active || touchIgnore || !e.changedTouches || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
          if (dx < 0 && state.index < slides.length - 1) goToSlide(state.index + 1, 'next');
          else if (dx > 0 && state.index > 0) goToSlide(state.index - 1, 'prev');
        }
      }, { passive: true });
    }

    function enterPpt(startIdx, skipNativeFullscreen) {
      if (state.active) return;
      mountChromeOnce();

      state.prevScrollY = window.scrollY || document.documentElement.scrollTop || 0;
      state.index = typeof startIdx === 'number' ? Math.max(0, Math.min(slides.length - 1, startIdx)) : detectCurrentViewportSlide();
      state.startIndex = state.index;
      state.active = true;
      state.enteredFullscreen = false;

      document.documentElement.classList.add('anan-ppt-active');
      document.documentElement.classList.remove('anan-ppt-idle');

      goToSlide(state.index, 'fade');
      startClock();
      resetIdleTimer();

      if (!skipNativeFullscreen) {
        requestNativeFullscreen().then(function (ok) {
          state.enteredFullscreen = !!ok;
          syncHudUI();
          if (state.fitMode) applyFitZoom();
          triggerChartsRedraw();
        });
      }

      showToast(txt('已进入全屏 PPT 模式 · ← → 翻页 · G 总览 · Esc 退出', 'PPT Mode · ← → Navigate · G Overview · Esc Exit'));
    }

    function exitPpt() {
      if (!state.active) return;
      var endedSlide = slides[state.index];
      var changedSlide = state.index !== state.startIndex;

      state.active = false;
      stopAutoplay();
      stopClock();
      if (state.idleTimer) clearTimeout(state.idleTimer);
      if (state.animTimer) clearTimeout(state.animTimer);

      state.overviewOpen = false;
      state.switcherOpen = false;
      state.helpOpen = false;
      state.laserOn = false;
      state.fitMode = false;

      document.documentElement.classList.remove(
        'anan-ppt-active',
        'anan-ppt-idle',
        'anan-ppt-fit',
        'anan-ppt-laser-on',
        'anan-ppt-overview-open',
        'anan-ppt-switcher-open',
        'anan-ppt-help-open'
      );

      for (var i = 0; i < slides.length; i++) {
        slides[i].classList.remove('anan-ppt-slide-active', 'anan-ppt-enter-next', 'anan-ppt-enter-prev', 'anan-ppt-enter-fade');
        slides[i].style.zoom = '';
      }

      if (getFullscreenEl()) {
        state.suppressFsExit = true;
        exitNativeFullscreen();
        setTimeout(function () { state.suppressFsExit = false; }, 350);
      }

      requestAnimationFrame(function () {
        if (changedSlide && endedSlide) {
          try { endedSlide.scrollIntoView({ behavior: 'auto', block: 'start' }); } catch (e) {}
        } else {
          window.scrollTo(0, state.prevScrollY);
        }
        triggerChartsRedraw();
      });
    }

    // Handle native fullscreen exit (e.g. browser Esc exits fullscreen)
    function onFullscreenChange() {
      if (!state.active) return;
      var fsNow = !!getFullscreenEl();
      if (fsNow) {
        state.enteredFullscreen = true;
        syncHudUI();
        if (state.fitMode) applyFitZoom();
        triggerChartsRedraw();
      } else if (state.enteredFullscreen && !state.suppressFsExit) {
        exitPpt();
      } else {
        syncHudUI();
        if (state.fitMode) applyFitZoom();
        triggerChartsRedraw();
      }
    }
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);

    // Recompute fit zoom on viewport resize
    window.addEventListener('resize', function () {
      if (state.active && state.fitMode) {
        requestAnimationFrame(applyFitZoom);
      }
    }, { passive: true });

    // Capture-phase keyboard handler
    window.addEventListener('keydown', function (e) {
      var k = e.key;
      var kl = (k || '').toLowerCase();

      // Launch shortcut outside PPT mode: P or F5
      if (!state.active) {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (isEditableTarget(e.target)) return;
        var cmdOpen = document.getElementById('sh-cmd-backdrop');
        if (cmdOpen && cmdOpen.classList.contains('is-open')) return;
        if (kl === 'p' || k === 'F5') {
          e.preventDefault();
          enterPpt();
        }
        return;
      }

      // Inside PPT mode
      if (isEditableTarget(e.target)) {
        if (k === 'Escape') {
          e.target.blur();
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;
      resetIdleTimer();

      if (k === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (state.helpOpen) setHelpOpen(false);
        else if (state.switcherOpen) setSwitcherOpen(false);
        else if (state.overviewOpen) setOverviewOpen(false);
        else exitPpt();
        return;
      }

      if (kl === 'g') {
        e.preventDefault();
        e.stopPropagation();
        setOverviewOpen(!state.overviewOpen);
        return;
      }

      if (kl === 'q' && hasSwitcher) {
        e.preventDefault();
        e.stopPropagation();
        setSwitcherOpen(!state.switcherOpen);
        return;
      }

      if (k === '?' || kl === 'h') {
        e.preventDefault();
        e.stopPropagation();
        renderHelpRows();
        setHelpOpen(!state.helpOpen);
        return;
      }

      // When a modal overlay is open, skip slide navigation keys
      if (state.overviewOpen || state.switcherOpen || state.helpOpen) return;

      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        if (state.index < slides.length - 1) goToSlide(state.index + 1, 'next');
        else showToast(txt('已是最后一页', 'Last slide'));
        return;
      }

      if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') {
        e.preventDefault();
        e.stopPropagation();
        if (state.index > 0) goToSlide(state.index - 1, 'prev');
        else showToast(txt('已是第一页', 'First slide'));
        return;
      }

      if (k === 'ArrowDown') {
        var canDown = mainEl.scrollTop + mainEl.clientHeight < mainEl.scrollHeight - 8;
        if (!canDown) {
          e.preventDefault();
          e.stopPropagation();
          if (state.index < slides.length - 1) goToSlide(state.index + 1, 'next');
        }
        return;
      }

      if (k === 'ArrowUp') {
        if (mainEl.scrollTop <= 6) {
          e.preventDefault();
          e.stopPropagation();
          if (state.index > 0) goToSlide(state.index - 1, 'prev');
        }
        return;
      }

      if (k === 'Home') {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(0, 'prev');
        return;
      }

      if (k === 'End') {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(slides.length - 1, 'next');
        return;
      }

      if (/^[1-9]$/.test(k)) {
        var num = parseInt(k, 10) - 1;
        if (num < slides.length) {
          e.preventDefault();
          e.stopPropagation();
          goToSlide(num, num > state.index ? 'next' : 'prev');
        }
        return;
      }

      if (kl === 'a') {
        e.preventDefault();
        e.stopPropagation();
        toggleAutoplay();
        return;
      }

      if (kl === 'z') {
        e.preventDefault();
        e.stopPropagation();
        toggleFitMode();
        return;
      }

      if (kl === 'l') {
        e.preventDefault();
        e.stopPropagation();
        toggleLaser();
        return;
      }

      if (kl === 't') {
        e.preventDefault();
        e.stopPropagation();
        toggleThemeInPpt();
        return;
      }

      if (kl === 'f') {
        e.preventDefault();
        e.stopPropagation();
        toggleNativeFullscreen();
        return;
      }
    }, true);

    // Mount Entry Trigger Buttons
    function mountTriggers() {
      // 1. Top Site Header Action Button
      var shActions = document.querySelector('#anan-site-header .sh-actions');
      if (shActions && !document.getElementById('ananPptHeaderBtn')) {
        var hBtn = document.createElement('button');
        hBtn.type = 'button';
        hBtn.id = 'ananPptHeaderBtn';
        hBtn.className = 'anan-ppt-header-btn';
        hBtn.innerHTML = ICONS.present + '<span class="anan-ppt-btn-label"></span>';
        hBtn.addEventListener('click', function () { enterPpt(); });
        var langAnchor = shActions.querySelector('#langSwitchGroup, #sh-lang-toggle, .sh-mobile-btn');
        if (langAnchor) shActions.insertBefore(hBtn, langAnchor);
        else shActions.appendChild(hBtn);
      }

      // 2. Hub Switcher Banner Button (right next to Prev / Overview / Next on 10Y financial hubs)
      if (hasSwitcher && !document.getElementById('ananPptHubBtn')) {
        var ctrlBar = switcherEl.querySelector('.ip-hub-controls, .hub-nav-controls, .banner-actions, .hub-nav-btns, .switcher-controls, .sw-controls, .switcher-nav');
        if (ctrlBar) {
          var hubBtn = document.createElement('button');
          hubBtn.type = 'button';
          hubBtn.id = 'ananPptHubBtn';
          hubBtn.className = 'mui-btn anan-ppt-hub-btn';
          hubBtn.innerHTML = ICONS.present + '<span></span>';
          hubBtn.addEventListener('click', function () { enterPpt(0); });
          ctrlBar.appendChild(hubBtn);
        }
      }

      // 3. Left Sidebar TOC Card Footer Button (right below chapter list)
      var tocNav = document.querySelector('#muiSidebar nav.sidebar-card, #muiSidebar #tocNavList');
      var sideHost = tocNav ? (tocNav.matches('nav.sidebar-card') ? tocNav : tocNav.closest('.sidebar-card')) : null;
      if (sideHost && !document.getElementById('ananPptSideBtn')) {
        var wrap = document.createElement('div');
        wrap.className = 'anan-ppt-side-wrap';
        var sBtn = document.createElement('button');
        sBtn.type = 'button';
        sBtn.id = 'ananPptSideBtn';
        sBtn.className = 'anan-ppt-side-btn';
        sBtn.innerHTML = ICONS.present + '<span></span>';
        sBtn.addEventListener('click', function () {
          document.body.classList.remove('drawer-open', 'portal-detail-drawer');
          enterPpt();
        });
        wrap.appendChild(sBtn);
        sideHost.appendChild(wrap);
      }

      syncTriggerLabels();
    }

    mountTriggers();

    // Observe theme / language changes to keep triggers & HUD synced
    new MutationObserver(function () {
      syncTriggerLabels();
      if (state.active) {
        syncHudUI();
        if (state.overviewOpen) renderOverviewGrid();
        if (state.helpOpen) renderHelpRows();
      }
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'data-lang', 'data-theme', 'class']
    });

    // Observe active period changes (e.g. clicking a bar in chartCh1 during PPT)
    if (hasSwitcher) {
      var modeChip = switcherEl.querySelector('#bannerModeChip, #hubModeChip, #switcherBadge, #swModeBadge');
      if (modeChip) {
        new MutationObserver(function () {
          if (state.active) syncHudUI();
        }).observe(modeChip, { childList: true, characterData: true, subtree: true });
      }
    }

    // Optional URL auto-launch via ?ppt=1 or ?present=1
    try {
      var usp = new URLSearchParams(window.location.search || '');
      if (usp.get('ppt') === '1' || usp.get('present') === '1') {
        var sParam = parseInt(usp.get('slide') || '1', 10);
        setTimeout(function () {
          enterPpt(isNaN(sParam) ? 0 : Math.max(0, sParam - 1), true);
        }, 120);
      }
    } catch (e) {}

    window.AnanReportPPT = {
      enter: enterPpt,
      exit: exitPpt,
      goTo: function (idx) { if (state.active) goToSlide(idx, 'fade'); },
      getSlideCount: function () { return slides.length; }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReportPpt);
  } else {
    initReportPpt();
  }
})();
