/* ============================================================================
   10-Year Financial Monograph Engine · Apple HIG & Liquid Glass Edition
   - Adaptive Light & Dark semantic SVG palette (re-renders on theme change)
   - Sortable macOS multi-tab financial tables (Annual / Quarterly / Cash Flow + CSV)
   - Collapsible Liquid Glass sidebar + Mobile floating Liquid Glass tab bar
   - Accessible charts (<title>, <desc>, non-color directional signs ▲/▼)
   ============================================================================ */
(function () {
  'use strict';

  var CFG = window.MONOGRAPH_CONFIG;
  if (!CFG) return;

  var WB_MASTER_ITEMS = [
    { id: 1, band: 'business', zh: '这门生意是否易于理解？', en: 'Is the business simple and understandable?', rubricZh: '能力圈检验 · 能否用三句话讲清未来 10 年商业逻辑', insightZh: '巴菲特能力圈第一铁律：“不要投资你看不懂的生意。”如果一家公司的盈利路径高度依赖复杂黑盒或瞬息万变的技术押注，就应坦然放进桌上的“太难（Too Hard）”文件夹。' },
    { id: 2, band: 'business', zh: '你知道这家公司是如何赚钱的吗？', en: 'Do you know how the company actually makes money?', rubricZh: '单位经济模型 · 收入来源、毛利结构与自由现金流转化', insightZh: '穿透财报表面看清真实赚钱引擎：谁买单、复购率如何、定价与成本结构怎样、利润能否实打实沉淀为自由现金流。' },
    { id: 3, band: 'business', zh: '这家公司是否有持续一致的经营历史？', en: 'Does the business have a consistent operating history?', rubricZh: '穿越周期检验 · 5–10 年主业连贯、非频繁转型', insightZh: '巴菲特偏爱历经衰退、通胀与竞争洗礼依然稳健盈利的“老牌复利机器”。他反复提醒：“困境反转（Turnarounds）极少真正反转成功。”' },
    { id: 4, band: 'business', zh: '这家公司是否具有良好的长期前景？', en: 'Does the business have favorable long-term prospects?', rubricZh: '特许权检验 · 10–20 年后是否依然被需要且难以替代', insightZh: '区分真正的“经济特许权（Economic Franchise）”与普通商品生意：特许权提供被长期需要、几乎没有近似替代品、且不受价格管制的产品或服务。' },
    { id: 5, band: 'business', zh: '这家公司是否有宽阔的“护城河”？', en: 'Does the company possess a wide economic moat?', rubricZh: '五大护城河 · 品牌/转换成本/网络效应/成本优势/有效规模', insightZh: '护城河保护企业的超额资本回报免受竞争蚕食。更关键的是动态趋势：这条护城河是在逐年变宽变深，还是正在被新技术或新渠道悄然侵蚀？' },
    { id: 6, band: 'business', zh: '这是不是一门“傻瓜”也能经营赚钱的生意？', en: 'Is it a business even a “ham sandwich” could run?', rubricZh: '生意先天质地 · 结构性优势胜过个人英雄主义', insightZh: '巴菲特名言：“去买一家连傻瓜都能经营好的公司，因为迟早会有傻瓜来经营它。”当才华横溢的管理者遇上先天糟糕的行业时，保持名声的往往是行业本身。' },
    { id: 7, band: 'business', zh: '运营是否只需要很少的再投资？', en: 'Does the operation require minimal capital reinvestment?', rubricZh: '轻资本复利 · 维护性 CapEx 占经营现金流比例低', insightZh: '对比“喜诗糖果”与“纺织厂/航空业”：顶级生意不需要每年把赚来的现金全砸进昂贵厂房与设备更新，就能随销量与提价源源不断输出可自由分配现金。' },
    { id: 8, band: 'business', zh: '公司是否有能力根据通胀自由定价？', en: 'Can the company raise prices freely to offset inflation?', rubricZh: '核心单一指标 · 提价 5%–10% 后客户不流失', insightZh: '巴菲特在 2011 年明确指出：“评估一家企业最重要的单一决策指标就是定价权。”如果涨价之前还需要开祈祷会担心客户跑路，说明生意并不够硬。' },
    { id: 9, band: 'business', zh: '你是否阅读了主要竞争对手的年报？', en: 'Have you read the annual reports of major competitors?', rubricZh: '交叉验证 · 精读至少 2 家头部对手 10-K 与电话会', insightZh: '只看目标公司年报极易掉入管理层的单向叙事。横向对照竞争对手的毛利率、份额变化与痛点描述，才能客观看清行业真实格局与护城河边界。' },
    { id: 10, band: 'management', zh: '管理层是否展现了诚信？', en: 'Has management demonstrated integrity?', rubricZh: '用人底线 · 零财务造假、无利益输送、言行一致', insightZh: '巴菲特选人三要素——诚信、智慧、精力，并强调“如果没有第一条，后两条反而会毁掉你”。核查历史承诺兑现度、关联交易与财务重述记录。' },
    { id: 11, band: 'management', zh: '管理层是否展现了智慧？', en: 'Has management demonstrated intelligence?', rubricZh: '商业洞察 · 战略聚焦与高回报资本配置能力', insightZh: '管理层的商业智慧最终体现在资本配置（Capital Allocation）上：是否懂得把资金投向回报率最高的核心赛道，同时果断砍掉低效边缘业务。' },
    { id: 12, band: 'management', zh: '管理层是否展现了充沛的精力？', en: 'Has management demonstrated high energy and passion?', rubricZh: '经营热爱 · 视企业为毕生作品，保持长期专注执行', insightZh: '巴菲特钟爱那些即便早已财务自由、每天仍像“跳着踢踏舞去上班”的经营者——他们真心热爱打磨产品与服务客户，而非把公司当成短期跳板。' },
    { id: 13, band: 'management', zh: '管理层是否理性？', en: 'Is management rational in capital allocation?', rubricZh: '资本理性 · 无高回报项目时低估回购或分红返还股东', insightZh: '理性是评估管理层的终极试金石：当核心主业产生超额现金且再投资回报低于资本成本时，理性的管理层会在低估时回购或直接分红。' },
    { id: 14, band: 'management', zh: '管理层对股东是否坦诚？', en: 'Is management candid with shareholders?', rubricZh: '合伙人文化 · 主动披露失误与风险，不玩公关话术', insightZh: '“在公开场合误导他人的 CEO，很快也会在私下里欺骗自己。”观察过去 5 年致股东信：管理层是否像对待真正合伙人一样坦率汇报失误与逆风？' },
    { id: 15, band: 'management', zh: '管理层是否抵制了通过并购实现的增长？', en: 'Has management resisted growth-by-acquisition?', rubricZh: '内生复利优先 · 拒绝高溢价堆砌营收与商誉膨胀', insightZh: '商业史反复证明，绝大多数高溢价大型并购都在摧毁买方股东价值（虚高协同假设、巨额商誉减值与文化排异）。优先选择靠内生复利增长的企业。' },
    { id: 16, band: 'management', zh: '管理层是否抵制了“机构惯性”？', en: 'Does management resist the “institutional imperative”?', rubricZh: '独立逆向 · 不盲从华尔街共识、不无脑模仿同行', insightZh: '巴菲特在 1989 年股东信总结“机构惯性”四大顽疾：盲目维持现状、把多余现金耗在并购上、用财务模型迎合老板冲动、以及无脑模仿同行任何愚蠢举动。' },
    { id: 17, band: 'management', reverse: true, zh: '在过去3年中，这家公司是否进行过并购？', en: 'Has the company made acquisitions in the past 3 years?', rubricZh: '逆向排雷项 · 近 3 年无重大溢价并购（或仅极审慎小额补强）即勾选 ✓', insightZh: '翻看近 3 年现金流量表中的“Acquisitions”项目与商誉变动。若无重大并购，或仅有价格克制的技术补强，即可勾选通过；若频繁大额并购撑规模，点击红旗警示。' },
    { id: 18, band: 'management', zh: '股票期权是与管理层个人绩效挂钩，还是与组织整体绩效挂钩？', en: 'Are incentives aligned with controllable unit ROIC?', rubricZh: '激励精准度 · 薪酬与可控单元的长期 ROIC / 价值创造对齐', insightZh: '巴菲特多次指出：单纯挂钩全公司股价的“大锅饭期权”极不合理。优秀治理会让激励精准对齐可控绩效与资本成本。' },
    { id: 19, band: 'financials', zh: '股票期权是否被视为费用？', en: 'Are stock options honestly treated as an operating expense?', rubricZh: '真实盈利质量 · 关注 GAAP 利润，警惕用 Non-GAAP 剔除巨额 SBC', insightZh: '巴菲特 1992 年经典三问：“如果期权不是薪酬，那它是什么？如果薪酬不是费用，那它是什么？如果费用不计入利润计算，它到底该放在哪里？”' },
    { id: 20, band: 'financials', zh: '净资产收益率（ROE）是否足够？', en: 'Is Return on Equity (ROE) consistently high?', rubricZh: '盈利成色 · 低杠杆下 5–10 年平均 ROE 持续 > 15%–20%', insightZh: '巴菲特最看重在不靠高负债硬撑的前提下，长期保持高水平的 ROE 与 ROIC。用杜邦公式核查高 ROE 来自高利润率与高周转，而非高杠杆。' },
    { id: 21, band: 'financials', zh: '公司财务状况是否稳健？', en: 'Is the balance sheet conservative and sound?', rubricZh: '资产负债表堡垒 · 现金充裕、净负债/FCF < 3x、高利息保障', insightZh: '确保公司在金融危机、利率飙升或行业低谷期绝不会“依赖陌生人的善意”续命。低债务与充沛自由现金流是穿越黑天鹅的底气。' },
    { id: 22, band: 'financials', zh: '公司是否在大多数年份都保持了高于市场平均水平的盈利增长？', en: 'Has earnings growth beaten the market in most years?', rubricZh: '复利稳定性 · 5–10 年 EPS 与自由现金流增速持续跑赢标普均值', insightZh: '拉长 5–10 年审视每股盈利（EPS）与自由现金流的年度轨迹：不仅看峰值年份，更看多数年份是否稳定跑赢大盘长期均值（7%–9%）。' },
    { id: 23, band: 'financials', zh: '公司是否具备高毛利率与高利润率？', en: 'Does the company maintain high profit margins?', rubricZh: '定价权与成本效率 · 显著高于行业均值的毛利率与营业利润率', insightZh: '持续高于同行的毛利率与营业利润率，是护城河与定价权在利润表上的直接量化印证，也为经济下行期提供厚实缓冲垫。' },
    { id: 24, band: 'financials', zh: '公司是否只保留必要资本，其余高效回馈或高回报再投资？', en: 'Does every $1 retained create > $1 of market value?', rubricZh: '一元测试 · 留存收益每 $1 创造 > $1 长期内在价值', insightZh: '巴菲特“一元测试（$1 Test）”：检验过去 5–10 年企业留存的每一美元利润，是否通过高 ROIC 再投资或低估回购创造了超过一美元的长期市场价值。' }
  ];

  var WB_BANDS = [
    { key: 'business', title: '商业模式与护城河（第 1–9 条）' },
    { key: 'management', title: '管理层诚信与资本配置（第 10–18 条）' },
    { key: 'financials', title: '财务质量与复利成色（第 19–24 条）' }
  ];

  var QUARTERS = CFG.quarters || [];
  var ANNUALS = CFG.annuals || [];
  var Q_BY_ID = {};
  QUARTERS.forEach(function (q, i) { q._idx = i; Q_BY_ID[q.id] = q; });
  var A_BY_ID = {};
  ANNUALS.forEach(function (a, i) { a._idx = i; A_BY_ID[a.id] = a; });

  var LATEST_ANNUAL = ANNUALS[ANNUALS.length - 1] || {};
  var FIRST_ANNUAL = ANNUALS[0] || {};
  var FULL_ANNUALS = ANNUALS.filter(function (a) { return !a.is_ttm; });
  var CUM_ANNUALS = FULL_ANNUALS.length >= 5 ? FULL_ANNUALS : ANNUALS;

  var CUM_TOTAL = (function () {
    function sumOpt(k) {
      var has = false, total = 0;
      CUM_ANNUALS.forEach(function (r) {
        if (typeof r[k] === 'number' && !isNaN(r[k])) { has = true; total += r[k]; }
      });
      return has ? total : null;
    }
    function sumRevWhere(k) {
      var total = 0;
      CUM_ANNUALS.forEach(function (r) {
        if (typeof r[k] === 'number' && !isNaN(r[k]) && typeof r.rev === 'number' && !isNaN(r.rev)) total += r.rev;
      });
      return total;
    }
    var rev = sumOpt('rev') || 0, gm = sumOpt('gm'), op_inc = sumOpt('op_inc'), ni = sumOpt('ni');
    var revGm = sumRevWhere('gm'), revOp = sumRevWhere('op_inc'), revNi = sumRevWhere('ni');
    return {
      id: 'overview',
      rev: rev, cos: sumOpt('cos'), gm: gm, rd: sumOpt('rd'), sga: sumOpt('sga'),
      op_inc: op_inc, ni: ni, ocf: sumOpt('ocf'), capex: sumOpt('capex'),
      fcf: sumOpt('fcf'), buy: sumOpt('buy'), div: sumOpt('div'),
      gm_pct: (revGm && gm != null) ? +((gm / revGm) * 100).toFixed(2) : null,
      opm_pct: (revOp && op_inc != null) ? +((op_inc / revOp) * 100).toFixed(2) : null,
      nim_pct: (revNi && ni != null) ? +((ni / revNi) * 100).toFixed(2) : null
    };
  })();

  /* ---------- Adaptive Semantic Palette Reader ---------- */
  function readPalette() {
    var cs = getComputedStyle(document.documentElement);
    function get(name, fb) {
      var v = (cs.getPropertyValue(name) || '').trim();
      return v || fb;
    }
    return {
      blue: get('--chart-blue', '#0071ec'),
      teal: get('--chart-teal', '#0b7a6c'),
      indigo: get('--chart-indigo', '#5856d6'),
      orange: get('--chart-orange', '#b25a00'),
      red: get('--chart-red', '#c4221a'),
      cyan: get('--chart-cyan', '#0077a8'),
      gray: get('--chart-gray', '#636366'),
      grid: get('--chart-grid', 'rgba(60,60,67,0.13)'),
      axis: get('--chart-axis', 'rgba(60,60,67,0.73)'),
      label: get('--label', '#000000'),
      label2: get('--label-2', 'rgba(60,60,67,0.73)'),
      cell: get('--bg-cell', '#ffffff'),
      accentSoft: get('--accent-soft', 'rgba(0,122,255,0.11)')
    };
  }

  function seriesPaletteColor(index, pal) {
    var list = [pal.blue, pal.teal, pal.cyan, pal.indigo, pal.gray, pal.orange];
    return list[index % list.length];
  }

  /* ---------- Formatting Helpers ---------- */
  var CUR = CFG.currencySymbol || '$';
  var EPS_CUR = CFG.epsSymbol || CUR;
  function fmtB(m) {
    if (m === null || m === undefined || isNaN(m)) return '—';
    var sign = m < 0 ? '-' : '';
    var a = Math.abs(m);
    if (a >= 1000000) return sign + CUR + (a / 1000000).toFixed(2) + 'T';
    if (a >= 1000) return sign + CUR + (a / 1000).toFixed(2) + 'B';
    if (a >= 10 || a === 0) return sign + CUR + Math.round(a) + 'M';
    return sign + CUR + a.toFixed(1) + 'M';
  }
  function fmtB1(m) {
    if (m === null || m === undefined || isNaN(m)) return '—';
    var sign = m < 0 ? '-' : '';
    var a = Math.abs(m);
    if (a >= 1000000) return sign + CUR + (a / 1000000).toFixed(1) + 'T';
    if (a >= 1000) return sign + CUR + (a / 1000).toFixed(1) + 'B';
    if (a >= 10 || a === 0) return sign + CUR + Math.round(a) + 'M';
    return sign + CUR + a.toFixed(1) + 'M';
  }
  function fmtEps(v) {
    if (v === null || v === undefined || isNaN(v)) return '—';
    var n = Number(v);
    return (n < 0 ? '-' : '') + EPS_CUR + Math.abs(n).toFixed(2);
  }
  function fmtPct(v, d) {
    if (v === null || v === undefined || isNaN(v)) return '—';
    return Number(v).toFixed(d === undefined ? 2 : d) + '%';
  }
  function fmtSignedPct(v) {
    if (v === null || v === undefined || isNaN(v)) return '';
    return (v >= 0 ? '▲ +' : '▼ ') + Math.abs(Number(v)).toFixed(1) + '%';
  }
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Application State ---------- */
  var WB_KEY = 'anan_wb24_' + (CFG.ticker || 'report').toLowerCase();
  var wbSaved = null;
  try { wbSaved = JSON.parse(localStorage.getItem(WB_KEY) || 'null'); } catch (e) {}

  var state = {
    mode: 'overview',
    ch1Gran: 'annual',
    ch1View: 'margin',
    ch3Tab: 'annual',
    ch3Sort: { key: null, dir: 'desc' },
    sf: 'all',
    pillar: 0,
    annualOpen: true,
    sim: {
      principal: (CFG.simDefaults && CFG.simDefaults.principal) || 100000,
      years: (CFG.simDefaults && CFG.simDefaults.years) || 10,
      cagr: (CFG.simDefaults && CFG.simDefaults.cagr) || 11.5,
      boost: CFG.simDefaults && CFG.simDefaults.boost !== undefined ? CFG.simDefaults.boost : true,
      boostRate: (CFG.simDefaults && CFG.simDefaults.boostRate) || 2.5
    },
    wbChecked: (wbSaved && Array.isArray(wbSaved.checked)) ? wbSaved.checked : (CFG.wbPresetChecked || []).slice(),
    wbFlagged: (wbSaved && Array.isArray(wbSaved.flagged)) ? wbSaved.flagged : (CFG.wbPresetFlagged || []).slice(),
    wbBand: 'unchecked',
    wbOpen: {}
  };

  function getActiveRecord() {
    if (state.mode === 'overview') return LATEST_ANNUAL;
    return A_BY_ID[state.mode] || Q_BY_ID[state.mode] || LATEST_ANNUAL;
  }

  function getPrevRecord(rec) {
    if (!rec) return null;
    if (A_BY_ID[rec.id]) return rec._idx > 0 ? ANNUALS[rec._idx - 1] : null;
    if (Q_BY_ID[rec.id]) return rec._idx >= 4 ? QUARTERS[rec._idx - 4] : null;
    return null;
  }

  function calcYoY(cur, prev) {
    if (cur == null || prev == null || !prev) return null;
    return +(((cur - prev) / Math.abs(prev)) * 100).toFixed(1);
  }

  function yoyBadgeHtml(v) {
    if (v === null || v === undefined || isNaN(v)) return '';
    var cls = v >= 0 ? 'sig-pos' : 'sig-neg';
    return '<span class="' + cls + '">' + (v >= 0 ? '▲ +' : '▼ ') + Math.abs(Number(v)).toFixed(1) + '%</span>';
  }

  function fmtYoYArrow(v) {
    if (v === null || v === undefined || isNaN(v)) return '';
    return (v >= 0 ? '▲ +' : '▼ ') + Math.abs(v).toFixed(1) + '% YoY';
  }

  /* ---------- Toast & Floating Liquid Glass Popovers ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  function positionPopover(el, e) {
    var cw = el.offsetWidth || 280, ch = el.offsetHeight || 130;
    var left = e.clientX + 16, top = e.clientY + 14;
    if (left + cw > window.innerWidth - 14) left = e.clientX - cw - 16;
    if (left < 12) left = 12;
    if (top + ch > window.innerHeight - 14) top = e.clientY - ch - 14;
    if (top < 64) top = 64;
    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }

  function showTip(e, html) {
    var tip = document.getElementById('chartTooltip');
    if (!tip) return;
    tip.innerHTML = html;
    tip.classList.add('show');
    positionPopover(tip, e);
  }
  function hideTip() {
    var tip = document.getElementById('chartTooltip');
    if (tip) tip.classList.remove('show');
  }

  function showSankeyCard(e, meta) {
    var card = document.getElementById('sankeyHoverCard');
    if (!card || !meta) return;
    card.innerHTML =
      '<div class="shc-top"><span class="shc-title">' + escHtml(meta.title) + '</span>' +
      (meta.badge ? '<span class="shc-badge">' + escHtml(meta.badge) + '</span>' : '') + '</div>' +
      '<div class="shc-val" style="color:' + escHtml(meta.color || 'var(--accent-text)') + ';">' + escHtml(meta.val) + '</div>' +
      (meta.sub ? '<div class="shc-sub">' + escHtml(meta.sub) + '</div>' : '') +
      (meta.desc ? '<div class="shc-desc">' + escHtml(meta.desc) + '</div>' : '');
    card.classList.add('show');
    positionPopover(card, e);
  }
  function hideSankeyCard() {
    var card = document.getElementById('sankeyHoverCard');
    if (card) card.classList.remove('show');
  }

  /* ========================== CH00: HERO & INSET GROUPED LEDGER ========================== */
  function renderHeroAndLedger() {
    var rec = getActiveRecord();
    var isOv = state.mode === 'overview';
    var statusEl = document.getElementById('toolbarPeriodStatus');
    var resetBtn = document.getElementById('btnResetOverview');

    if (statusEl) {
      statusEl.textContent = isOv ? ('十年全景 · ' + CFG.shortSpan) : ('当前财期 · ' + rec.id);
    }
    if (resetBtn) {
      resetBtn.style.display = isOv ? 'none' : 'inline-flex';
    }

    var eraTag = document.getElementById('heroEraTag');
    var endDate = document.getElementById('heroEndDate');
    var heroTitle = document.getElementById('heroTitle');
    var heroProse = document.getElementById('heroProse');
    var lhL = document.getElementById('ledgerHeadLeft');
    var lhR = document.getElementById('ledgerHeadRight');
    var body = document.getElementById('ledgerBody');

    if (isOv) {
      if (eraTag) eraTag.textContent = CFG.hero.eraTag;
      if (endDate) endDate.textContent = CFG.hero.endDate;
      if (heroTitle) heroTitle.textContent = CFG.hero.title;
      if (heroProse) heroProse.textContent = CFG.hero.prose;
      if (lhL) lhL.textContent = '审计总账 · Audited Ledger';
      if (lhR) lhR.textContent = CFG.shortSpan + ' (' + QUARTERS.length + 'Q)';
      if (body) {
        body.innerHTML = (CFG.overviewLedger || []).map(function (r) {
          var dCls = r.deltaType === 'neg' ? 'sig-neg' : 'sig-pos';
          return '<div class="list-row' + (r.focal ? ' is-focal' : '') + '">' +
            '<div><div class="list-row-primary">' + escHtml(r.label) + '</div><div class="list-row-secondary">' + escHtml(r.sub) + '</div></div>' +
            '<div class="list-row-trailing"><div class="list-val">' + escHtml(r.val) + '</div>' +
            (r.delta ? '<div style="margin-top:4px;"><span class="' + dCls + '">' + escHtml(r.delta) + '</span></div>' : '') +
            '</div></div>';
        }).join('');
      }
    } else {
      var isA = !!A_BY_ID[rec.id];
      if (eraTag) eraTag.textContent = (isA ? '年度审计 · ' : '单季明细 · ') + rec.id;
      if (endDate) endDate.textContent = '期末截止 ' + (rec.end || '—') + ' · 点击柱体或表格行可切换财期';
      if (heroTitle) heroTitle.textContent = rec.tag_zh || (CFG.companyZh + ' · ' + rec.id + ' 财报深度拆解');
      if (heroProse) heroProse.textContent = rec.hl_zh || '';
      if (lhL) lhL.textContent = isA ? '年度审计总账' : '单季审计总账';
      if (lhR) lhR.textContent = rec.id;

      var prev = getPrevRecord(rec);
      var yoyRev = rec.yoy_rev != null ? rec.yoy_rev : calcYoY(rec.rev, prev && prev.rev);
      var yoyOp = calcYoY(rec.op_inc, prev && prev.op_inc);
      var yoyNi = calcYoY(rec.ni, prev && prev.ni);
      var segSub = (rec.seg2 != null && rec.rev)
        ? (CFG.seg2Label + ' ' + fmtB(rec.seg2) + '（占 ' + fmtPct((rec.seg2 / rec.rev) * 100, 1) + '）')
        : ('截止 ' + (rec.end || '—'));
      var rows = [
        { label: isA ? '财年总营收' : '单季总营收', sub: segSub, val: fmtB(rec.rev), delta: yoyRev != null ? fmtSignedPct(yoyRev) + ' YoY' : '', neg: yoyRev != null && yoyRev < 0, focal: true },
        { label: '综合毛利润与毛利率', sub: '营业成本 ' + fmtB(rec.cos), val: fmtPct(rec.gm_pct), delta: fmtB(rec.gm), neg: false },
        { label: '营业利润 (OpInc)', sub: 'R&D ' + fmtB(rec.rd) + ' · SG&A ' + fmtB(rec.sga), val: fmtB(rec.op_inc), delta: 'OpM ' + fmtPct(rec.opm_pct) + (yoyOp != null ? ' · ' + fmtSignedPct(yoyOp) : ''), neg: yoyOp != null && yoyOp < 0 },
        { label: '归母净利润 (Net Inc)', sub: '稀释 EPS ' + fmtEps(rec.eps), val: fmtB(rec.ni), delta: 'NIM ' + fmtPct(rec.nim_pct) + (yoyNi != null ? ' · ' + fmtSignedPct(yoyNi) : ''), neg: yoyNi != null && yoyNi < 0 },
        { label: '自由现金流 (FCF)', sub: 'OCF ' + fmtB(rec.ocf) + ' · CapEx ' + fmtB(rec.capex), val: fmtB(rec.fcf), delta: (rec.fcf != null && rec.ni > 0) ? ('转化率 ' + ((rec.fcf / rec.ni) * 100).toFixed(0) + '%') : '', neg: rec.fcf != null && rec.fcf < 0 }
      ];
      if (body) {
        body.innerHTML = rows.map(function (r) {
          var dCls = r.neg ? 'sig-neg' : 'sig-pos';
          return '<div class="list-row' + (r.focal ? ' is-focal' : '') + '">' +
            '<div><div class="list-row-primary">' + escHtml(r.label) + '</div><div class="list-row-secondary">' + escHtml(r.sub) + '</div></div>' +
            '<div class="list-row-trailing"><div class="list-val">' + escHtml(r.val) + '</div>' +
            (r.delta ? '<div style="margin-top:4px;"><span class="' + dCls + '">' + escHtml(r.delta) + '</span></div>' : '') +
            '</div></div>';
        }).join('');
      }
    }
  }

  /* ========================== CH01: PERIOD NAVIGATOR ========================== */
  function renderPeriodStrip() {
    var strip = document.getElementById('monographPeriodStrip');
    if (!strip || !ANNUALS.length) return;

    var activeRec = getActiveRecord();
    var activeFy = state.mode === 'overview'
      ? (LATEST_ANNUAL.fy || (QUARTERS.length ? QUARTERS[QUARTERS.length - 1].fy : null))
      : activeRec.fy;
    var fyQuarters = QUARTERS.filter(function (q) { return q.fy === activeFy; });
    if (!fyQuarters.length && QUARTERS.length) {
      activeFy = QUARTERS[QUARTERS.length - 1].fy;
      fyQuarters = QUARTERS.filter(function (q) { return q.fy === activeFy; });
    }

    var activeText = state.mode === 'overview'
      ? ('十年全景 · ' + CFG.shortSpan)
      : (activeRec.id + (activeRec.end ? ' · 截止 ' + activeRec.end : ''));

    var fyHtml = '<button class="ps-pill' + (state.mode === 'overview' ? ' active' : '') + '" data-ps-mode="overview" aria-pressed="' + (state.mode === 'overview') + '" type="button">十年全景</button>';
    ANNUALS.forEach(function (a) {
      var isAct = state.mode === a.id || (Q_BY_ID[state.mode] && Q_BY_ID[state.mode].fy === a.fy);
      fyHtml += '<button class="ps-pill' + (isAct ? ' active' : '') + '" data-ps-mode="' + escHtml(a.id) + '" aria-pressed="' + isAct + '" type="button">' + escHtml(a.short || a.id) + '</button>';
    });

    var qHtml = '';
    if (fyQuarters.length) {
      qHtml = '<div class="period-q-row"><span class="period-q-hint">FY' + String(activeFy || '').slice(-2) + ' 财季穿透</span>';
      fyQuarters.forEach(function (q) {
        var isAct = state.mode === q.id;
        qHtml += '<button class="ps-pill' + (isAct ? ' active' : '') + '" data-ps-mode="' + escHtml(q.id) + '" aria-pressed="' + isAct + '" type="button">Q' + q.q + ' · ' + fmtB1(q.rev) + '</button>';
      });
      qHtml += '</div>';
    }

    strip.innerHTML =
      '<div class="period-nav-top">' +
        '<span class="period-nav-label">财期穿透导航</span>' +
        '<span class="period-nav-active">' + escHtml(activeText) + '</span>' +
      '</div>' +
      '<div class="period-row" role="group" aria-label="选择财年">' + fyHtml + '</div>' +
      qHtml;
  }

  /* ========================== CH01: CHARTS (ADAPTIVE APPLE SYSTEM PALETTE) ========================== */
  function buildSmoothSpline(pts) {
    if (!pts.length) return '';
    if (pts.length === 1) return 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i > 0 ? i - 1 : i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
      var cp1x = p1[0] + (p2[0] - p0[0]) / 6, cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      var cp2x = p2[0] - (p3[0] - p1[0]) / 6, cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C' + cp1x.toFixed(1) + ',' + cp1y.toFixed(1) + ' ' + cp2x.toFixed(1) + ',' + cp2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d;
  }

  function niceMax(val) {
    if (val <= 0) return 10000;
    var mag = Math.pow(10, Math.floor(Math.log10(val)));
    var norm = val / mag;
    var ceil = norm <= 1.2 ? 1.2 : norm <= 1.5 ? 1.5 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 3 ? 3 : norm <= 4 ? 4 : norm <= 5 ? 5 : norm <= 6 ? 6 : norm <= 8 ? 8 : 10;
    return ceil * mag;
  }

  function isMobileViewport() {
    return typeof window !== 'undefined' && window.innerWidth <= 720;
  }

  function showMarginPopover(e, rec, isAnnual, pal) {
    var card = document.getElementById('sankeyHoverCard');
    if (!card || !rec) return;
    var opexPct = (rec.gm_pct != null && rec.opm_pct != null) ? (rec.gm_pct - rec.opm_pct).toFixed(2) + '%' : '—';
    var s2Pct = (rec.rev && rec.seg2 != null) ? ((rec.seg2 / rec.rev) * 100).toFixed(1) + '%' : null;
    card.innerHTML =
      '<div class="shc-title" style="font-family:var(--font-mono);">' + escHtml(rec.id) + (rec.end ? (' · ' + escHtml(rec.end)) : '') + '</div>' +
      '<div class="shc-bullet-list">' +
        '<div>综合毛利率：<strong style="color:' + pal.blue + ';">' + fmtPct(rec.gm_pct) + '</strong></div>' +
        '<div>营业利润率：<strong style="color:' + pal.teal + ';">' + fmtPct(rec.opm_pct) + '</strong></div>' +
        '<div>归母净利率：<strong style="color:' + pal.indigo + ';">' + fmtPct(rec.nim_pct) + '</strong></div>' +
        '<div>期间费用率：<strong>' + opexPct + '</strong></div>' +
        (s2Pct ? '<div>' + escHtml(CFG.seg2Label) + '占比：<strong>' + s2Pct + '</strong></div>' : '') +
      '</div>' +
      '<div class="shc-foot-note">' + (isAnnual ? '点击切换至该财年完整年报' : '点击切换至该财季明细') + '</div>';
    card.classList.add('show');
    positionPopover(card, e);
  }

  function renderCh1Chart() {
    var pal = readPalette();
    var coName = CFG.companyZh || CFG.ticker || '公司';
    var grp = document.getElementById('ch1GranGroup');
    if (QUARTERS.length <= 20 && state.ch1Gran === 'q-early') state.ch1Gran = 'q-recent';
    if (grp) {
      var earlyBtn = grp.querySelector('[data-gran="q-early"]');
      var recentBtn = grp.querySelector('[data-gran="q-recent"]');
      if (QUARTERS.length <= 20) {
        if (earlyBtn) earlyBtn.style.display = 'none';
        if (recentBtn && QUARTERS.length) recentBtn.textContent = '全部 ' + QUARTERS.length + ' 季';
      }
      grp.querySelectorAll('[data-gran]').forEach(function (b) {
        var on = b.getAttribute('data-gran') === state.ch1Gran;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }
    var isAnnual = state.ch1Gran === 'annual';
    var isMobile = isMobileViewport();
    var qMid = Math.max(0, QUARTERS.length - 20);
    var items = isAnnual
      ? ANNUALS
      : (state.ch1Gran === 'q-early' ? QUARTERS.slice(0, Math.min(20, QUARTERS.length)) : QUARTERS.slice(qMid));

    function fmtPeriodX(it, ann) {
      if (ann) return it.short || String(it.id).replace(/^FY20/, 'FY');
      return String(it.fy).slice(2) + 'Q' + it.q;
    }

    var rangeLabel = isAnnual
      ? (FIRST_ANNUAL.id + ' – ' + LATEST_ANNUAL.id + ' 年度')
      : (items.length ? (items[0].id + ' – ' + items[items.length - 1].id + ' 季度') : '季度走势');

    var activeQ = Q_BY_ID[state.mode] ? state.mode : null;
    var activeFy = A_BY_ID[state.mode] ? A_BY_ID[state.mode].fy : null;
    var titleEl = document.getElementById('ch1Title');
    var noteEl = document.getElementById('ch1Note');
    var el = document.getElementById('ch1Chart');
    if (!el || !items.length) return;

    var W = isMobile ? (isAnnual ? Math.max(660, items.length * 62 + 80) : Math.max(920, items.length * 48 + 80)) : 1040;
    var svgStyle = isMobile ? (' style="width:' + W + 'px;min-width:' + W + 'px;height:auto;"') : '';

    if (state.ch1View === 'rev') {
      var H = 304;
      var pad = { t: 28, r: 20, b: 36, l: 62 };
      var cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
      var maxRaw = Math.max.apply(null, items.map(function (x) { return Math.max(0, x.rev || 0); }));
      var maxV = niceMax(maxRaw * 1.12);
      var ticks = [0, maxV * 0.25, maxV * 0.5, maxV * 0.75, maxV];

      if (titleEl) titleEl.textContent = rangeLabel + '营收结构（' + CFG.seg1Label + ' vs ' + CFG.seg2Label + '）';
      var unitDesc = CFG.unitLabel ? ('单位：' + CFG.unitLabel) : ('单位：' + CUR + 'B / M');
      if (noteEl) noteEl.textContent = '点击任意柱体可联动全页切换至对应财期；' + unitDesc + '。';

      var svg = '<div class="chart-svg-scroll"><svg viewBox="0 0 ' + W + ' ' + H + '"' + svgStyle + ' role="img" aria-label="' + escHtml(coName) + '营收结构趋势图"><title>' + escHtml(rangeLabel) + '营收结构趋势</title><desc>展示' + escHtml(CFG.seg1Label) + '与' + escHtml(CFG.seg2Label) + '营收堆叠柱状图。</desc>';
      ticks.forEach(function (v) {
        var y = pad.t + ch - (v / maxV) * ch;
        svg += '<line x1="' + pad.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + y.toFixed(1) + '" stroke="' + pal.grid + '" stroke-dasharray="' + (v === 0 ? '' : '3,3') + '" />';
        svg += '<text x="' + (pad.l - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + pal.axis + '">' + fmtB1(v) + '</text>';
      });

      var step = cw / items.length;
      var bw = isAnnual ? Math.min(48, step * 0.54) : Math.min(28, Math.max(12, step - 10));
      items.forEach(function (it, i) {
        var cx = pad.l + i * step + step / 2, x = cx - bw / 2;
        var revPos = Math.max(0, it.rev || 0);
        var s2 = Math.max(0, Math.min(revPos, it.seg2 || 0));
        var hTot = (revPos / maxV) * ch, h2 = (s2 / maxV) * ch, h1 = Math.max(0, hTot - h2);
        var y2 = pad.t + ch - hTot, y1 = y2 + h2;
        var isSel = isAnnual
          ? (state.mode === it.id || activeFy === it.fy || (activeQ && Q_BY_ID[activeQ].fy === it.fy))
          : (activeQ === it.id || activeFy === it.fy);
        var op = (!activeQ && !activeFy && state.mode === 'overview') ? 1 : (isSel ? 1 : 0.34);
        if (isSel) svg += '<rect x="' + (x - 5).toFixed(1) + '" y="' + pad.t + '" width="' + (bw + 10).toFixed(1) + '" height="' + ch + '" fill="' + pal.accentSoft + '" rx="6" />';
        svg += '<g class="q-bar" data-id="' + escHtml(it.id) + '" data-kind="' + (isAnnual ? 'annual' : 'quarter') + '" style="cursor:pointer; opacity:' + op + ';">';
        svg += '<rect x="' + x.toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h1.toFixed(1) + '" fill="' + pal.blue + '" rx="2" />';
        if (h2 > 0.5) svg += '<rect x="' + x.toFixed(1) + '" y="' + y2.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h2.toFixed(1) + '" fill="' + pal.teal + '" rx="3" />';
        if (isAnnual) {
          svg += '<text x="' + cx.toFixed(1) + '" y="' + (y2 - 7).toFixed(1) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" font-weight="600" fill="' + pal.label + '">' + fmtB1(it.rev) + '</text>';
        }
        svg += '</g>';
        svg += '<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + (isAnnual || it.q === 1 ? pal.label : pal.axis) + '" font-weight="' + (isAnnual || it.q === 1 ? '600' : '400') + '">' + escHtml(fmtPeriodX(it, isAnnual)) + '</text>';
      });
      svg += '</svg></div>' +
        '<div class="chart-legend-row">' +
          '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.blue + ';"></span>' + escHtml(CFG.seg1Label) + '</span>' +
          '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.teal + ';"></span>' + escHtml(CFG.seg2Label) + '</span>' +
        '</div>';
      el.innerHTML = svg;
      el.querySelectorAll('.q-bar').forEach(function (node) {
        var id = node.getAttribute('data-id'), kind = node.getAttribute('data-kind');
        var rec = kind === 'annual' ? A_BY_ID[id] : Q_BY_ID[id];
        if (!rec) return;
        node.addEventListener('mousemove', function (e) {
          showTip(e, '<strong>' + escHtml(rec.id) + '</strong>' + (rec.end ? (' · ' + escHtml(rec.end)) : '') + '<br>总营收: ' + fmtB(rec.rev) + ' · ' + escHtml(CFG.seg2Label) + ': ' + fmtB(rec.seg2) + '<br>毛利率: ' + fmtPct(rec.gm_pct) + ' · 营利率: ' + fmtPct(rec.opm_pct));
        });
        node.addEventListener('mouseleave', hideTip);
        node.addEventListener('click', function () { setMode(state.mode === rec.id ? 'overview' : rec.id); });
      });
    } else if (state.ch1View === 'cash') {
      var Hc = 304;
      var padc = { t: 28, r: 20, b: 36, l: 62 };
      var cwc = W - padc.l - padc.r, chc = Hc - padc.t - padc.b;
      var valsC = [0];
      items.forEach(function (it) {
        if (it.ocf != null && isFinite(it.ocf)) valsC.push(it.ocf);
        if (it.fcf != null && isFinite(it.fcf)) valsC.push(it.fcf);
        var cr = (it.buy || 0) + (it.div || 0);
        if (cr > 0) valsC.push(cr);
      });
      var rawMaxC = Math.max.apply(null, valsC);
      var rawMinC = Math.min.apply(null, valsC);
      var maxVc = niceMax(Math.max(10, rawMaxC * 1.15));
      var minVc = rawMinC < 0 ? -niceMax(Math.abs(rawMinC) * 1.18) : 0;
      var spanVc = Math.max(1, maxVc - minVc);
      var zeroYc = padc.t + ((maxVc - 0) / spanVc) * chc;
      var ticksC = minVc < 0 ? [minVc, 0, maxVc * 0.33, maxVc * 0.67, maxVc] : [0, maxVc * 0.25, maxVc * 0.5, maxVc * 0.75, maxVc];

      if (titleEl) titleEl.textContent = rangeLabel + '现金流与股东回报（OCF / FCF / 回购+派息）';
      if (noteEl) noteEl.textContent = '柱体对比经营现金流与自由现金流，虚线追踪回购与派息合计回报；点击柱体切换财期。';

      var svgc = '<div class="chart-svg-scroll"><svg viewBox="0 0 ' + W + ' ' + Hc + '"' + svgStyle + ' role="img" aria-label="' + escHtml(coName) + '现金流与股东回报图"><title>' + escHtml(rangeLabel) + '现金流与股东回报</title><desc>展示经营现金流、自由现金流与回购派息总回报趋势。</desc>';
      ticksC.forEach(function (v) {
        var y = padc.t + ((maxVc - v) / spanVc) * chc;
        svgc += '<line x1="' + padc.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - padc.r) + '" y2="' + y.toFixed(1) + '" stroke="' + pal.grid + '" stroke-dasharray="' + (Math.abs(v) < 0.01 ? '' : '3,3') + '" />';
        svgc += '<text x="' + (padc.l - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + pal.axis + '">' + fmtB1(v) + '</text>';
      });

      var stepC = cwc / items.length;
      var singleW = isAnnual ? Math.min(22, stepC * 0.26) : Math.min(12, Math.max(5, (stepC - 8) / 2));
      var retPts = [];
      items.forEach(function (it, i) {
        var cx = padc.l + i * stepC + stepC / 2;
        var isSel = isAnnual
          ? (state.mode === it.id || activeFy === it.fy || (activeQ && Q_BY_ID[activeQ].fy === it.fy))
          : (activeQ === it.id || activeFy === it.fy);
        var op = (!activeQ && !activeFy && state.mode === 'overview') ? 1 : (isSel ? 1 : 0.34);
        if (isSel) svgc += '<rect x="' + (cx - singleW - 5).toFixed(1) + '" y="' + padc.t + '" width="' + (singleW * 2 + 10).toFixed(1) + '" height="' + chc + '" fill="' + pal.accentSoft + '" rx="6" />';
        svgc += '<g class="cash-bar" data-id="' + escHtml(it.id) + '" data-kind="' + (isAnnual ? 'annual' : 'quarter') + '" style="cursor:pointer; opacity:' + op + ';">';
        if (it.ocf != null && isFinite(it.ocf)) {
          var yOcf = padc.t + ((maxVc - it.ocf) / spanVc) * chc;
          var topO = Math.min(zeroYc, yOcf), hO = Math.max(2, Math.abs(zeroYc - yOcf));
          svgc += '<rect x="' + (cx - singleW - 1.5).toFixed(1) + '" y="' + topO.toFixed(1) + '" width="' + singleW.toFixed(1) + '" height="' + hO.toFixed(1) + '" rx="3" fill="' + pal.blue + '" />';
        }
        if (it.fcf != null && isFinite(it.fcf)) {
          var yFcf = padc.t + ((maxVc - it.fcf) / spanVc) * chc;
          var topF = Math.min(zeroYc, yFcf), hF = Math.max(2, Math.abs(zeroYc - yFcf));
          var fClr = it.fcf < 0 ? pal.red : pal.teal;
          svgc += '<rect x="' + (cx + 1.5).toFixed(1) + '" y="' + topF.toFixed(1) + '" width="' + singleW.toFixed(1) + '" height="' + hF.toFixed(1) + '" rx="3" fill="' + fClr + '" />';
          if (isAnnual) {
            var topBarY = Math.min(topF, padc.t + ((maxVc - Math.max(it.ocf || 0, it.fcf || 0, 0)) / spanVc) * chc);
            svgc += '<text x="' + cx.toFixed(1) + '" y="' + (topBarY - 7).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-family="ui-monospace,SF Mono,Menlo,monospace" font-weight="600" fill="' + fClr + '">' + fmtB1(it.fcf) + '</text>';
          }
        }
        var capRet = (it.buy || 0) + (it.div || 0);
        if (capRet > 0) retPts.push([cx, padc.t + ((maxVc - capRet) / spanVc) * chc]);
        svgc += '<rect x="' + (cx - stepC / 2).toFixed(1) + '" y="' + padc.t + '" width="' + stepC.toFixed(1) + '" height="' + chc + '" fill="transparent" /></g>';
        svgc += '<text x="' + cx.toFixed(1) + '" y="' + (Hc - 12) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + (isAnnual || it.q === 1 ? pal.label : pal.axis) + '" font-weight="' + (isAnnual || it.q === 1 ? '600' : '400') + '">' + escHtml(fmtPeriodX(it, isAnnual)) + '</text>';
      });
      if (retPts.length >= 2) {
        svgc += '<path d="' + buildSmoothSpline(retPts) + '" fill="none" stroke="' + pal.orange + '" stroke-width="2.4" stroke-dasharray="5,3" pointer-events="none" />';
      }
      retPts.forEach(function (p) {
        svgc += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.6" fill="' + pal.cell + '" stroke="' + pal.orange + '" stroke-width="2" pointer-events="none" />';
      });
      svgc += '</svg></div>' +
        '<div class="chart-legend-row">' +
          '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.blue + ';"></span>经营现金流 (OCF)</span>' +
          '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.teal + ';"></span>自由现金流 (FCF)</span>' +
          '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.orange + ';"></span>回购 + 派息总回报</span>' +
        '</div>';
      el.innerHTML = svgc;
      el.querySelectorAll('.cash-bar').forEach(function (node) {
        var id = node.getAttribute('data-id'), kind = node.getAttribute('data-kind');
        var rec = kind === 'annual' ? A_BY_ID[id] : Q_BY_ID[id];
        if (!rec) return;
        var capRet = (rec.buy || 0) + (rec.div || 0);
        node.addEventListener('mousemove', function (e) {
          showTip(e, '<strong>' + escHtml(rec.id) + '</strong>' + (rec.end ? (' · ' + escHtml(rec.end)) : '') + '<br>OCF: ' + fmtB(rec.ocf) + ' · CapEx: ' + fmtB(rec.capex) + '<br>FCF: ' + fmtB(rec.fcf) + ' · 回购+派息: ' + fmtB(capRet));
        });
        node.addEventListener('mouseleave', hideTip);
        node.addEventListener('click', function () { setMode(state.mode === rec.id ? 'overview' : rec.id); });
      });
    } else {
      // Margin 3-curve spline area chart (null- & outlier-safe)
      var activeRec = getActiveRecord();
      if (titleEl) titleEl.textContent = rangeLabel + '毛利率、营业利润率与净利率走势 (%)' + (state.mode === 'overview' ? '' : ' · ' + state.mode);
      if (noteEl) noteEl.textContent = (state.mode === 'overview' ? LATEST_ANNUAL.id : state.mode) + '：毛利率 ' + fmtPct(activeRec.gm_pct) + ' · 营业利润率 ' + fmtPct(activeRec.opm_pct) + ' · 净利率 ' + fmtPct(activeRec.nim_pct) + ' · 悬停或点击节点切换财期';

      var clampVal = function (v) { return Math.max(-60, Math.min(100, v)); };
      var hasGm = items.some(function (it) { return it.gm_pct != null && isFinite(it.gm_pct); });
      var hasOp = items.some(function (it) { return it.opm_pct != null && isFinite(it.opm_pct); });
      var hasNi = items.some(function (it) { return it.nim_pct != null && isFinite(it.nim_pct); });
      var vals = [];
      items.forEach(function (it) {
        if (it.gm_pct != null && isFinite(it.gm_pct)) vals.push(clampVal(it.gm_pct));
        if (it.opm_pct != null && isFinite(it.opm_pct)) vals.push(clampVal(it.opm_pct));
        if (it.nim_pct != null && isFinite(it.nim_pct)) vals.push(clampVal(it.nim_pct));
      });
      if (!vals.length) vals = [0, 50];
      var minP = Math.floor((Math.min.apply(null, vals) - 5) / 5) * 5;
      var maxP = Math.ceil((Math.max.apply(null, vals) + 6) / 5) * 5;
      if (maxP - minP < 25) maxP = minP + 30;
      var spanP = maxP - minP;
      var stepP = spanP > 110 ? 20 : spanP > 65 ? 10 : 5;
      var Hm = 336;
      var padm = { t: 28, r: 28, b: 44, l: 50 };
      var cwm = W - padm.l - padm.r, chm = Hm - padm.t - padm.b, baseY = padm.t + chm;
      var milestone = CFG.marginMilestone != null ? Number(CFG.marginMilestone) : 50;

      var svgm = '<div class="chart-svg-scroll"><svg viewBox="0 0 ' + W + ' ' + Hm + '"' + svgStyle + ' role="img" aria-label="' + escHtml(coName) + '毛利率、营业利润率与净利率趋势图"><title>' + escHtml(rangeLabel) + '利润率趋势</title><desc>展示' + escHtml(coName) + '综合毛利率、营业利润率与归母净利率演进轨迹及 ' + milestone.toFixed(1) + '% 里程碑。</desc>';
      svgm += '<defs>' +
        '<linearGradient id="appleGmGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + pal.blue + '" stop-opacity="0.16" /><stop offset="100%" stop-color="' + pal.blue + '" stop-opacity="0.01" /></linearGradient>' +
        '<linearGradient id="appleOpGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + pal.teal + '" stop-opacity="0.12" /><stop offset="100%" stop-color="' + pal.teal + '" stop-opacity="0.01" /></linearGradient>' +
        '<linearGradient id="appleNiGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + pal.indigo + '" stop-opacity="0.12" /><stop offset="100%" stop-color="' + pal.indigo + '" stop-opacity="0.01" /></linearGradient>' +
      '</defs>';

      var firstGm = items[0] && items[0].gm_pct != null ? items[0].gm_pct : null;
      var lastGm = items[items.length - 1] && items[items.length - 1].gm_pct != null ? items[items.length - 1].gm_pct : null;
      var msLeftDist = firstGm != null ? Math.abs(firstGm - milestone) : 99;
      var msRightDist = lastGm != null ? Math.abs(lastGm - milestone) : 99;
      var msBoxX = msLeftDist >= msRightDist ? (padm.l + 10) : (W - padm.r - 118);

      var drewMilestone = false;
      for (var v = minP; v <= maxP; v += stepP) {
        var y = padm.t + chm - ((v - minP) / spanP) * chm;
        if (v === milestone && milestone > minP && milestone < maxP) {
          drewMilestone = true;
          svgm += '<line x1="' + padm.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - padm.r) + '" y2="' + y.toFixed(1) + '" stroke="' + pal.orange + '" stroke-width="1.3" stroke-dasharray="5,4" />';
          svgm += '<rect x="' + msBoxX + '" y="' + (y - 24).toFixed(1) + '" width="108" height="20" rx="6" fill="' + pal.cell + '" stroke="' + pal.orange + '" stroke-width="1" />';
          svgm += '<text x="' + (msBoxX + 54) + '" y="' + (y - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" font-weight="700" fill="' + pal.orange + '">' + milestone.toFixed(1) + '% 里程碑</text>';
        } else if (stepP >= 10 || v % 10 === 0 || v === minP || v === maxP || v === 0) {
          svgm += '<line x1="' + padm.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - padm.r) + '" y2="' + y.toFixed(1) + '" stroke="' + pal.grid + '" />';
        }
        if (stepP >= 10 || v % 10 === 0 || v === milestone || v === 0) {
          svgm += '<text x="' + (padm.l - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + (v === milestone ? pal.orange : pal.axis) + '">' + v + '%</text>';
        }
      }
      if (!drewMilestone && milestone > minP + 3 && milestone < maxP - 3) {
        var ym = padm.t + chm - ((milestone - minP) / spanP) * chm;
        svgm += '<line x1="' + padm.l + '" y1="' + ym.toFixed(1) + '" x2="' + (W - padm.r) + '" y2="' + ym.toFixed(1) + '" stroke="' + pal.orange + '" stroke-width="1.3" stroke-dasharray="5,4" />';
        svgm += '<rect x="' + msBoxX + '" y="' + (ym - 24).toFixed(1) + '" width="108" height="20" rx="6" fill="' + pal.cell + '" stroke="' + pal.orange + '" stroke-width="1" />';
        svgm += '<text x="' + (msBoxX + 54) + '" y="' + (ym - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" font-weight="700" fill="' + pal.orange + '">' + milestone.toFixed(1) + '% 里程碑</text>';
      }

      var gmPts = [], opPts = [], niPts = [], xs = [];
      var stepM = items.length > 1 ? cwm / (items.length - 1) : cwm;
      items.forEach(function (it, i) {
        var x = items.length > 1 ? (padm.l + i * stepM) : (padm.l + cwm / 2);
        xs.push(x);
        if (it.gm_pct != null && isFinite(it.gm_pct)) gmPts.push([x, padm.t + chm - ((clampVal(it.gm_pct) - minP) / spanP) * chm, it]);
        if (it.opm_pct != null && isFinite(it.opm_pct)) opPts.push([x, padm.t + chm - ((clampVal(it.opm_pct) - minP) / spanP) * chm, it]);
        if (it.nim_pct != null && isFinite(it.nim_pct)) niPts.push([x, padm.t + chm - ((clampVal(it.nim_pct) - minP) / spanP) * chm, it]);
      });

      if (gmPts.length >= 2) {
        var dGm = buildSmoothSpline(gmPts);
        svgm += '<path d="' + dGm + ' L' + gmPts[gmPts.length - 1][0].toFixed(1) + ',' + baseY + ' L' + gmPts[0][0].toFixed(1) + ',' + baseY + ' Z" fill="url(#appleGmGrad)" />';
      }
      if (opPts.length >= 2) {
        var dOp = buildSmoothSpline(opPts);
        svgm += '<path d="' + dOp + ' L' + opPts[opPts.length - 1][0].toFixed(1) + ',' + baseY + ' L' + opPts[0][0].toFixed(1) + ',' + baseY + ' Z" fill="url(#appleOpGrad)" />';
      }
      if (niPts.length >= 2) {
        var dNi = buildSmoothSpline(niPts);
        svgm += '<path d="' + dNi + ' L' + niPts[niPts.length - 1][0].toFixed(1) + ',' + baseY + ' L' + niPts[0][0].toFixed(1) + ',' + baseY + ' Z" fill="url(#appleNiGrad)" />';
      }
      if (gmPts.length >= 2) svgm += '<path d="' + dGm + '" fill="none" stroke="' + pal.blue + '" stroke-width="2.6" />';
      if (opPts.length >= 2) svgm += '<path d="' + dOp + '" fill="none" stroke="' + pal.teal + '" stroke-width="2.3" />';
      if (niPts.length >= 2) svgm += '<path d="' + dNi + '" fill="none" stroke="' + pal.indigo + '" stroke-width="2.2" />';

      items.forEach(function (it, i) {
        var x = xs[i];
        var okG = it.gm_pct != null && isFinite(it.gm_pct);
        var okO = it.opm_pct != null && isFinite(it.opm_pct);
        var okN = it.nim_pct != null && isFinite(it.nim_pct);
        var yG = okG ? (padm.t + chm - ((clampVal(it.gm_pct) - minP) / spanP) * chm) : null;
        var yO = okO ? (padm.t + chm - ((clampVal(it.opm_pct) - minP) / spanP) * chm) : null;
        var yN = okN ? (padm.t + chm - ((clampVal(it.nim_pct) - minP) / spanP) * chm) : null;
        var isSel = isAnnual
          ? (state.mode === it.id || activeFy === it.fy || (activeQ && Q_BY_ID[activeQ].fy === it.fy))
          : (activeQ === it.id || activeFy === it.fy);
        var hitW = Math.max(18, stepM);
        svgm += '<g class="m-pt" data-id="' + escHtml(it.id) + '" data-kind="' + (isAnnual ? 'annual' : 'quarter') + '" style="cursor:pointer;">';
        if (isSel) {
          svgm += '<line x1="' + x.toFixed(1) + '" y1="' + padm.t + '" x2="' + x.toFixed(1) + '" y2="' + baseY + '" stroke="' + pal.blue + '" stroke-width="1.2" stroke-dasharray="3,3" />';
        }
        if (okG) svgm += '<circle cx="' + x.toFixed(1) + '" cy="' + yG.toFixed(1) + '" r="' + (isSel ? 5.2 : 3.8) + '" fill="' + pal.cell + '" stroke="' + pal.blue + '" stroke-width="2.2" />';
        if (okO) svgm += '<circle cx="' + x.toFixed(1) + '" cy="' + yO.toFixed(1) + '" r="' + (isSel ? 4.8 : 3.4) + '" fill="' + pal.cell + '" stroke="' + pal.teal + '" stroke-width="2" />';
        if (okN) svgm += '<circle cx="' + x.toFixed(1) + '" cy="' + yN.toFixed(1) + '" r="' + (isSel ? 4.6 : 3.2) + '" fill="' + pal.cell + '" stroke="' + pal.indigo + '" stroke-width="2" />';
        var lblY = okG ? yG : (okO ? yO : yN);
        var lblVal = okG ? it.gm_pct : (okO ? it.opm_pct : it.nim_pct);
        var lblClr = okG ? (it.gm_pct >= milestone ? pal.orange : pal.blue) : (okO ? pal.teal : pal.indigo);
        if (lblY != null && (isAnnual || isSel || (okG && it.gm_pct >= milestone))) {
          svgm += '<text x="' + x.toFixed(1) + '" y="' + (lblY - 10).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-family="ui-monospace,SF Mono,Menlo,monospace" font-weight="600" fill="' + lblClr + '">' + lblVal.toFixed(1) + '%</text>';
        }
        svgm += '<rect x="' + (x - hitW / 2).toFixed(1) + '" y="' + padm.t + '" width="' + hitW.toFixed(1) + '" height="' + chm + '" fill="transparent" />';
        svgm += '</g>';
        svgm += '<text x="' + x.toFixed(1) + '" y="' + (Hm - 14) + '" text-anchor="middle" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + (isAnnual || it.q === 1 ? pal.label : pal.axis) + '" font-weight="' + (isAnnual || it.q === 1 ? '600' : '400') + '">' + escHtml(fmtPeriodX(it, isAnnual)) + '</text>';
      });

      svgm += '</svg></div>' +
        '<div class="chart-legend-row">' +
          (hasGm ? '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.blue + ';"></span>综合毛利率 (GM%)</span>' : '') +
          (hasOp ? '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.teal + ';"></span>营业利润率 (OpM%)</span>' : '') +
          (hasNi ? '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + pal.indigo + ';"></span>归母净利率 (NIM%)</span>' : '') +
        '</div>';
      el.innerHTML = svgm;
      el.querySelectorAll('.m-pt').forEach(function (node) {
        var id = node.getAttribute('data-id'), kind = node.getAttribute('data-kind');
        var rec = kind === 'annual' ? A_BY_ID[id] : Q_BY_ID[id];
        if (!rec) return;
        node.addEventListener('mousemove', function (e) { showMarginPopover(e, rec, isAnnual, pal); });
        node.addEventListener('mouseleave', hideSankeyCard);
        node.addEventListener('click', function () { setMode(state.mode === rec.id ? 'overview' : rec.id); });
      });
    }
  }

  /* ========================== CH01: 4 BREAKDOWNS ========================== */
  function renderBreakdowns() {
    var pal = readPalette();
    var rec = getActiveRecord(), prev = getPrevRecord(rec);
    var label = state.mode === 'overview' ? LATEST_ANNUAL.id : rec.id;

    var bdPnl = document.getElementById('bdPnl');
    if (bdPnl) {
      var yoyRev = rec.yoy_rev != null ? rec.yoy_rev : calcYoY(rec.rev, prev && prev.rev);
      var pnlRows = [
        ['总营收', escHtml(fmtB(rec.rev)) + yoyBadgeHtml(yoyRev)],
        ['营业成本', escHtml(fmtB(rec.cos))],
        ['综合毛利', escHtml(fmtB(rec.gm) + ' (' + fmtPct(rec.gm_pct, 1) + ')') + yoyBadgeHtml(calcYoY(rec.gm, prev && prev.gm))],
        ['研发费用', escHtml(fmtB(rec.rd) + (rec.rev ? ' (' + ((rec.rd / rec.rev) * 100).toFixed(1) + '%)' : ''))],
        ['销管费用', escHtml(fmtB(rec.sga) + (rec.rev ? ' (' + ((rec.sga / rec.rev) * 100).toFixed(1) + '%)' : ''))],
        ['营业利润', escHtml(fmtB(rec.op_inc) + ' (' + fmtPct(rec.opm_pct, 1) + ')') + yoyBadgeHtml(calcYoY(rec.op_inc, prev && prev.op_inc))],
        ['归母净利', escHtml(fmtB(rec.ni) + ' (' + fmtPct(rec.nim_pct, 1) + ')') + yoyBadgeHtml(calcYoY(rec.ni, prev && prev.ni))]
      ];
      bdPnl.innerHTML = '<h3 class="bd-title">利润表结构 <span>' + escHtml(label) + '</span></h3>' +
        pnlRows.map(function (r) {
          return '<div class="kv-row"><span class="kv-k">' + escHtml(r[0]) + '</span><span class="kv-v">' + r[1] + '</span></div>';
        }).join('');
    }

    function buildMixHtml(title, keys, baseKey) {
      var items = (keys || []).map(function (sk, idx) {
        return { name: sk.label, val: rec[sk.key], color: seriesPaletteColor(idx, pal) };
      }).filter(function (s) { return typeof s.val === 'number' && s.val > 0; });
      if (!items.length) {
        return '<h3 class="bd-title">' + escHtml(title) + ' <span>' + escHtml(label) + '</span></h3>' +
          '<div class="kv-row"><span class="kv-k">本期暂无细分披露</span><span class="kv-v">—</span></div>';
      }
      var customBase = (baseKey && typeof rec[baseKey] === 'number' && rec[baseKey] > 0) ? rec[baseKey] : null;
      var denom = customBase || rec.rev || items.reduce(function (a, b) { return a + b.val; }, 0) || 1;
      return '<h3 class="bd-title">' + escHtml(title) + ' <span>' + escHtml(label) + '</span></h3>' +
        items.map(function (s) {
          var pct = (s.val / denom) * 100;
          return '<div class="mix-item">' +
            '<div class="kv-row" style="border:0; padding:2px 0;"><span class="kv-k">' + escHtml(s.name) + '</span><span class="kv-v">' + fmtB(s.val) + ' <span style="color:var(--label-2); font-weight:500;">(' + pct.toFixed(1) + '%)</span></span></div>' +
            '<div class="mix-bar"><div class="mix-fill" style="width:' + Math.min(100, pct).toFixed(1) + '%; background:' + s.color + ';"></div></div>' +
          '</div>';
        }).join('');
    }

    var bdProd = document.getElementById('bdProducts');
    if (bdProd) bdProd.innerHTML = buildMixHtml(CFG.bd2Title || '核心业务板块分布', CFG.segmentKeys);

    var bdReg = document.getElementById('bdRegions');
    if (bdReg) bdReg.innerHTML = buildMixHtml(CFG.bd3Title || '地理区域营收分布', CFG.regionKeys, CFG.bd3Base);

    var bdCash = document.getElementById('bdCash');
    if (bdCash) {
      var totalReturn = (rec.buy || 0) + (rec.div || 0);
      var cashRows = [
        ['经营现金流 OCF', escHtml(fmtB(rec.ocf)) + yoyBadgeHtml(calcYoY(rec.ocf, prev && prev.ocf))],
        ['资本开支 CapEx', escHtml(fmtB(rec.capex))],
        ['自由现金流 FCF', escHtml(fmtB(rec.fcf)) + yoyBadgeHtml(calcYoY(rec.fcf, prev && prev.fcf))],
        ['FCF / 净利转化', escHtml((rec.fcf != null && rec.ni > 0) ? ((rec.fcf / rec.ni) * 100).toFixed(1) + '%' : '—')],
        ['股票回购', escHtml(fmtB(rec.buy))],
        ['现金派息', escHtml(fmtB(rec.div))],
        ['股东总回报', escHtml(fmtB(totalReturn))]
      ];
      bdCash.innerHTML = '<h3 class="bd-title">现金流与资本配置 <span>' + escHtml(label) + '</span></h3>' +
        cashRows.map(function (r) {
          return '<div class="kv-row"><span class="kv-k">' + escHtml(r[0]) + '</span><span class="kv-v">' + r[1] + '</span></div>';
        }).join('');
    }
  }

  /* ========================== CH01: 5-STAGE SANKEY ========================== */
  function renderSankey() {
    var container = document.getElementById('sankeyContainer');
    if (!container) return;
    var pal = readPalette();
    var d = getActiveRecord(), prev = getPrevRecord(d);
    var label = state.mode === 'overview' ? LATEST_ANNUAL.id : d.id;

    var titleEl = document.getElementById('sankeyTitle');
    var badgesEl = document.getElementById('sankeyBadges');
    var hintEl = document.getElementById('sankeyHint');
    if (titleEl) titleEl.textContent = '收入细分与利润流向（' + label + '）';
    if (badgesEl) badgesEl.textContent = '总营收 ' + fmtB(d.rev) + ' · 毛利率 ' + fmtPct(d.gm_pct) + ' · 净利率 ' + fmtPct(d.nim_pct);

    var streams = (CFG.segmentKeys || []).map(function (sk, idx) {
      return { id: 's_' + sk.key, label: sk.label, val: d[sk.key] || 0, prevVal: prev ? prev[sk.key] : null, color: seriesPaletteColor(idx, pal) };
    }).filter(function (s) { return s.val > 0; });

    var sumStreams = streams.reduce(function (a, b) { return a + b.val; }, 0) || d.rev || 1;
    var rev = Math.max(1, d.rev || sumStreams);
    var gm = Math.max(0, d.gm || 0), cos = Math.max(0, d.cos || Math.max(0, rev - gm));
    var opInc = Math.max(0, d.op_inc || 0), rd = Math.max(0, d.rd || 0), sga = Math.max(0, d.sga || 0);
    var opex = Math.max(rd + sga, Math.max(0, gm - opInc));
    var ni = Math.max(0, d.ni || 0), taxOther = Math.max(0, opInc - ni);

    var W = 1120, H = 400, scale = 240 / rev;
    var x1 = 210, w1 = 16, x2 = 380, w2 = 18, x3 = 560, w3 = 18, x4 = 745, w4 = 18, x5 = 930, w5 = 16;
    var paths = '', nodes = '', flowMeta = [], nodeMeta = {};

    function addRibbon(srcId, dstId, sx, sy, sh, tx, ty, th, color, op, meta) {
      var idx = flowMeta.length;
      flowMeta.push(meta);
      var mx = (sx + tx) / 2;
      var p = 'M' + sx.toFixed(1) + ',' + sy.toFixed(1) +
        ' C' + mx.toFixed(1) + ',' + sy.toFixed(1) + ' ' + mx.toFixed(1) + ',' + ty.toFixed(1) + ' ' + tx.toFixed(1) + ',' + ty.toFixed(1) +
        ' L' + tx.toFixed(1) + ',' + (ty + th).toFixed(1) +
        ' C' + mx.toFixed(1) + ',' + (ty + th).toFixed(1) + ' ' + mx.toFixed(1) + ',' + (sy + sh).toFixed(1) + ' ' + sx.toFixed(1) + ',' + (sy + sh).toFixed(1) + ' Z';
      return '<path class="sankey-flow" data-flow="' + idx + '" data-src="' + srcId + '" data-dst="' + dstId + '" d="' + p + '" fill="' + color + '" fill-opacity="' + op + '" />';
    }

    var revH = Math.max(120, rev * scale), revY = (H - revH) / 2;
    var yoyRev = calcYoY(d.rev, prev && prev.rev);
    nodeMeta.rev = { title: '总营收', badge: '100%', val: fmtB(rev), sub: yoyRev != null ? fmtYoYArrow(yoyRev) : label, color: pal.blue, desc: '全业务合并营业收入总额。' };
    nodes += '<g class="sankey-node" data-node="rev"><rect x="' + x2 + '" y="' + revY.toFixed(1) + '" width="' + w2 + '" height="' + revH.toFixed(1) + '" rx="4" fill="' + pal.blue + '" />' +
      '<text x="' + (x2 + w2 / 2) + '" y="' + (revY - 12).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.label + '">总营收 ' + fmtB(rev) + '</text></g>';

    var gap1 = 14;
    var totH1 = streams.reduce(function (a, s) { return a + Math.max(18, (s.val / sumStreams) * revH); }, 0) + gap1 * (streams.length - 1);
    var curY1 = Math.max(24, (H - totH1) / 2), curRevOff = revY;
    streams.forEach(function (s) {
      var h = Math.max(18, (s.val / sumStreams) * revH), dstH = Math.max(4, (s.val / sumStreams) * revH);
      var share = ((s.val / sumStreams) * 100).toFixed(1) + '%';
      var yoyS = calcYoY(s.val, s.prevVal);
      nodeMeta[s.id] = { title: s.label, badge: share, val: fmtB(s.val), sub: '占总营收 ' + share + (yoyS != null ? ' · ' + fmtYoYArrow(yoyS) : ''), color: s.color, desc: s.label + ' 业务贡献收入。' };
      paths += addRibbon(s.id, 'rev', x1 + w1, curY1, h, x2, curRevOff, dstH, s.color, 0.24, { title: s.label + ' → 总营收', badge: share, val: fmtB(s.val), sub: '占比 ' + share, color: s.color, desc: s.label + ' 汇入总营收池。' });
      nodes += '<g class="sankey-node" data-node="' + s.id + '"><rect x="' + x1 + '" y="' + curY1.toFixed(1) + '" width="' + w1 + '" height="' + h.toFixed(1) + '" rx="4" fill="' + s.color + '" />' +
        '<text x="' + (x1 - 10) + '" y="' + (curY1 + h / 2 - 2).toFixed(1) + '" text-anchor="end" font-size="12" font-weight="600" fill="' + pal.label + '">' + escHtml(s.label) + '</text>' +
        '<text x="' + (x1 - 10) + '" y="' + (curY1 + h / 2 + 13).toFixed(1) + '" text-anchor="end" font-size="10.5" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + pal.axis + '">' + fmtB(s.val) + ' · ' + share + '</text></g>';
      curY1 += h + gap1;
      curRevOff += dstH;
    });

    var gmRatio = Math.max(0.08, Math.min(0.92, gm / rev));
    var gmPctDisp = d.gm_pct != null ? d.gm_pct : (rev ? (gm / rev) * 100 : null);
    var cosPctDisp = gmPctDisp != null ? Math.max(0, 100 - gmPctDisp) : (rev ? (cos / rev) * 100 : null);
    var gmH = Math.max(36, revH * gmRatio), cosH = Math.max(24, revH - gmH), gap3 = 34;
    var gmY = Math.max(34, (H - (gmH + cosH + gap3)) / 2), cosY = gmY + gmH + gap3;
    paths += addRibbon('rev', 'gm', x2 + w2, revY, revH * gmRatio, x3, gmY, gmH, pal.teal, 0.26, { title: '总营收 → 综合毛利', badge: fmtPct(gmPctDisp, 1), val: fmtB(gm), sub: '毛利率 ' + fmtPct(gmPctDisp), color: pal.teal, desc: '扣除营业成本后的综合毛利。' });
    paths += addRibbon('rev', 'cos', x2 + w2, revY + revH * gmRatio, revH * (1 - gmRatio), x3, cosY, cosH, pal.red, 0.20, { title: '总营收 → 营业成本', badge: fmtPct(cosPctDisp, 1), val: fmtB(cos), sub: '占营收 ' + fmtPct(cosPctDisp), color: pal.red, desc: '直接生产与交付成本。' });
    nodeMeta.gm = { title: '综合毛利', badge: fmtPct(gmPctDisp, 1), val: fmtB(gm), sub: '毛利率 ' + fmtPct(gmPctDisp), color: pal.teal, desc: '营收扣除营业成本后的核心盈利池。' };
    nodeMeta.cos = { title: '营业成本', badge: fmtPct(cosPctDisp, 1), val: fmtB(cos), sub: '占营收 ' + fmtPct(cosPctDisp), color: pal.red, desc: '直接生产、采购与服务交付成本。' };
    nodes += '<g class="sankey-node" data-node="gm"><rect x="' + x3 + '" y="' + gmY.toFixed(1) + '" width="' + w3 + '" height="' + gmH.toFixed(1) + '" rx="4" fill="' + pal.teal + '" />' +
      '<text x="' + (x3 + w3 / 2) + '" y="' + (gmY - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.teal + '">毛利 ' + fmtB(gm) + ' (' + fmtPct(d.gm_pct, 1) + ')</text></g>';
    nodes += '<g class="sankey-node" data-node="cos"><rect x="' + x3 + '" y="' + cosY.toFixed(1) + '" width="' + w3 + '" height="' + cosH.toFixed(1) + '" rx="4" fill="' + pal.red + '" />' +
      '<text x="' + (x3 + w3 / 2) + '" y="' + (cosY + cosH + 17).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + pal.red + '">营业成本 ' + fmtB(cos) + '</text></g>';

    var opDisp = d.op_inc != null ? d.op_inc : opInc;
    var niDisp = d.ni != null ? d.ni : ni;
    var opRatio = Math.max(0.12, Math.min(0.88, opInc / Math.max(1, opInc + opex)));
    var opH = Math.max(28, gmH * opRatio), opexH = Math.max(24, gmH - opH), opY = Math.max(36, gmY - 8), opexY = opY + opH + 34;
    paths += addRibbon('gm', 'op_inc', x3 + w3, gmY, gmH * opRatio, x4, opY, opH, pal.teal, 0.28, { title: '毛利 → 营业利润', badge: fmtPct(d.opm_pct, 1), val: fmtB(opDisp), sub: '营利率 ' + fmtPct(d.opm_pct), color: opDisp < 0 ? pal.red : pal.teal, desc: '主营核心盈利能力。' });
    paths += addRibbon('gm', 'opex', x3 + w3, gmY + gmH * opRatio, gmH * (1 - opRatio), x4, opexY, opexH, pal.orange, 0.22, { title: '毛利 → 营业费用', badge: fmtPct((opex / rev) * 100, 1), val: fmtB(opex), sub: 'R&D ' + fmtB(rd) + ' + SG&A ' + fmtB(sga), color: pal.orange, desc: '研发与销管期间费用合计。' });
    nodeMeta.op_inc = { title: '营业利润', badge: fmtPct(d.opm_pct, 1), val: fmtB(opDisp), sub: '营利率 ' + fmtPct(d.opm_pct), color: opDisp < 0 ? pal.red : pal.teal, desc: '扣除研发与销管费用后的主营利润。' };
    nodeMeta.opex = { title: '营业费用', badge: fmtPct((opex / rev) * 100, 1), val: fmtB(opex), sub: 'R&D ' + fmtB(rd) + ' + SG&A ' + fmtB(sga), color: pal.orange, desc: '研发与销售行政开支。' };
    nodes += '<g class="sankey-node" data-node="op_inc"><rect x="' + x4 + '" y="' + opY.toFixed(1) + '" width="' + w4 + '" height="' + opH.toFixed(1) + '" rx="4" fill="' + (opDisp < 0 ? pal.red : pal.teal) + '" />' +
      '<text x="' + (x4 + w4 / 2) + '" y="' + (opY - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + (opDisp < 0 ? pal.red : pal.teal) + '">营利 ' + fmtB(opDisp) + '</text></g>';
    nodes += '<g class="sankey-node" data-node="opex"><rect x="' + x4 + '" y="' + opexY.toFixed(1) + '" width="' + w4 + '" height="' + opexH.toFixed(1) + '" rx="4" fill="' + pal.orange + '" />' +
      '<text x="' + (x4 + w4 / 2) + '" y="' + (opexY + opexH + 17).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + pal.orange + '">营业费用 ' + fmtB(opex) + '</text></g>';

    var niRatio = Math.max(0.18, Math.min(0.85, ni / Math.max(1, ni + taxOther)));
    var niH = Math.max(24, opH * niRatio), taxH = Math.max(16, opH - niH), niY = Math.max(30, opY - 6), taxY = niY + niH + 16;
    paths += addRibbon('op_inc', 'ni', x4 + w4, opY, opH * niRatio, x5, niY, niH, pal.blue, 0.30, { title: '营业利润 → 归母净利润', badge: fmtPct(d.nim_pct, 1), val: fmtB(niDisp), sub: '净利率 ' + fmtPct(d.nim_pct), color: niDisp < 0 ? pal.red : pal.blue, desc: '最终沉淀归属于股东的净利润。' });
    paths += addRibbon('op_inc', 'tax', x4 + w4, opY + opH * niRatio, opH * (1 - niRatio), x5, taxY, taxH, pal.red, 0.20, { title: '营业利润 → 税项及其他', badge: fmtPct((taxOther / rev) * 100, 1), val: fmtB(taxOther), sub: '占营收 ' + fmtPct((taxOther / rev) * 100), color: pal.red, desc: '所得税拨备及其他净项。' });
    nodeMeta.ni = { title: '归母净利润', badge: fmtPct(d.nim_pct, 1), val: fmtB(niDisp), sub: '净利率 ' + fmtPct(d.nim_pct) + ' · FCF ' + fmtB(d.fcf), color: niDisp < 0 ? pal.red : pal.blue, desc: '最终净利润与现金转化。' };
    nodeMeta.tax = { title: '税项及其他净额', badge: fmtPct((taxOther / rev) * 100, 1), val: fmtB(taxOther), sub: '占营收 ' + fmtPct((taxOther / rev) * 100), color: pal.red, desc: '所得税及非经营净项。' };
    nodes += '<g class="sankey-node" data-node="ni"><rect x="' + x5 + '" y="' + niY.toFixed(1) + '" width="' + w5 + '" height="' + niH.toFixed(1) + '" rx="4" fill="' + (niDisp < 0 ? pal.red : pal.blue) + '" />' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (niY + niH / 2 - 2).toFixed(1) + '" font-size="12" font-weight="700" fill="' + pal.label + '">净利润 ' + fmtB(niDisp) + '</text>' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (niY + niH / 2 + 13).toFixed(1) + '" font-size="10.5" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + (niDisp < 0 ? pal.red : pal.blue) + '">净利率 ' + fmtPct(d.nim_pct, 1) + '</text></g>';
    nodes += '<g class="sankey-node" data-node="tax"><rect x="' + x5 + '" y="' + taxY.toFixed(1) + '" width="' + w5 + '" height="' + taxH.toFixed(1) + '" rx="4" fill="' + pal.red + '" />' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (taxY + taxH / 2 + 4).toFixed(1) + '" font-size="11.5" font-weight="600" fill="' + pal.label + '">税项及其他 ' + fmtB(taxOther) + '</text></g>';

    var leaves = [
      { id: 'rd', label: '研发费用', title: '研发费用 (R&D)', val: rd, color: pal.indigo, desc: '核心技术、产品与平台研发开支。' },
      { id: 'sga', label: '销管费用', title: '销管费用 (SG&A)', val: sga, color: pal.orange, desc: '销售渠道、市场与行政管理费用。' }
    ].filter(function (x) { return x.val > 0; });
    var leafSum = leaves.reduce(function (a, b) { return a + b.val; }, 0) || 1;
    var curLeafY = Math.max(taxY + taxH + 22, opexY - 4), curOpexOff = opexY;
    leaves.forEach(function (lf) {
      var ratio = lf.val / leafSum, lh = Math.max(20, opexH * ratio), srcH = Math.max(4, opexH * ratio), pctR = (lf.val / rev) * 100;
      paths += addRibbon('opex', lf.id, x4 + w4, curOpexOff, srcH, x5, curLeafY, lh, lf.color, 0.24, { title: '营业费用 → ' + lf.title, badge: fmtPct(pctR, 1), val: fmtB(lf.val), sub: '占营收 ' + fmtPct(pctR), color: lf.color, desc: lf.desc });
      nodeMeta[lf.id] = { title: lf.title, badge: fmtPct(pctR, 1), val: fmtB(lf.val), sub: '占营收 ' + fmtPct(pctR), color: lf.color, desc: lf.desc };
      nodes += '<g class="sankey-node" data-node="' + lf.id + '"><rect x="' + x5 + '" y="' + curLeafY.toFixed(1) + '" width="' + w5 + '" height="' + lh.toFixed(1) + '" rx="4" fill="' + lf.color + '" />' +
        '<text x="' + (x5 + w5 + 10) + '" y="' + (curLeafY + lh / 2 - 1).toFixed(1) + '" font-size="11.5" font-weight="600" fill="' + pal.label + '">' + escHtml(lf.label) + ' ' + fmtB(lf.val) + '</text>' +
        '<text x="' + (x5 + w5 + 10) + '" y="' + (curLeafY + lh / 2 + 13).toFixed(1) + '" font-size="10.5" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + pal.axis + '">占营收 ' + fmtPct(pctR, 1) + '</text></g>';
      curLeafY += lh + 16;
      curOpexOff += srcH;
    });

    var coNameS = CFG.companyZh || CFG.ticker || '公司';
    container.innerHTML = '<svg class="sankey-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escHtml(coNameS) + '五阶段收入与利润流向桑基图"><title>' + escHtml(label) + ' 收入与利润流向</title><desc>从核心业务板块汇入总营收，经营业成本与研发销管费用流向最终归母净利润。</desc>' + paths + nodes + '</svg>';
    if (hintEl) {
      hintEl.innerHTML = '当前焦点：<strong>' + escHtml(label) + ' 总营收 ' + fmtB(rev) + '</strong>，综合毛利 <strong>' + fmtB(gm) + '（' + fmtPct(gmPctDisp, 1) + '）</strong>，最终沉淀归母净利润 <strong>' + fmtB(niDisp) + '（' + fmtPct(d.nim_pct, 1) + '）</strong>。';
    }

    var svgEl = container.querySelector('.sankey-svg');
    var flowEls = Array.prototype.slice.call(svgEl.querySelectorAll('.sankey-flow'));
    var nodeEls = Array.prototype.slice.call(svgEl.querySelectorAll('.sankey-node'));
    function clearHl() {
      svgEl.classList.remove('has-hover');
      flowEls.forEach(function (f) { f.classList.remove('is-hl'); });
      nodeEls.forEach(function (n) { n.classList.remove('is-hl'); });
      hideSankeyCard();
    }
    flowEls.forEach(function (fEl) {
      var idx = +fEl.getAttribute('data-flow'), srcId = fEl.getAttribute('data-src'), dstId = fEl.getAttribute('data-dst');
      fEl.addEventListener('mouseenter', function (e) {
        svgEl.classList.add('has-hover');
        flowEls.forEach(function (f) { f.classList.toggle('is-hl', f === fEl); });
        nodeEls.forEach(function (n) { var nid = n.getAttribute('data-node'); n.classList.toggle('is-hl', nid === srcId || nid === dstId); });
        showSankeyCard(e, flowMeta[idx]);
      });
      fEl.addEventListener('mousemove', function (e) { showSankeyCard(e, flowMeta[idx]); });
      fEl.addEventListener('mouseleave', clearHl);
    });
    nodeEls.forEach(function (nEl) {
      var nid = nEl.getAttribute('data-node');
      nEl.addEventListener('mouseenter', function (e) {
        svgEl.classList.add('has-hover');
        var linked = {}; linked[nid] = true;
        flowEls.forEach(function (f) {
          var s = f.getAttribute('data-src'), t = f.getAttribute('data-dst'), hit = (s === nid || t === nid);
          f.classList.toggle('is-hl', hit);
          if (hit) { linked[s] = true; linked[t] = true; }
        });
        nodeEls.forEach(function (n) { n.classList.toggle('is-hl', !!linked[n.getAttribute('data-node')]); });
        showSankeyCard(e, nodeMeta[nid]);
      });
      nEl.addEventListener('mousemove', function (e) { showSankeyCard(e, nodeMeta[nid]); });
      nEl.addEventListener('mouseleave', clearHl);
      nEl.addEventListener('click', function () {
        var m = nodeMeta[nid];
        if (m && hintEl) hintEl.innerHTML = '已锁定节点：<strong>' + escHtml(m.title) + ' ' + escHtml(m.val) + '</strong> · ' + escHtml(m.sub) + ' — ' + escHtml(m.desc);
      });
    });
    svgEl.addEventListener('mouseleave', clearHl);
  }

  /* ========================== CH02: RATING, RADAR, PILLARS ========================== */
  function renderSubscores() {
    var tbl = document.getElementById('subscoreTable');
    if (!tbl) return;
    var rows = (CFG.subscores || []).filter(function (s) {
      if (state.sf === 'A') return s.g.indexOf('A') === 0;
      if (state.sf === 'BC') return s.g.indexOf('A') !== 0;
      return true;
    });
    tbl.innerHTML = '<thead><tr><th>维度</th><th>评估指标</th><th class="td-num">实测表现</th><th style="text-align:center;">评级</th></tr></thead><tbody>' +
      rows.map(function (s) {
        var cls = s.g.indexOf('A') === 0 ? 'sig-pos' : (s.g.indexOf('C') === 0 ? 'sig-neg' : 'sig-warn');
        return '<tr><td style="color:var(--label-2); font-weight:500;">' + escHtml(s.dim) + '</td>' +
          '<td style="font-weight:600;">' + escHtml(s.name) + '</td>' +
          '<td class="td-num">' + escHtml(s.val) + '</td>' +
          '<td style="text-align:center;"><span class="' + cls + '">' + escHtml(s.g) + '</span></td></tr>';
      }).join('') + '</tbody>';
  }

  function renderRadar() {
    var el = document.getElementById('radarChart');
    if (!el || !CFG.radar) return;
    var pal = readPalette();
    var axes = CFG.radar.axes, series = CFG.radar.series;
    var sColors = [pal.gray, pal.teal, pal.blue];
    var W = 440, H = 280, cx = W / 2, cy = 142, R = 82, n = axes.length;
    function pt(i, frac) {
      var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return [cx + Math.cos(ang) * R * frac, cy + Math.sin(ang) * R * frac];
    }
    var coNameR = CFG.companyZh || CFG.ticker || '公司';
    var seriesNames = series.map(function (s) { return s.name; }).join('、');
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escHtml(coNameR) + '五维商业质量演进雷达图"><title>五维商业质量演进雷达</title><desc>对比 ' + escHtml(seriesNames) + ' 五大财务质量维度。</desc>';
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var pts = axes.map(function (_, i) { return pt(i, f).map(function (v) { return v.toFixed(1); }).join(','); }).join(' ');
      svg += '<polygon points="' + pts + '" fill="none" stroke="' + pal.grid + '" stroke-width="1" />';
    });
    axes.forEach(function (lbl, i) {
      var p = pt(i, 1), ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      var cosA = Math.cos(ang), sinA = Math.sin(ang), lp = pt(i, 1.24);
      var anchor = Math.abs(cosA) < 0.15 ? 'middle' : (cosA > 0 ? 'start' : 'end');
      var dy = sinA < -0.5 ? -4 : (sinA > 0.5 ? 12 : 4);
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="' + pal.grid + '" />';
      svg += '<text x="' + lp[0].toFixed(1) + '" y="' + (lp[1] + dy).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11.5" font-weight="600" fill="' + pal.label + '">' + escHtml(lbl) + '</text>';
    });
    series.forEach(function (s, idx) {
      var col = sColors[idx % sColors.length];
      var pts = s.vals.map(function (v, i) { return pt(i, v / 100).map(function (c) { return c.toFixed(1); }).join(','); }).join(' ');
      svg += '<polygon points="' + pts + '" fill="' + col + '" fill-opacity="' + (s.fillOp || 0.16) + '" stroke="' + col + '" stroke-width="' + (s.sw || 2) + '" />';
    });
    svg += '</svg>' +
      '<div class="chart-legend-row" style="justify-content:center;">' +
        series.map(function (s, idx) {
          return '<span class="chart-legend-item"><span class="chart-legend-dot" style="background:' + sColors[idx % sColors.length] + ';"></span>' + escHtml(s.name) + '</span>';
        }).join('') +
      '</div>';
    el.innerHTML = svg;
  }

  function renderPillars() {
    var tabs = document.getElementById('pillarTabs');
    var proof = document.getElementById('pillarProof');
    var list = CFG.pillars || [];
    if (!tabs || !proof || !list.length) return;
    tabs.innerHTML = list.map(function (p, i) {
      var on = i === state.pillar;
      return '<button class="pillar-btn' + (on ? ' active' : '') + '" data-p="' + i + '" aria-pressed="' + on + '" type="button">' +
        '<div class="pillar-btn-k">' + escHtml(p.k) + '</div>' +
        '<div class="pillar-btn-t">' + escHtml(p.t) + '</div>' +
        '<div class="pillar-btn-m">' + escHtml(p.m) + '</div>' +
      '</button>';
    }).join('');
    proof.innerHTML = list[state.pillar].body;
  }

  /* ========================== CH03: SORTABLE macOS FINANCIAL LEDGER ========================== */
  function sortList(list, key, dir) {
    if (!key) return list;
    return list.slice().sort(function (a, b) {
      var va = typeof key === 'function' ? key(a) : a[key];
      var vb = typeof key === 'function' ? key(b) : b[key];
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      if (typeof va === 'string') return dir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return dir === 'asc' ? (va - vb) : (vb - va);
    });
  }

  function exportActiveLedgerCsv() {
    var rows = [];
    var filename = (CFG.ticker || 'aapl').toLowerCase() + '_' + state.ch3Tab + '_financials.csv';
    if (state.ch3Tab === 'cashflow') {
      rows.push(['财年', '截止日', '总营收', '归母净利', '经营现金流OCF', '资本开支CapEx', '自由现金流FCF', 'FCF转化率%', '股票回购', '现金派息', '股东总回报']);
      ANNUALS.forEach(function (a) {
        var ret = (a.buy || 0) + (a.div || 0);
        var conv = (a.fcf != null && a.ni > 0) ? ((a.fcf / a.ni) * 100).toFixed(1) : '';
        rows.push([a.id, a.end || '', a.rev, a.ni, a.ocf, a.capex, a.fcf, conv, a.buy, a.div, ret]);
      });
    } else {
      var src = state.ch3Tab === 'quarterly' ? QUARTERS : ANNUALS;
      rows.push(['财期', '截止日', '总营收', 'YoY%', '营业成本', '综合毛利', '毛利率%', '研发R&D', '销管SG&A', '营业利润', '营利率%', '归母净利', '净利率%', '稀释EPS', 'OCF', 'CapEx', 'FCF', '回购', '派息']);
      src.forEach(function (r) {
        rows.push([r.id, r.end || '', r.rev, r.yoy_rev ?? '', r.cos, r.gm, r.gm_pct, r.rd, r.sga, r.op_inc, r.opm_pct, r.ni, r.nim_pct, r.eps, r.ocf, r.capex, r.fcf, r.buy, r.div]);
      });
    }
    var csv = '\uFEFF' + rows.map(function (cols) {
      return cols.map(function (c) {
        var s = String(c == null ? '' : c);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    showToast('已导出 ' + filename);
  }

  function renderAnnualTable() {
    var tbl = document.getElementById('annualTable');
    var wrap = document.getElementById('annualTableWrap');
    if (!tbl) return;

    var tabGrp = document.getElementById('ch3TabGroup');
    if (tabGrp) {
      tabGrp.querySelectorAll('[data-ch3tab]').forEach(function (b) {
        var on = b.getAttribute('data-ch3tab') === state.ch3Tab;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    var isQ = state.ch3Tab === 'quarterly';
    var isCf = state.ch3Tab === 'cashflow';
    if (wrap) wrap.classList.toggle('is-scrollable', isQ);

    function thHtml(label, key, alignRight) {
      var isAct = state.ch3Sort.key === key;
      var ind = isAct ? (state.ch3Sort.dir === 'asc' ? '▲' : '▼') : '';
      var ariaSort = isAct ? (state.ch3Sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
      return '<th class="is-sortable' + (alignRight ? ' td-num' : '') + '" data-sort-key="' + key + '" aria-sort="' + ariaSort + '">' + label + (ind ? '<span class="sort-ind">' + ind + '</span>' : '') + '</th>';
    }

    var html = '';
    if (isCf) {
      var cfRows = ANNUALS.map(function (a) {
        var totRet = (a.buy || 0) + (a.div || 0);
        return Object.assign({}, a, {
          _totRet: totRet,
          _conv: (a.fcf != null && a.ni > 0) ? (a.fcf / a.ni) * 100 : null,
          _retRatio: (a.fcf != null && a.fcf > 0) ? (totRet / a.fcf) * 100 : null
        });
      });
      cfRows = sortList(cfRows, state.ch3Sort.key, state.ch3Sort.dir);
      html = '<thead><tr>' +
        thHtml('财年', 'id', false) + thHtml('总营收', 'rev', true) + thHtml('归母净利', 'ni', true) +
        thHtml('OCF', 'ocf', true) + thHtml('CapEx', 'capex', true) + thHtml('FCF', 'fcf', true) +
        thHtml('FCF/净利', '_conv', true) + thHtml('回购', 'buy', true) + thHtml('派息', 'div', true) +
        thHtml('总回报', '_totRet', true) + thHtml('回报/FCF', '_retRatio', true) +
        '</tr></thead><tbody>';
      cfRows.forEach(function (a) {
        var isAct = state.mode === a.id || (Q_BY_ID[state.mode] && Q_BY_ID[state.mode].fy === a.fy);
        html += '<tr data-mode="' + escHtml(a.id) + '" class="' + (isAct ? 'active-row' : '') + '">' +
          '<td class="td-period">' + escHtml(a.id) + '</td>' +
          '<td class="td-num" style="font-weight:600;">' + fmtB(a.rev) + '</td>' +
          '<td class="td-num">' + fmtB(a.ni) + '</td>' +
          '<td class="td-num td-accent">' + fmtB(a.ocf) + '</td>' +
          '<td class="td-num">' + fmtB(a.capex) + '</td>' +
          '<td class="td-num td-pos">' + fmtB(a.fcf) + '</td>' +
          '<td class="td-num">' + (a._conv != null ? a._conv.toFixed(0) + '%' : '—') + '</td>' +
          '<td class="td-num">' + fmtB(a.buy) + '</td>' +
          '<td class="td-num">' + fmtB(a.div) + '</td>' +
          '<td class="td-num" style="font-weight:600;">' + fmtB(a._totRet) + '</td>' +
          '<td class="td-num">' + (a._retRatio != null ? a._retRatio.toFixed(0) + '%' : '—') + '</td></tr>';
      });
      var cumRet = (CUM_TOTAL.buy || 0) + (CUM_TOTAL.div || 0);
      html += '<tr class="total-row" data-mode="overview">' +
        '<td class="td-period">累计 (' + CUM_ANNUALS.length + 'Y)</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.rev) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.ni) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.ocf) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.capex) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.fcf) + '</td>' +
        '<td class="td-num">' + (CUM_TOTAL.ni > 0 ? ((CUM_TOTAL.fcf / CUM_TOTAL.ni) * 100).toFixed(0) + '%' : '—') + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.buy) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.div) + '</td>' +
        '<td class="td-num">' + fmtB(cumRet) + '</td>' +
        '<td class="td-num">' + (CUM_TOTAL.fcf > 0 ? ((cumRet / CUM_TOTAL.fcf) * 100).toFixed(0) + '%' : '—') + '</td></tr></tbody>';
    } else if (isQ) {
      var qRows = QUARTERS.slice().reverse().map(function (q) {
        var prevQ = getPrevRecord(q);
        return Object.assign({}, q, { _yoy: q.yoy_rev != null ? q.yoy_rev : calcYoY(q.rev, prevQ && prevQ.rev) });
      });
      qRows = sortList(qRows, state.ch3Sort.key, state.ch3Sort.dir);
      html = '<thead><tr>' +
        thHtml('财季', 'id', false) + thHtml('截止日', 'end', false) + thHtml('总营收', 'rev', true) + thHtml('YoY', '_yoy', true) +
        thHtml('毛利率', 'gm_pct', true) + thHtml('研发 R&amp;D', 'rd', true) + thHtml('销管 SG&amp;A', 'sga', true) +
        thHtml('营业利润', 'op_inc', true) + thHtml('营利率', 'opm_pct', true) + thHtml('归母净利', 'ni', true) +
        thHtml('净利率', 'nim_pct', true) + thHtml('EPS', 'eps', true) + thHtml('FCF', 'fcf', true) +
        '</tr></thead><tbody>';
      qRows.forEach(function (q) {
        html += '<tr data-mode="' + escHtml(q.id) + '" class="' + (state.mode === q.id ? 'active-row' : '') + '">' +
          '<td class="td-period">' + escHtml(q.id) + '</td>' +
          '<td style="font-family:var(--font-mono); color:var(--label-2);">' + escHtml(q.end || '—') + '</td>' +
          '<td class="td-num" style="font-weight:600;">' + fmtB(q.rev) + '</td>' +
          '<td class="td-num">' + (q._yoy != null ? yoyBadgeHtml(q._yoy) : '—') + '</td>' +
          '<td class="td-num td-accent">' + fmtPct(q.gm_pct, 1) + '</td>' +
          '<td class="td-num">' + fmtB(q.rd) + '</td>' +
          '<td class="td-num">' + fmtB(q.sga) + '</td>' +
          '<td class="td-num">' + fmtB(q.op_inc) + '</td>' +
          '<td class="td-num td-pos">' + fmtPct(q.opm_pct, 1) + '</td>' +
          '<td class="td-num" style="font-weight:600;">' + fmtB(q.ni) + '</td>' +
          '<td class="td-num">' + fmtPct(q.nim_pct, 1) + '</td>' +
          '<td class="td-num">' + fmtEps(q.eps) + '</td>' +
          '<td class="td-num">' + fmtB(q.fcf) + '</td></tr>';
      });
      html += '</tbody>';
    } else {
      var aRows = ANNUALS.map(function (a) {
        var prevA = getPrevRecord(a);
        return Object.assign({}, a, { _yoy: a.yoy_rev != null ? a.yoy_rev : calcYoY(a.rev, prevA && prevA.rev) });
      });
      aRows = sortList(aRows, state.ch3Sort.key, state.ch3Sort.dir);
      html = '<thead><tr>' +
        thHtml('财年', 'id', false) + thHtml('总营收', 'rev', true) + thHtml('YoY', '_yoy', true) +
        thHtml('毛利率', 'gm_pct', true) + thHtml('研发 R&amp;D', 'rd', true) + thHtml('营业利润', 'op_inc', true) +
        thHtml('营利率', 'opm_pct', true) + thHtml('归母净利', 'ni', true) + thHtml('净利率', 'nim_pct', true) +
        thHtml('EPS', 'eps', true) + thHtml('FCF', 'fcf', true) +
        '</tr></thead><tbody>';
      aRows.forEach(function (a) {
        var isAct = state.mode === a.id || (Q_BY_ID[state.mode] && Q_BY_ID[state.mode].fy === a.fy);
        html += '<tr data-mode="' + escHtml(a.id) + '" class="' + (isAct ? 'active-row' : '') + '">' +
          '<td class="td-period">' + escHtml(a.id) + '</td>' +
          '<td class="td-num" style="font-weight:600;">' + fmtB(a.rev) + '</td>' +
          '<td class="td-num">' + (a._yoy != null ? yoyBadgeHtml(a._yoy) : '—') + '</td>' +
          '<td class="td-num td-accent">' + fmtPct(a.gm_pct, 1) + '</td>' +
          '<td class="td-num">' + fmtB(a.rd) + '</td>' +
          '<td class="td-num">' + fmtB(a.op_inc) + '</td>' +
          '<td class="td-num td-pos">' + fmtPct(a.opm_pct, 1) + '</td>' +
          '<td class="td-num" style="font-weight:600;">' + fmtB(a.ni) + '</td>' +
          '<td class="td-num">' + fmtPct(a.nim_pct, 1) + '</td>' +
          '<td class="td-num">' + fmtEps(a.eps) + '</td>' +
          '<td class="td-num">' + fmtB(a.fcf) + '</td></tr>';
      });
      html += '<tr class="total-row" data-mode="overview">' +
        '<td class="td-period">累计 (' + CUM_ANNUALS.length + 'Y)</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.rev) + '</td>' +
        '<td class="td-num">—</td>' +
        '<td class="td-num">' + fmtPct(CUM_TOTAL.gm_pct, 1) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.rd) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.op_inc) + '</td>' +
        '<td class="td-num">' + fmtPct(CUM_TOTAL.opm_pct, 1) + '</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.ni) + '</td>' +
        '<td class="td-num">' + fmtPct(CUM_TOTAL.nim_pct, 1) + '</td>' +
        '<td class="td-num">—</td>' +
        '<td class="td-num">' + fmtB(CUM_TOTAL.fcf) + '</td></tr></tbody>';
    }
    tbl.innerHTML = html;
  }

  /* ========================== CH04: COMPOUNDING SIMULATOR ========================== */
  function renderSim() {
    var pal = readPalette();
    var P = state.sim.principal, Y = state.sim.years;
    var rBase = state.sim.cagr / 100;
    var rBoost = rBase + (state.sim.boost ? (state.sim.boostRate / 100) : 0);
    var lp = document.getElementById('lblPrincipal'), ly = document.getElementById('lblYears'), lc = document.getElementById('lblCagr');
    if (lp) lp.textContent = CUR + P.toLocaleString('en-US');
    if (ly) ly.textContent = Y + ' 年';
    if (lc) lc.textContent = state.sim.cagr.toFixed(1) + '%';

    var baseArr = [], boostArr = [];
    for (var y = 0; y <= Y; y++) {
      baseArr.push(P * Math.pow(1 + rBase, y));
      boostArr.push(P * Math.pow(1 + rBoost, y));
    }
    var endBase = baseArr[Y], endBoost = boostArr[Y], extra = endBoost - endBase;
    var maxV = Math.max(endBoost, endBase) * 1.1;

    var W = 600, H = 224, pad = { t: 20, r: 22, b: 32, l: 62 };
    var cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="回购缩股复利推演曲线"><title>回购缩股复利推演</title><desc>对比纯内生盈利增速与叠加回购缩股增厚后的长期终值。</desc>';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
      var yy = pad.t + ch - f * ch;
      svg += '<line x1="' + pad.l + '" y1="' + yy.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + yy.toFixed(1) + '" stroke="' + pal.grid + '" stroke-dasharray="' + (f === 0 ? '' : '3,3') + '" />';
      svg += '<text x="' + (pad.l - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + pal.axis + '">' + escHtml(CUR) + Math.round((maxV * f) / 1000) + 'k</text>';
    });
    var ptsBase = baseArr.map(function (v, i) { return [pad.l + (i / Y) * cw, pad.t + ch - (v / maxV) * ch]; });
    var ptsBoost = boostArr.map(function (v, i) { return [pad.l + (i / Y) * cw, pad.t + ch - (v / maxV) * ch]; });
    var dBase = buildSmoothSpline(ptsBase), dBoost = buildSmoothSpline(ptsBoost);
    svg += '<path d="' + dBoost + ' L' + ptsBoost[Y][0].toFixed(1) + ',' + (pad.t + ch) + ' L' + ptsBoost[0][0].toFixed(1) + ',' + (pad.t + ch) + ' Z" fill="' + pal.accentSoft + '" />';
    svg += '<path d="' + dBase + '" fill="none" stroke="' + pal.teal + '" stroke-width="2" stroke-dasharray="5,4" />';
    svg += '<path d="' + dBoost + '" fill="none" stroke="' + pal.blue + '" stroke-width="2.6" />';
    svg += '<circle cx="' + ptsBoost[Y][0].toFixed(1) + '" cy="' + ptsBoost[Y][1].toFixed(1) + '" r="4.5" fill="' + pal.blue + '" />';
    svg += '<text x="' + ptsBoost[0][0].toFixed(1) + '" y="' + (H - 10) + '" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" fill="' + pal.axis + '">Y0</text>';
    svg += '<text x="' + ptsBoost[Y][0].toFixed(1) + '" y="' + (H - 10) + '" text-anchor="end" font-size="11" font-family="ui-monospace,SF Mono,Menlo,monospace" font-weight="700" fill="' + pal.blue + '">Y' + Y + '</text></svg>';

    var sc = document.getElementById('simChart');
    if (sc) sc.innerHTML = svg;
    var sk = document.getElementById('simKpis');
    if (sk) {
      sk.innerHTML =
        '<div class="sim-kpi focal"><div class="sim-kpi-l">期末含回购总值</div><div class="sim-kpi-v">' + escHtml(CUR) + Math.round(endBoost).toLocaleString('en-US') + '</div></div>' +
        '<div class="sim-kpi"><div class="sim-kpi-l">纯内生盈利终值</div><div class="sim-kpi-v" style="color:var(--pos-text);">' + escHtml(CUR) + Math.round(endBase).toLocaleString('en-US') + '</div></div>' +
        '<div class="sim-kpi"><div class="sim-kpi-l">回购缩股超额增益</div><div class="sim-kpi-v">+' + escHtml(CUR) + Math.round(extra).toLocaleString('en-US') + ' (' + (endBoost / P).toFixed(2) + '×)</div></div>';
    }
  }

  /* ========================== CH05: ERAS ========================== */
  function renderEras() {
    var el = document.getElementById('eraCards');
    if (!el) return;
    el.innerHTML = (CFG.eras || []).map(function (e) {
      return '<button class="era-card" data-jump="' + escHtml(e.qJump) + '" type="button">' +
        '<div>' +
          '<span class="era-badge">' + escHtml(e.badge) + '</span>' +
          '<div class="era-title" style="margin-top:8px;">' + escHtml(e.title) + '</div>' +
          '<div class="era-desc" style="margin-top:6px;">' + escHtml(e.desc) + '</div>' +
        '</div>' +
        '<div class="era-foot">' + escHtml(e.foot) + '</div>' +
      '</button>';
    }).join('');
  }

  /* ========================== CH06: BUFFETT 24-POINT CHECKLIST ========================== */
  function saveWbState() {
    try { localStorage.setItem(WB_KEY, JSON.stringify({ checked: state.wbChecked, flagged: state.wbFlagged })); } catch (e) {}
  }

  function renderChecklist() {
    var total = WB_MASTER_ITEMS.length;
    var passed = state.wbChecked.length;
    var flaggedCnt = state.wbFlagged.length;
    var scoreEl = document.getElementById('checkScore');
    var fillEl = document.getElementById('checkFill');
    var vChip = document.getElementById('wbVerdictChip');
    var sideWb = document.getElementById('sideWbCount');
    if (scoreEl) scoreEl.textContent = passed + ' / ' + total + ' 已通过';
    if (fillEl) fillEl.style.width = ((passed / total) * 100).toFixed(1) + '%';
    if (vChip) vChip.textContent = passed + ' / ' + total + ' 已通过 · ' + flaggedCnt + ' 项警示';
    if (sideWb) sideWb.textContent = passed + ' / ' + total;

    var container = document.getElementById('checkList');
    if (!container) return;
    var notesMap = CFG.wbNotes || {};
    var bandsToRender = (state.wbBand === 'all' || state.wbBand === 'flagged' || state.wbBand === 'unchecked')
      ? WB_BANDS
      : WB_BANDS.filter(function (b) { return b.key === state.wbBand; });

    var htmlOut = '';
    bandsToRender.forEach(function (band) {
      var bItems = WB_MASTER_ITEMS.filter(function (it) {
        if (it.band !== band.key) return false;
        if (state.wbBand === 'flagged') return state.wbFlagged.indexOf(it.id) !== -1;
        if (state.wbBand === 'unchecked') return state.wbChecked.indexOf(it.id) === -1;
        return true;
      });
      if (!bItems.length) return;
      var bAll = WB_MASTER_ITEMS.filter(function (it) { return it.band === band.key; });
      var bPass = bAll.filter(function (it) { return state.wbChecked.indexOf(it.id) !== -1; }).length;
      htmlOut += '<div class="wb-band-header"><span class="wb-band-title">' + band.title + '</span><span class="wb-band-sub">' + bPass + ' / ' + bAll.length + ' 已通过</span></div><div class="wb-list">';
      bItems.forEach(function (item) {
        var on = state.wbChecked.indexOf(item.id) !== -1;
        var fl = state.wbFlagged.indexOf(item.id) !== -1;
        var op = !!state.wbOpen[item.id];
        var note = notesMap[item.id];
        var cls = 'wb-row' + (on ? ' is-checked' : '') + (fl ? ' is-flagged' : '') + (op ? ' is-open' : '');
        htmlOut += '<div class="' + cls + '" data-wbid="' + item.id + '">' +
          '<div class="wb-row-main">' +
            '<button class="wb-check-btn" data-wbact="check" type="button" aria-label="勾选第 ' + item.id + ' 条" aria-pressed="' + on + '">' + (on ? '✓' : '') + '</button>' +
            '<div class="wb-q-wrap" data-wbact="toggle">' +
              '<div class="wb-q-top"><span class="wb-num">#' + String(item.id).padStart(2, '0') + '</span>' + (item.reverse ? '<span class="sig-warn">逆向</span>' : '') + '<span class="wb-q">' + escHtml(item.zh) + '</span></div>' +
              '<div class="wb-rubric">' + escHtml(item.rubricZh) + '</div>' +
              (note ? '<div class="wb-note-pill">' + escHtml(note) + '</div>' : '') +
            '</div>' +
            '<div class="wb-actions">' +
              '<button class="wb-act-btn wb-flag-btn" data-wbact="flag" type="button" aria-label="标记红旗警示" aria-pressed="' + fl + '">⚑</button>' +
              '<button class="wb-act-btn" data-wbact="toggle" type="button" aria-label="展开巴菲特原意" aria-expanded="' + op + '">i</button>' +
            '</div>' +
          '</div>' +
          '<div class="wb-insight"><div class="wb-insight-en">' + escHtml(item.en) + '</div>' + escHtml(item.insightZh) + '</div>' +
        '</div>';
      });
      htmlOut += '</div>';
    });

    if (!htmlOut) {
      htmlOut = '<div class="surface" style="text-align:center; color:var(--label-2);">' +
        (state.wbBand === 'unchecked' ? '全部 24 条均已勾选通过，可切换至「全部 24 条」查看完整核查清单。' : '当前筛选下暂无条目。') +
      '</div>';
    }
    container.innerHTML = htmlOut;
  }

  /* ========================== CH07: SEC EDGAR GROUPED INDEX ========================== */
  function renderSecGrid() {
    var el = document.getElementById('secGrid');
    if (!el) return;
    el.innerHTML = (CFG.secFilings || []).map(function (f) {
      return '<a class="sec-row" href="' + escHtml(f.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div>' +
          '<div class="sec-row-tag">' + escHtml(f.tag || f.id) + '</div>' +
          '<div class="sec-row-title">' + escHtml(f.title) + '</div>' +
          (f.desc ? '<div class="sec-row-desc">' + escHtml(f.desc) + '</div>' : '') +
        '</div>' +
        '<svg class="sec-row-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>' +
      '</a>';
    }).join('');
  }

  /* ========================== MODE SWITCH & EXPORT SHEET ========================== */
  function setMode(mode) {
    state.mode = mode;
    if (Q_BY_ID[mode]) {
      var qMid = Math.max(1, QUARTERS.length - 20);
      state.ch1Gran = (QUARTERS.length > 20 && Q_BY_ID[mode]._idx < qMid) ? 'q-early' : 'q-recent';
    } else {
      state.ch1Gran = 'annual';
    }
    renderHeroAndLedger();
    renderPeriodStrip();
    renderCh1Chart();
    renderBreakdowns();
    renderSankey();
    renderAnnualTable();
  }

  function buildBriefMarkdown() {
    var rec = getActiveRecord();
    var lines = [
      '# ' + CFG.companyZh + ' (' + CFG.ticker + ') 十年财报深度投研晨报',
      '- 周期：' + CFG.periodLabel,
      '- 当前视角：' + (state.mode === 'overview' ? ('十年全景 · 最新 ' + LATEST_ANNUAL.id) : rec.id),
      '- 总营收：' + fmtB(rec.rev) + ' · 毛利率：' + fmtPct(rec.gm_pct) + ' · 营业利润率：' + fmtPct(rec.opm_pct) + ' · 净利率：' + fmtPct(rec.nim_pct),
      '- 巴菲特 24 条核查：' + state.wbChecked.length + ' / 24 已通过（' + state.wbFlagged.length + ' 项警示）',
      '',
      '## 核心投资论点',
      CFG.hero.prose,
      '',
      '## 十年核心支柱'
    ];
    (CFG.pillars || []).forEach(function (p) { lines.push('- **' + p.k + '**：' + p.t + '（' + p.m + '）'); });
    return lines.join('\n');
  }

  window.openExportDialog = function () {
    var pre = document.getElementById('exportContent');
    if (pre) pre.textContent = buildBriefMarkdown();
    var m = document.getElementById('exportModal');
    if (m) m.classList.add('open');
  };
  window.closeExportDialog = function () {
    var m = document.getElementById('exportModal');
    if (m) m.classList.remove('open');
  };
  window.copyExport = function () {
    var text = buildBriefMarkdown();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast('已复制投研晨报 Markdown 摘要'); });
    }
  };
  window.downloadMarkdown = function () {
    var blob = new Blob([buildBriefMarkdown()], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (CFG.ticker || 'aapl').toLowerCase() + '_monograph_brief.md';
    a.click();
    showToast('已下载 Markdown 晨报文件');
  };

  window.jumpTo = function (id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var sb = document.getElementById('muiSidebar');
    if (sb) sb.classList.remove('is-mobile-open');
    syncNavActive(id);
  };

  function syncNavActive(secId) {
    document.querySelectorAll('.side-nav-btn[data-sec]').forEach(function (b) {
      var on = b.getAttribute('data-sec') === secId;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'location'); else b.removeAttribute('aria-current');
    });
    // Map 8 sections onto 5 concise mobile tab bar destinations
    var tabTarget = secId;
    if (secId === 'sec-02') tabTarget = 'sec-01';
    if (secId === 'sec-04' || secId === 'sec-05') tabTarget = 'sec-03';
    document.querySelectorAll('.tabbar-item[data-sec]').forEach(function (b) {
      var on = b.getAttribute('data-sec') === tabTarget;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'location'); else b.removeAttribute('aria-current');
    });
  }

  /* ========================== THEME & CHART RE-SYNC ========================== */
  function redrawVisuals() {
    renderCh1Chart();
    renderBreakdowns();
    renderSankey();
    renderRadar();
    renderSim();
  }

  /* ========================== EVENTS ========================== */
  function bindEvents() {
    // Collapsible Sidebar button (sidebars.md › Best practices)
    var sbToggle = document.getElementById('btnToggleSidebar');
    if (sbToggle) sbToggle.addEventListener('click', function () {
      if (window.innerWidth < 900) {
        var sb = document.getElementById('muiSidebar');
        if (sb) {
          var open = sb.classList.toggle('is-mobile-open');
          sbToggle.setAttribute('aria-expanded', String(open));
        }
      } else {
        var collapsed = document.body.classList.toggle('sidebar-collapsed');
        sbToggle.setAttribute('aria-expanded', String(!collapsed));
      }
    });

    // Sidebar & Tab bar navigation
    document.querySelectorAll('[data-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.jumpTo(btn.getAttribute('data-sec')); });
    });

    // Ch01 Controls
    var granGrp = document.getElementById('ch1GranGroup');
    if (granGrp) granGrp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gran]');
      if (!b) return;
      state.ch1Gran = b.getAttribute('data-gran');
      renderCh1Chart();
    });

    var viewGrp = document.getElementById('ch1ViewGroup');
    if (viewGrp) viewGrp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-view]');
      if (!b) return;
      state.ch1View = b.getAttribute('data-view');
      viewGrp.querySelectorAll('[data-view]').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-selected', String(on));
      });
      renderCh1Chart();
    });

    var pStrip = document.getElementById('monographPeriodStrip');
    if (pStrip) pStrip.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ps-mode]');
      if (!b) return;
      var m = b.getAttribute('data-ps-mode');
      setMode(m);
      showToast(m === 'overview' ? '已切换回十年全景总账' : ('已切换至 ' + m + ' 财期视角'));
    });

    // Ch02 Controls
    var sfGrp = document.getElementById('subscoreFilters');
    if (sfGrp) sfGrp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sf]');
      if (!b) return;
      state.sf = b.getAttribute('data-sf');
      sfGrp.querySelectorAll('[data-sf]').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      renderSubscores();
    });

    var pTabs = document.getElementById('pillarTabs');
    if (pTabs) pTabs.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      state.pillar = +b.getAttribute('data-p');
      renderPillars();
    });

    // Ch03 Table Tabs, Sorting, CSV, Collapse & Row Click
    var ch3Grp = document.getElementById('ch3TabGroup');
    if (ch3Grp) ch3Grp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ch3tab]');
      if (!b) return;
      state.ch3Tab = b.getAttribute('data-ch3tab');
      state.ch3Sort = { key: null, dir: 'desc' };
      renderAnnualTable();
    });

    var btnCsv = document.getElementById('btnExportCsv');
    if (btnCsv) btnCsv.addEventListener('click', exportActiveLedgerCsv);

    var toggleAnn = document.getElementById('btnToggleAnnual');
    if (toggleAnn) toggleAnn.addEventListener('click', function () {
      state.annualOpen = !state.annualOpen;
      var wrap = document.getElementById('annualTableWrap');
      if (wrap) wrap.classList.toggle('is-collapsed', !state.annualOpen);
      toggleAnn.textContent = state.annualOpen ? '收起报表' : '展开报表';
    });

    var annTbl = document.getElementById('annualTable');
    if (annTbl) annTbl.addEventListener('click', function (e) {
      var th = e.target.closest('th[data-sort-key]');
      if (th) {
        var key = th.getAttribute('data-sort-key');
        if (state.ch3Sort.key === key) {
          state.ch3Sort.dir = state.ch3Sort.dir === 'desc' ? 'asc' : 'desc';
        } else {
          state.ch3Sort = { key: key, dir: 'desc' };
        }
        renderAnnualTable();
        return;
      }
      var tr = e.target.closest('tr[data-mode]');
      if (!tr) return;
      var m = tr.getAttribute('data-mode');
      setMode(m === state.mode ? 'overview' : m);
      showToast(m === 'overview' ? '已切换回十年全景总账' : ('已切换至 ' + m + ' 财期视图'));
    });

    // Ch04 Simulator
    var simPre = document.getElementById('simPresets');
    if (simPre) simPre.addEventListener('click', function (e) {
      var b = e.target.closest('[data-preset]');
      if (!b) return;
      var map = CFG.simPresets || { cons: 7.0, base: 11.5, bull: 14.0 };
      state.sim.cagr = map[b.getAttribute('data-preset')] || 11.5;
      var rc = document.getElementById('rngCagr');
      if (rc) rc.value = state.sim.cagr;
      simPre.querySelectorAll('[data-preset]').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      renderSim();
    });

    var rngP = document.getElementById('rngPrincipal'), rngY = document.getElementById('rngYears'), rngC = document.getElementById('rngCagr'), chkB = document.getElementById('chkBoost');
    if (rngP) rngP.addEventListener('input', function () { state.sim.principal = +this.value; renderSim(); });
    if (rngY) rngY.addEventListener('input', function () { state.sim.years = +this.value; renderSim(); });
    if (rngC) rngC.addEventListener('input', function () { state.sim.cagr = +this.value; renderSim(); });
    if (chkB) chkB.addEventListener('change', function () { state.sim.boost = !!this.checked; renderSim(); });

    // Ch05 Eras
    var eraEl = document.getElementById('eraCards');
    if (eraEl) eraEl.addEventListener('click', function (e) {
      var c = e.target.closest('[data-jump]');
      if (!c) return;
      var qid = c.getAttribute('data-jump');
      if (Q_BY_ID[qid] || A_BY_ID[qid]) {
        setMode(qid);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('已跳转至标志性财期 ' + qid);
      }
    });

    // Ch06 Buffett Checklist
    var clEl = document.getElementById('checkList');
    if (clEl) clEl.addEventListener('click', function (e) {
      var actEl = e.target.closest('[data-wbact]');
      var row = e.target.closest('[data-wbid]');
      if (!actEl || !row) return;
      var id = +row.getAttribute('data-wbid'), act = actEl.getAttribute('data-wbact');
      if (act === 'check') {
        var ci = state.wbChecked.indexOf(id);
        if (ci === -1) {
          state.wbChecked.push(id);
          var fi = state.wbFlagged.indexOf(id);
          if (fi !== -1) state.wbFlagged.splice(fi, 1);
        } else {
          state.wbChecked.splice(ci, 1);
        }
        saveWbState(); renderChecklist();
      } else if (act === 'flag') {
        var fli = state.wbFlagged.indexOf(id);
        if (fli === -1) {
          state.wbFlagged.push(id);
          var cIdx = state.wbChecked.indexOf(id);
          if (cIdx !== -1) state.wbChecked.splice(cIdx, 1);
        } else {
          state.wbFlagged.splice(fli, 1);
        }
        saveWbState(); renderChecklist();
      } else if (act === 'toggle') {
        state.wbOpen[id] = !state.wbOpen[id];
        renderChecklist();
      }
    });

    var wbF = document.getElementById('wbBandFilters');
    if (wbF) wbF.addEventListener('click', function (e) {
      var b = e.target.closest('[data-band]');
      if (!b) return;
      state.wbBand = b.getAttribute('data-band');
      wbF.querySelectorAll('[data-band]').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      renderChecklist();
    });

    var bAll = document.getElementById('btnCheckAll'), bRst = document.getElementById('btnCheckReset'), bClr = document.getElementById('btnCheckClear');
    if (bAll) bAll.addEventListener('click', function () {
      state.wbChecked = WB_MASTER_ITEMS.map(function (i) { return i.id; });
      state.wbFlagged = [];
      saveWbState(); renderChecklist(); showToast('已全部勾选 24 条');
    });
    if (bRst) bRst.addEventListener('click', function () {
      state.wbChecked = (CFG.wbPresetChecked || []).slice();
      state.wbFlagged = (CFG.wbPresetFlagged || []).slice();
      saveWbState(); renderChecklist(); showToast('已恢复 ' + (CFG.ticker || '') + ' 预置评估');
    });
    if (bClr) bClr.addEventListener('click', function () {
      state.wbChecked = []; state.wbFlagged = [];
      saveWbState(); renderChecklist(); showToast('已清空全部勾选');
    });

    // Toolbar actions
    var resetOv = document.getElementById('btnResetOverview');
    if (resetOv) resetOv.addEventListener('click', function () { setMode('overview'); showToast('已返回十年全景总账'); });
    var btnPrint = document.getElementById('btnPrint');
    if (btnPrint) btnPrint.addEventListener('click', function () { window.print(); });
    var btnBrief = document.getElementById('btnOpenBrief');
    if (btnBrief) btnBrief.addEventListener('click', window.openExportDialog);

    // Export modal click-outside & Escape
    var expModal = document.getElementById('exportModal');
    if (expModal) expModal.addEventListener('click', function (e) {
      if (e.target === expModal) window.closeExportDialog();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        window.closeExportDialog();
        var sb = document.getElementById('muiSidebar');
        if (sb) sb.classList.remove('is-mobile-open');
      }
    });

    // Listen to theme changes from site header or system appearance
    window.addEventListener('anan:themechange', function () {
      requestAnimationFrame(redrawVisuals);
    });
    if (window.matchMedia) {
      var darkMq = window.matchMedia('(prefers-color-scheme: dark)');
      if (darkMq.addEventListener) darkMq.addEventListener('change', function () { requestAnimationFrame(redrawVisuals); });
      var mobMq = window.matchMedia('(max-width: 720px)');
      if (mobMq.addEventListener) mobMq.addEventListener('change', redrawVisuals);
    }

    // Reading progress & Scroll Spy
    window.addEventListener('scroll', function () {
      var pf = document.getElementById('progressFill');
      if (!pf) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      pf.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0).toFixed(1) + '%';
    }, { passive: true });

    var sections = Array.prototype.slice.call(document.querySelectorAll('main .section'));
    if (window.IntersectionObserver && sections.length) {
      var spyObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) syncNavActive(entry.target.id);
        });
      }, { rootMargin: '-18% 0px -68% 0px' });
      sections.forEach(function (s) { spyObs.observe(s); });
    }
  }

  function init() {
    renderHeroAndLedger();
    renderPeriodStrip();
    renderCh1Chart();
    renderBreakdowns();
    renderSankey();
    renderSubscores();
    renderRadar();
    renderPillars();
    renderAnnualTable();
    renderSim();
    renderEras();
    renderChecklist();
    renderSecGrid();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
