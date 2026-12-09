/* ============================================================================
   Anan Research · Material UI v6/v9 Financial Monograph Engine
   1:1 Interactive Engine matching AAPL Monograph Reference Layout
   ============================================================================ */
(function () {
  'use strict';

  var CFG = window.MONOGRAPH_CONFIG;
  if (!CFG) return;

  var WB_MASTER_ITEMS = [
    { id: 1, band: 'business', zh: '这门生意是否易于理解？', en: 'Is the business simple and understandable?', rubricZh: '能力圈检验 · 能否用三句话讲清未来 10 年商业逻辑', insightZh: '巴菲特能力圈第一铁律：“不要投资你看不懂的生意。”如果一家公司的盈利路径高度依赖复杂黑盒或瞬息万变的技术押注，就应坦然放进桌上的“太难（Too Hard）”文件夹。', insightEn: 'Buffett’s first rule of competence: never invest in a business you cannot understand.' },
    { id: 2, band: 'business', zh: '你知道这家公司是如何赚钱的吗？', en: 'Do you know how the company actually makes money?', rubricZh: '单位经济模型 · 收入来源、毛利结构与自由现金流转化', insightZh: '穿透财报表面看清真实赚钱引擎：谁买单、复购率如何、定价与成本结构怎样、利润能否实打实沉淀为自由现金流。', insightEn: 'Look beneath GAAP headlines: who pays, why do they repeat, and does operating profit convert cleanly into owner earnings?' },
    { id: 3, band: 'business', zh: '这家公司是否有持续一致的经营历史？', en: 'Does the business have a consistent operating history?', rubricZh: '穿越周期检验 · 5–10 年主业连贯、非频繁转型', insightZh: '巴菲特偏爱历经衰退、通胀与竞争洗礼依然稳健盈利的“老牌复利机器”。他反复提醒：“困境反转（Turnarounds）极少真正反转成功。”', insightEn: 'Buffett favors businesses proven across recessions and inflation cycles. “Turnarounds seldom turn.”' },
    { id: 4, band: 'business', zh: '这家公司是否具有良好的长期前景？', en: 'Does the business have favorable long-term prospects?', rubricZh: '特许权检验 · 10–20 年后是否依然被需要且难以替代', insightZh: '区分真正的“经济特许权（Economic Franchise）”与普通商品生意：特许权提供被长期需要、几乎没有近似替代品、且不受价格管制的产品或服务。', insightEn: 'An economic franchise sells a needed product with no close substitute and no profit-capping regulation.' },
    { id: 5, band: 'business', zh: '这家公司是否有宽阔的“护城河”？', en: 'Does the company possess a wide economic moat?', rubricZh: '五大护城河 · 品牌/转换成本/网络效应/成本优势/有效规模', insightZh: '护城河保护企业的超额资本回报免受竞争蚕食。更关键的是动态趋势：这条护城河是在逐年变宽变深，还是正在被新技术或新渠道悄然侵蚀？', insightEn: 'A wide moat shields high returns on capital—and crucially, the moat should widen over time.' },
    { id: 6, band: 'business', zh: '这是不是一门“傻瓜”也能经营赚钱的生意？', en: 'Is it a business even a “ham sandwich” could run?', rubricZh: '生意先天质地 · 结构性优势胜过个人英雄主义', insightZh: '巴菲特名言：“去买一家连傻瓜都能经营好的公司，因为迟早会有傻瓜来经营它。”当才华横溢的管理者遇上先天糟糕的行业时，保持名声的往往是行业本身。', insightEn: '“Buy a business any idiot can run, because sooner or later one will.”' },
    { id: 7, band: 'business', zh: '运营是否只需要很少的再投资？', en: 'Does the operation require minimal capital reinvestment?', rubricZh: '轻资本复利 · 维护性 CapEx 占经营现金流比例低', insightZh: '对比“喜诗糖果”与“纺织厂/航空业”：顶级生意不需要每年把赚来的现金全砸进昂贵厂房与设备更新，就能随销量与提价源源不断输出可自由分配现金。', insightEn: 'Elite businesses generate growing distributable cash without constantly devouring capital just to stay in place.' },
    { id: 8, band: 'business', zh: '公司是否有能力根据通胀自由定价？', en: 'Can the company raise prices freely to offset inflation?', rubricZh: '核心单一指标 · 提价 5%–10% 后客户不流失', insightZh: '巴菲特在 2011 年明确指出：“评估一家企业最重要的单一决策指标就是定价权。”如果涨价之前还需要开祈祷会担心客户跑路，说明生意并不够硬。', insightEn: 'The single most important decision in evaluating a business is pricing power.' },
    { id: 9, band: 'business', zh: '你是否阅读了主要竞争对手的年报？', en: 'Have you read the annual reports of major competitors?', rubricZh: '交叉验证 · 精读至少 2 家头部对手 10-K 与电话会', insightZh: '只看目标公司年报极易掉入管理层的单向叙事。横向对照竞争对手的毛利率、份额变化与痛点描述，才能客观看清行业真实格局与护城河边界。', insightEn: 'Studying top competitors’ annual reports reveals true market-share dynamics and hidden vulnerabilities.' },
    { id: 10, band: 'management', zh: '管理层是否展现了诚信？', en: 'Has management demonstrated integrity?', rubricZh: '用人底线 · 零财务造假、无利益输送、言行一致', insightZh: '巴菲特选人三要素——诚信、智慧、精力，并强调“如果没有第一条，后两条反而会毁掉你”。核查历史承诺兑现度、关联交易与财务重述记录。', insightEn: 'Buffett looks for integrity, intelligence, and energy—without integrity, the other two destroy you.' },
    { id: 11, band: 'management', zh: '管理层是否展现了智慧？', en: 'Has management demonstrated intelligence?', rubricZh: '商业洞察 · 战略聚焦与高回报资本配置能力', insightZh: '管理层的商业智慧最终体现在资本配置（Capital Allocation）上：是否懂得把资金投向回报率最高的核心赛道，同时果断砍掉低效边缘业务。', insightEn: 'Executive intelligence shows up in capital allocation toward highest-ROIC core opportunities.' },
    { id: 12, band: 'management', zh: '管理层是否展现了充沛的精力？', en: 'Has management demonstrated high energy and passion?', rubricZh: '经营热爱 · 视企业为毕生作品，保持长期专注执行', insightZh: '巴菲特钟爱那些即便早已财务自由、每天仍像“跳着踢踏舞去上班”的经营者——他们真心热爱打磨产品与服务客户，而非把公司当成短期跳板。', insightEn: 'Buffett seeks operators who still “tap-dance to work” out of genuine love for the business.' },
    { id: 13, band: 'management', zh: '管理层是否理性？', en: 'Is management rational in capital allocation?', rubricZh: '资本理性 · 无高回报项目时低估回购或分红返还股东', insightZh: '理性是评估管理层的终极试金石：当核心主业产生超额现金且再投资回报低于资本成本时，理性的管理层会在低估时回购或直接分红。', insightEn: 'Rational leaders buy back undervalued shares or pay dividends rather than chasing subpar empire-building.' },
    { id: 14, band: 'management', zh: '管理层对股东是否坦诚？', en: 'Is management candid with shareholders?', rubricZh: '合伙人文化 · 主动披露失误与风险，不玩公关话术', insightZh: '“在公开场合误导他人的 CEO，很快也会在私下里欺骗自己。”观察过去 5 年致股东信：管理层是否像对待真正合伙人一样坦率汇报失误与逆风？', insightEn: 'Check 5 years of shareholder letters for honest admission of mistakes and unvarnished metrics.' },
    { id: 15, band: 'management', zh: '管理层是否抵制了通过并购实现的增长？', en: 'Has management resisted growth-by-acquisition?', rubricZh: '内生复利优先 · 拒绝高溢价堆砌营收与商誉膨胀', insightZh: '商业史反复证明，绝大多数高溢价大型并购都在摧毁买方股东价值（虚高协同假设、巨额商誉减值与文化排异）。优先选择靠内生复利增长的企业。', insightEn: 'Most large, high-premium acquisitions destroy acquirer shareholder value. Prefer organic compounders.' },
    { id: 16, band: 'management', zh: '管理层是否抵制了“机构惯性”？', en: 'Does management resist the “institutional imperative”?', rubricZh: '独立逆向 · 不盲从华尔街共识、不无脑模仿同行', insightZh: '巴菲特在 1989 年股东信总结“机构惯性”四大顽疾：盲目维持现状、把多余现金耗在并购上、用财务模型迎合老板冲动、以及无脑模仿同行任何愚蠢举动。', insightEn: 'Resist inertia, spending excess cash on acquisitions, rubber-stamping cravings, and peer imitation.' },
    { id: 17, band: 'management', reverse: true, zh: '在过去3年中，这家公司是否进行过并购？', en: 'Has the company made acquisitions in the past 3 years?', rubricZh: '逆向排雷项 · 近 3 年无重大溢价并购（或仅极审慎小额补强）即勾选 ✓', insightZh: '翻看近 3 年现金流量表中的“Acquisitions”项目与商誉变动。若无重大并购，或仅有价格克制的技术补强，即可勾选通过；若频繁大额并购撑规模，点击红旗警示。', insightEn: 'Inspect 3-year acquisition outlays and goodwill growth on the cash-flow statement.' },
    { id: 18, band: 'management', zh: '股票期权是与管理层个人绩效挂钩，还是与组织整体绩效挂钩？', en: 'Are incentives aligned with controllable unit ROIC?', rubricZh: '激励精准度 · 薪酬与可控单元的长期 ROIC / 价值创造对齐', insightZh: '巴菲特多次指出：单纯挂钩全公司股价的“大锅饭期权”极不合理。优秀治理会让激励精准对齐可控绩效与资本成本。', insightEn: 'Incentives should mirror controllable unit economics and long-term capital returns.' },
    { id: 19, band: 'financials', zh: '股票期权是否被视为费用？', en: 'Are stock options honestly treated as an operating expense?', rubricZh: '真实盈利质量 · 关注 GAAP 利润，警惕用 Non-GAAP 剔除巨额 SBC', insightZh: '巴菲特 1992 年经典三问：“如果期权不是薪酬，那它是什么？如果薪酬不是费用，那它是什么？如果费用不计入利润计算，它到底该放在哪里？”', insightEn: 'Always treat stock-based compensation (SBC) as a real operating expense under GAAP.' },
    { id: 20, band: 'financials', zh: '净资产收益率（ROE）是否足够？', en: 'Is Return on Equity (ROE) consistently high?', rubricZh: '盈利成色 · 低杠杆下 5–10 年平均 ROE 持续 > 15%–20%', insightZh: '巴菲特最看重在不靠高负债硬撑的前提下，长期保持高水平的 ROE 与 ROIC。用杜邦公式核查高 ROE 来自高利润率与高周转，而非高杠杆。', insightEn: 'Prioritize high ROE and ROIC achieved through margins and turnover rather than financial leverage.' },
    { id: 21, band: 'financials', zh: '公司财务状况是否稳健？', en: 'Is the balance sheet conservative and sound?', rubricZh: '资产负债表堡垒 · 现金充裕、净负债/FCF < 3x、高利息保障', insightZh: '确保公司在金融危机、利率飙升或行业低谷期绝不会“依赖陌生人的善意”续命。低债务与充沛自由现金流是穿越黑天鹅的底气。', insightEn: 'A fortress balance sheet guarantees survival through credit crunches without external dependence.' },
    { id: 22, band: 'financials', zh: '公司是否在大多数年份都保持了高于市场平均水平的盈利增长？', en: 'Has earnings growth beaten the market in most years?', rubricZh: '复利稳定性 · 5–10 年 EPS 与自由现金流增速持续跑赢标普均值', insightZh: '拉长 5–10 年审视每股盈利（EPS）与自由现金流的年度轨迹：不仅看峰值年份，更看多数年份是否稳定跑赢大盘长期均值（7%–9%）。', insightEn: 'Evaluate 5–10Y EPS and FCF consistency beating the S&P 500 average across cycles.' },
    { id: 23, band: 'financials', zh: '公司是否具备高毛利率与高利润率？', en: 'Does the company maintain high profit margins?', rubricZh: '定价权与成本效率 · 显著高于行业均值的毛利率与营业利润率', insightZh: '持续高于同行的毛利率与营业利润率，是护城河与定价权在利润表上的直接量化印证，也为经济下行期提供厚实缓冲垫。', insightEn: 'Persistently superior gross and operating margins quantify moat strength on the income statement.' },
    { id: 24, band: 'financials', zh: '公司是否只保留必要资本，其余高效回馈或高回报再投资？', en: 'Does every $1 retained create > $1 of market value?', rubricZh: '一元测试 · 留存收益每 $1 创造 > $1 长期内在价值', insightZh: '巴菲特“一元测试（$1 Test）”：检验过去 5–10 年企业留存的每一美元利润，是否通过高 ROIC 再投资或低估回购创造了超过一美元的长期市场价值。', insightEn: 'Buffett’s $1 Test: verify that every dollar retained over 5–10 years created at least $1 of lasting market value.' }
  ];

  var WB_BANDS = [
    { key: 'business', title: '一、商业模式与护城河（第 1–9 条）', cls: 'band-business' },
    { key: 'management', title: '二、管理层诚信与资本配置（第 10–18 条）', cls: 'band-management' },
    { key: 'financials', title: '三、财务质量与复利成色（第 19–24 条）', cls: 'band-financials' }
  ];

  var QUARTERS = CFG.quarters || [];
  var ANNUALS = CFG.annuals || [];
  var Q_BY_ID = {};
  QUARTERS.forEach(function (q, i) { q._idx = i; Q_BY_ID[q.id] = q; });
  var A_BY_ID = {};
  ANNUALS.forEach(function (a, i) { a._idx = i; A_BY_ID[a.id] = a; });

  var LATEST_ANNUAL = ANNUALS[ANNUALS.length - 1] || {};
  var FIRST_ANNUAL = ANNUALS[0] || {};
  var LATEST_Q = QUARTERS[QUARTERS.length - 1] || {};

  // Compute 10Y / multi-year cumulative summary (excluding TTM overlap if a full FY exists before it)
  var FULL_ANNUALS = ANNUALS.filter(function (a) { return !a.is_ttm; });
  var CUM_ANNUALS = FULL_ANNUALS.length >= 5 ? FULL_ANNUALS : ANNUALS;
  var CUM_TOTAL = (function () {
    function sumOpt(k) {
      var has = false;
      var total = 0;
      CUM_ANNUALS.forEach(function (r) {
        if (typeof r[k] === 'number' && !isNaN(r[k])) {
          has = true;
          total += r[k];
        }
      });
      return has ? total : null;
    }
    var rev = sumOpt('rev') || 0;
    var cos = sumOpt('cos');
    var gm = sumOpt('gm');
    var rd = sumOpt('rd');
    var sga = sumOpt('sga');
    var op_inc = sumOpt('op_inc');
    var ni = sumOpt('ni');
    var ocf = sumOpt('ocf');
    var capex = sumOpt('capex');
    var fcf = sumOpt('fcf');
    var buy = sumOpt('buy');
    var div = sumOpt('div');
    var seg1 = sumOpt('seg1');
    var seg2 = sumOpt('seg2');
    return {
      id: 'overview',
      rev: rev, cos: cos, gm: gm, rd: rd, sga: sga, opex: (rd != null || sga != null) ? ((rd || 0) + (sga || 0)) : null, op_inc: op_inc, ni: ni,
      ocf: ocf, capex: capex, fcf: fcf, buy: buy, div: div, seg1: seg1, seg2: seg2,
      gm_pct: (rev && gm != null) ? +((gm / rev) * 100).toFixed(2) : null,
      opm_pct: (rev && op_inc != null) ? +((op_inc / rev) * 100).toFixed(2) : null,
      nim_pct: (rev && ni != null) ? +((ni / rev) * 100).toFixed(2) : null
    };
  })();

  // Formatting helpers (values in native currency millions)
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
    var sign = n < 0 ? '-' : '';
    return sign + EPS_CUR + Math.abs(n).toFixed(2);
  }
  function fmtPct(v, d) {
    if (v === null || v === undefined || isNaN(v)) return '—';
    return Number(v).toFixed(d === undefined ? 2 : d) + '%';
  }
  function fmtSignedPct(v) {
    if (v === null || v === undefined || isNaN(v)) return '';
    return (v >= 0 ? '+' : '') + Number(v).toFixed(1) + '%';
  }
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var WB_KEY = 'anan_wb24_' + (CFG.ticker || 'report').toLowerCase();
  var wbSaved = null;
  try { wbSaved = JSON.parse(localStorage.getItem(WB_KEY) || 'null'); } catch (e) {}

  var state = {
    mode: 'overview',
    ch1Gran: 'annual',
    ch1View: 'margin',
    sf: 'all',
    pillar: 0,
    annualOpen: true,
    sim: {
      principal: (CFG.simDefaults && CFG.simDefaults.principal) || 100000,
      years: (CFG.simDefaults && CFG.simDefaults.years) || 10,
      cagr: (CFG.simDefaults && CFG.simDefaults.cagr) || 12.0,
      boost: CFG.simDefaults && CFG.simDefaults.boost !== undefined ? CFG.simDefaults.boost : true,
      boostRate: (CFG.simDefaults && CFG.simDefaults.boostRate) || 2.0
    },
    wbChecked: (wbSaved && Array.isArray(wbSaved.checked)) ? wbSaved.checked : (CFG.wbPresetChecked || [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]).slice(),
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
    if (A_BY_ID[rec.id]) {
      var idx = rec._idx;
      return idx > 0 ? ANNUALS[idx - 1] : null;
    }
    if (Q_BY_ID[rec.id]) {
      var qi = rec._idx;
      return qi >= 4 ? QUARTERS[qi - 4] : null;
    }
    return null;
  }

  function calcYoY(cur, prev) {
    if (cur === null || cur === undefined || prev === null || prev === undefined || !prev) return null;
    return +(((cur - prev) / Math.abs(prev)) * 100).toFixed(1);
  }

  function fmtYoYArrow(v) {
    if (v === null || v === undefined || isNaN(v)) return '';
    return (v >= 0 ? '▲ +' : '▼ ') + Math.abs(v).toFixed(1) + '% YoY';
  }
  function yoyColor(v, invert) {
    if (v === null || v === undefined) return '#64748b';
    var good = invert ? v <= 0 : v >= 0;
    return good ? '#00897b' : '#d32f2f';
  }

  // Toast / Snackbar
  var toastTimer = null;
  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  // Floating tooltips
  function showTip(e, html) {
    var tip = document.getElementById('chartTooltip');
    if (!tip) return;
    tip.innerHTML = html;
    tip.classList.add('show');
    var x = e.clientX + 14, y = e.clientY + 14;
    if (x + 260 > window.innerWidth) x = e.clientX - 260;
    if (y + 110 > window.innerHeight) y = e.clientY - 100;
    tip.style.left = Math.max(10, x) + 'px';
    tip.style.top = Math.max(10, y) + 'px';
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
      (meta.badge ? '<span class="shc-badge" style="color:' + (meta.color || '#0073E6') + '; border-color:' + (meta.color || '#0073E6') + '44; background:' + (meta.color || '#0073E6') + '14;">' + escHtml(meta.badge) + '</span>' : '') + '</div>' +
      '<div class="shc-val" style="color:' + (meta.color || 'var(--mui-palette-primary-main)') + ';">' + escHtml(meta.val) + '</div>' +
      (meta.sub ? '<div class="shc-sub">' + escHtml(meta.sub) + '</div>' : '') +
      (meta.desc ? '<div class="shc-desc">' + escHtml(meta.desc) + '</div>' : '');
    card.classList.add('show');
    var cw = card.offsetWidth || 290, ch = card.offsetHeight || 130;
    var left = e.clientX + 18, top = e.clientY + 14;
    if (left + cw > window.innerWidth - 14) left = e.clientX - cw - 18;
    if (left < 12) left = 12;
    if (top + ch > window.innerHeight - 14) top = e.clientY - ch - 16;
    if (top < 68) top = 68;
    card.style.left = left + 'px';
    card.style.top = top + 'px';
  }
  function hideSankeyCard() {
    var card = document.getElementById('sankeyHoverCard');
    if (card) card.classList.remove('show');
  }

  /* ========================== CH00: HERO & LEDGER ========================== */
  function renderHeroAndLedger() {
    var rec = getActiveRecord();
    var isOv = state.mode === 'overview';
    var pill = document.getElementById('topActivePill');
    var resetBtn = document.getElementById('btnResetOverview');

    if (pill) {
      pill.textContent = isOv ? ('十年全景 · ' + CFG.shortSpan) : ('当前视角 · ' + rec.id);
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
      if (lhL) lhL.textContent = 'AUDITED LEDGER';
      if (lhR) lhR.textContent = CFG.shortSpan + ' (' + QUARTERS.length + 'Q)';
      if (body) {
        body.innerHTML = (CFG.overviewLedger || []).map(function (r) {
          var dCls = r.deltaType === 'neg' ? 'delta-neg' : 'delta-pos';
          return '<div class="ledger-row' + (r.focal ? ' focal' : '') + '">' +
            '<div><div class="ledger-label">' + escHtml(r.label) + '</div><div class="ledger-sub">' + escHtml(r.sub) + '</div></div>' +
            '<div style="text-align:right;"><div class="ledger-val">' + escHtml(r.val) + '</div>' +
            (r.delta ? '<div class="' + dCls + '" style="margin-top:3px; font-size:11px;">' + escHtml(r.delta) + '</div>' : '') +
            '</div></div>';
        }).join('');
      }
    } else {
      var isA = !!A_BY_ID[rec.id];
      if (eraTag) eraTag.textContent = (isA ? '年度审计 · ' : '单季明细 · ') + rec.id;
      if (endDate) endDate.textContent = '期末截止 ' + (rec.end || '—') + ' · 点击柱体或表格可切换财期';
      if (heroTitle) heroTitle.textContent = rec.tag_zh || (CFG.companyZh + ' · ' + rec.id + ' 财报深度拆解');
      if (heroProse) heroProse.textContent = rec.hl_zh || (rec.id + ' 录得总营收 ' + fmtB(rec.rev) + '，综合毛利率 ' + fmtPct(rec.gm_pct) + '，营业利润 ' + fmtB(rec.op_inc) + '（营利率 ' + fmtPct(rec.opm_pct) + '），归母净利润 ' + fmtB(rec.ni) + '。');
      if (lhL) lhL.textContent = isA ? 'ANNUAL LEDGER' : 'QUARTERLY LEDGER';
      if (lhR) lhR.textContent = rec.id;

      var prev = getPrevRecord(rec);
      var yoyRev = rec.yoy_rev !== undefined && rec.yoy_rev !== null ? rec.yoy_rev : calcYoY(rec.rev, prev && prev.rev);
      var yoyNi = calcYoY(rec.ni, prev && prev.ni);
      var yoyOp = calcYoY(rec.op_inc, prev && prev.op_inc);
      var rows = [
        { label: isA ? '财年总营收 (Revenue)' : '单季总营收 (Revenue)', sub: CFG.seg2Label + ' ' + fmtB(rec.seg2) + '（占 ' + fmtPct(rec.rev ? (rec.seg2 / rec.rev) * 100 : 0, 1) + '）', val: fmtB(rec.rev), delta: yoyRev !== null ? fmtSignedPct(yoyRev) + ' YoY' : '', deltaType: yoyRev !== null && yoyRev < 0 ? 'neg' : 'pos', focal: true },
        { label: '综合毛利润与毛利率', sub: '成本 ' + fmtB(rec.cos), val: fmtPct(rec.gm_pct), delta: fmtB(rec.gm), deltaType: 'pos' },
        { label: '营业利润 (Operating Inc)', sub: 'R&D ' + fmtB(rec.rd) + ' · SG&A ' + fmtB(rec.sga), val: fmtB(rec.op_inc), delta: 'OpM ' + fmtPct(rec.opm_pct) + (yoyOp !== null ? ' · ' + fmtSignedPct(yoyOp) : ''), deltaType: yoyOp !== null && yoyOp < 0 ? 'neg' : 'pos' },
        { label: '归母净利润 (Net Income)', sub: rec.eps != null ? ('稀释 EPS ' + fmtEps(rec.eps)) : 'GAAP 口径', val: fmtB(rec.ni), delta: 'NIM ' + fmtPct(rec.nim_pct) + (yoyNi !== null ? ' · ' + fmtSignedPct(yoyNi) : ''), deltaType: yoyNi !== null && yoyNi < 0 ? 'neg' : 'pos' },
        { label: '自由现金流 (FCF)', sub: (rec.ocf != null ? ('OCF ' + fmtB(rec.ocf)) : '') + (rec.capex != null ? (' · CapEx ' + fmtB(rec.capex)) : ''), val: rec.fcf != null ? fmtB(rec.fcf) : '—', delta: (rec.fcf != null && rec.ni > 0) ? ('转化率 ' + ((rec.fcf / rec.ni) * 100).toFixed(0) + '%') : '', deltaType: rec.fcf != null && rec.fcf < 0 ? 'neg' : 'pos' }
      ];
      if (body) {
        body.innerHTML = rows.map(function (r) {
          var dCls = r.deltaType === 'neg' ? 'delta-neg' : 'delta-pos';
          return '<div class="ledger-row data-swap' + (r.focal ? ' focal' : '') + '">' +
            '<div><div class="ledger-label">' + escHtml(r.label) + '</div><div class="ledger-sub">' + escHtml(r.sub) + '</div></div>' +
            '<div style="text-align:right;"><div class="ledger-val">' + escHtml(r.val) + '</div>' +
            (r.delta ? '<div class="' + dCls + '" style="margin-top:3px; font-size:11px;">' + escHtml(r.delta) + '</div>' : '') +
            '</div></div>';
        }).join('');
      }
    }
  }

  /* ========================== CH01: CHARTS ========================== */
  function buildSmoothSpline(pts) {
    if (!pts.length) return '';
    if (pts.length === 1) return 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i > 0 ? i - 1 : i];
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
      var cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      var cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      var cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      var cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C' + cp1x.toFixed(1) + ',' + cp1y.toFixed(1) + ' ' + cp2x.toFixed(1) + ',' + cp2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d;
  }

  function showMarginPopover(e, rec, isAnnual) {
    var card = document.getElementById('sankeyHoverCard');
    if (!card || !rec) return;
    var opexPct = (rec.gm_pct - rec.opm_pct).toFixed(2);
    var s2Pct = rec.rev ? ((rec.seg2 / rec.rev) * 100).toFixed(1) : '—';
    card.innerHTML =
      '<div class="shc-title" style="font-family:var(--font-mono); font-size:13.5px;">' + escHtml(rec.id) + (rec.end ? (' (' + escHtml(rec.end) + ')') : '') + '</div>' +
      '<div class="shc-bullet-list">' +
        '<div>• 综合毛利率：<strong style="color:#0073E6;">' + fmtPct(rec.gm_pct) + '</strong></div>' +
        '<div>• 营业利润率：<strong style="color:#00897b;">' + fmtPct(rec.opm_pct) + '</strong></div>' +
        '<div>• 归母净利率：<strong style="color:#7C3AED;">' + fmtPct(rec.nim_pct) + '</strong></div>' +
        '<div>• 费用率（毛利−营利）：<strong>' + opexPct + '%</strong></div>' +
        '<div>• ' + escHtml(CFG.seg2Label) + '占比：<strong>' + s2Pct + '%</strong></div>' +
      '</div>' +
      '<div class="shc-foot-note">' + (isAnnual ? '点击节点切换至该财年完整年报' : '点击节点切换至该财季全景明细') + '</div>';
    card.classList.add('show');
    var cw = card.offsetWidth || 280, ch = card.offsetHeight || 148;
    var left = e.clientX + 18, top = e.clientY + 14;
    if (left + cw > window.innerWidth - 14) left = e.clientX - cw - 18;
    if (left < 12) left = 12;
    if (top + ch > window.innerHeight - 14) top = e.clientY - ch - 16;
    if (top < 68) top = 68;
    card.style.left = left + 'px';
    card.style.top = top + 'px';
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

  function renderCh1Chart() {
    var grp = document.getElementById('ch1GranGroup');
    if (grp) {
      grp.querySelectorAll('[data-gran]').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-gran') === state.ch1Gran);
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
      if (it.half) return String(it.fy).slice(2) + it.half;
      if (it.q) return String(it.fy).slice(2) + (String(it.q).charAt(0) === 'H' ? it.q : ('Q' + it.q));
      return String(it.id || '');
    }

    var rangeLabel = isAnnual
      ? (FIRST_ANNUAL.id + ' – ' + LATEST_ANNUAL.id + ' 年度')
      : (items.length ? (items[0].id + ' – ' + items[items.length - 1].id + ' 季度') : '季度走势');

    var activeQ = Q_BY_ID[state.mode] ? state.mode : null;
    var activeFy = A_BY_ID[state.mode] ? A_BY_ID[state.mode].fy : null;
    var noteEl = document.getElementById('ch1Note');
    var el = document.getElementById('ch1Chart');
    if (!el || !items.length) return;

    if (state.ch1View === 'rev') {
      var W = isMobile
        ? (isAnnual ? Math.max(680, items.length * 64 + 84) : Math.max(960, items.length * 52 + 84))
        : 1100;
      var H = isMobile ? 310 : 296;
      var pad = isMobile ? { t: 32, r: 20, b: 42, l: 64 } : { t: 26, r: 22, b: 36, l: 64 };
      var fsY = isMobile ? '12' : '11';
      var fsVal = isMobile ? '12' : '11';
      var fsX = isMobile ? (isAnnual ? '12.5' : '11.5') : (isAnnual ? '11.5' : '10.5');
      var svgStyle = isMobile ? (' style="width:' + W + 'px;min-width:' + W + 'px;height:auto;"') : '';
      var cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
      var maxRaw = Math.max.apply(null, items.map(function (x) { return Math.max(0, x.rev || 0); }));
      var maxV = niceMax(maxRaw * 1.12);
      var ticks = [0, maxV * 0.25, maxV * 0.5, maxV * 0.75, maxV];

      document.getElementById('ch1Title').textContent = rangeLabel + '营收结构（' + CFG.seg1Label + ' vs ' + CFG.seg2Label + '）';
      if (noteEl) noteEl.textContent = 'MUI 蓝 = ' + CFG.seg1Label + ' · 翡翠青 = ' + CFG.seg2Label + ' · 单位：' + (CFG.unitLabel || (CUR + 'B / M')) + ' · 点击柱体切换财期';

      var svg = '<div class="ch1-svg-scroll"><svg viewBox="0 0 ' + W + ' ' + H + '"' + svgStyle + ' role="img" aria-label="营收结构趋势图">';
      ticks.forEach(function (v) {
        var y = pad.t + ch - (v / maxV) * ch;
        svg += '<line x1="' + pad.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + y.toFixed(1) + '" stroke="rgba(100,116,139,0.18)" stroke-dasharray="' + (v === 0 ? '' : '3,3') + '" />';
        svg += '<text x="' + (pad.l - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="' + fsY + '" font-family="IBM Plex Mono,ui-monospace,monospace" fill="#64748b">' + fmtB1(v) + '</text>';
      });

      var step = cw / items.length;
      var bw = isAnnual ? Math.min(isMobile ? 42 : 54, step * 0.56) : Math.min(32, Math.max(12, step - 10));
      items.forEach(function (it, i) {
        var cx = pad.l + i * step + step / 2;
        var x = cx - bw / 2;
        var revPos = Math.max(0, it.rev || 0);
        var s2 = Math.max(0, Math.min(revPos, it.seg2 || 0));
        var hTot = (revPos / maxV) * ch;
        var h2 = (s2 / maxV) * ch;
        var h1 = Math.max(0, hTot - h2);
        var y2 = pad.t + ch - hTot;
        var y1 = y2 + h2;
        var isSel = isAnnual
          ? (state.mode === it.id || (activeFy === it.fy && !it.is_ttm) || (activeQ && Q_BY_ID[activeQ].fy === it.fy && !it.is_ttm))
          : (activeQ === it.id || activeFy === it.fy);
        var op = (!activeQ && !activeFy && state.mode === 'overview') ? 1 : (isSel ? 1 : 0.34);
        if (isSel) svg += '<rect x="' + (x - 4) + '" y="' + pad.t + '" width="' + (bw + 8) + '" height="' + ch + '" fill="rgba(25,118,210,0.09)" rx="4" />';
        var delayMs = Math.min(i * 20, 400);
        svg += '<g class="q-bar" data-id="' + escHtml(it.id) + '" data-kind="' + (isAnnual ? 'annual' : 'quarter') + '" style="cursor:pointer; opacity:' + op + ';">';
        svg += '<g class="q-bar-anim" style="--bar-delay:' + delayMs + 'ms;">';
        svg += '<rect x="' + x.toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h1.toFixed(1) + '" fill="#1976d2" />';
        if (h2 > 0.5) svg += '<rect x="' + x.toFixed(1) + '" y="' + y2.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h2.toFixed(1) + '" fill="#00897b" rx="2" />';
        if (isAnnual) {
          svg += '<text x="' + cx.toFixed(1) + '" y="' + (y2 - (isMobile ? 8 : 6)).toFixed(1) + '" text-anchor="middle" font-size="' + fsVal + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="600" fill="#1976d2">' + fmtB1(it.rev) + '</text>';
        }
        svg += '</g></g>';
        var xLbl = fmtPeriodX(it, isAnnual);
        svg += '<text x="' + cx.toFixed(1) + '" y="' + (H - (isMobile ? 14 : 12)) + '" text-anchor="middle" font-size="' + fsX + '" font-family="IBM Plex Mono,ui-monospace,monospace" fill="' + (isAnnual || it.q === 1 ? '#1976d2' : '#64748b') + '" font-weight="' + (isAnnual || it.q === 1 ? '600' : '400') + '">' + escHtml(xLbl) + '</text>';
      });
      svg += '</svg></div>';
      el.innerHTML = svg;
      el.querySelectorAll('.q-bar').forEach(function (node) {
        var id = node.getAttribute('data-id');
        var kind = node.getAttribute('data-kind');
        var rec = kind === 'annual' ? A_BY_ID[id] : Q_BY_ID[id];
        if (!rec) return;
        node.addEventListener('mousemove', function (e) {
          showTip(e, '<strong>' + escHtml(rec.id) + '</strong>' + (rec.end ? (' (' + escHtml(rec.end) + ')') : '') + '<br>总营收: ' + fmtB(rec.rev) + ' · ' + escHtml(CFG.seg2Label) + ': ' + fmtB(rec.seg2) + '<br>毛利率: ' + fmtPct(rec.gm_pct) + ' · 营利率: ' + fmtPct(rec.opm_pct));
        });
        node.addEventListener('mouseleave', hideTip);
        node.addEventListener('click', function () { setMode(state.mode === rec.id ? 'overview' : rec.id); });
      });
    } else {
      // Smooth 3-Curve Spline Area Chart (null- & outlier-safe)
      var activeRec = getActiveRecord();
      var hlLabel = state.mode === 'overview' ? '' : (' · 高亮 ' + state.mode);
      document.getElementById('ch1Title').textContent = rangeLabel + '毛利率、营业利润率与净利率走势 (%)' + hlLabel;
      if (noteEl) {
        noteEl.textContent = (state.mode === 'overview' ? LATEST_ANNUAL.id : state.mode) +
          '：毛利率 ' + fmtPct(activeRec.gm_pct) + ' · 营业利润率 ' + fmtPct(activeRec.opm_pct) +
          ' · 净利率 ' + fmtPct(activeRec.nim_pct) + ' · 悬停或点击任意节点切换财期';
      }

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
      var rawMin = Math.min.apply(null, vals);
      var rawMax = Math.max.apply(null, vals);
      var minP = Math.floor((rawMin - 6) / 10) * 10;
      var maxP = Math.ceil((rawMax + 7) / 10) * 10;
      if (maxP - minP < 30) { maxP = minP + 40; }

      var W = isMobile
        ? (isAnnual ? Math.max(680, items.length * 64 + 84) : Math.max(960, items.length * 52 + 84))
        : 1100;
      var H = isMobile ? 336 : 356;
      var pad = isMobile ? { t: 34, r: 24, b: 46, l: 50 } : { t: 28, r: 34, b: 54, l: 54 };
      var fsY = isMobile ? '12' : '11';
      var fsMs = isMobile ? '12' : '11';
      var msW = isMobile ? 116 : 102;
      var msH = isMobile ? 24 : 21;
      var fsPlain = isMobile ? '12.5' : '10.5';
      var fsPill = isMobile ? '12' : '10.5';
      var pillW = isMobile ? 62 : 54;
      var pillH = isMobile ? 22 : 19;
      var fsX = isMobile ? (isAnnual ? '12.5' : '11.5') : (isAnnual ? '11.5' : '10.5');
      var dotR = isMobile ? 4.4 : 3.8;
      var swGm = isMobile ? 2.8 : 2.5;
      var swOp = isMobile ? 2.6 : 2.3;
      var swNi = isMobile ? 2.4 : 2.2;
      var svgStyle = isMobile ? (' style="width:' + W + 'px;min-width:' + W + 'px;height:auto;"') : '';

      var cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
      var baseY = pad.t + ch;
      var gmColor = '#0073E6', opmColor = '#00897B', nimColor = '#7C3AED', msColor = '#B45309';
      var milestone = CFG.marginMilestone != null ? CFG.marginMilestone : 50;

      var svg = '<div class="ch1-svg-scroll"><svg viewBox="0 0 ' + W + ' ' + H + '"' + svgStyle + ' role="img" aria-label="毛利率、营业利润率与净利率折线面积图">';
      svg += '<defs>' +
        '<linearGradient id="gmAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + gmColor + '" stop-opacity="0.16" /><stop offset="100%" stop-color="' + gmColor + '" stop-opacity="0.01" /></linearGradient>' +
        '<linearGradient id="opmAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + opmColor + '" stop-opacity="0.12" /><stop offset="100%" stop-color="' + opmColor + '" stop-opacity="0.01" /></linearGradient>' +
        '<linearGradient id="nimAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + nimColor + '" stop-opacity="0.14" /><stop offset="100%" stop-color="' + nimColor + '" stop-opacity="0.01" /></linearGradient>' +
      '</defs>';

      var spanP = maxP - minP;
      var stepP = spanP > 110 ? 20 : spanP > 65 ? 10 : 5;
      for (var v = minP; v <= maxP; v += stepP) {
        var y = pad.t + ch - ((v - minP) / spanP) * ch;
        if (v === milestone && milestone > minP && milestone < maxP) {
          var msRectY = y - msH - 4;
          svg += '<line x1="' + pad.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + y.toFixed(1) + '" stroke="' + msColor + '" stroke-width="1.35" stroke-dasharray="5,4" />';
          svg += '<rect x="' + (pad.l + 10) + '" y="' + msRectY.toFixed(1) + '" width="' + msW + '" height="' + msH + '" rx="6" fill="var(--mui-palette-bg-paper)" stroke="' + msColor + '" stroke-width="1.15" />';
          svg += '<text x="' + (pad.l + 10 + msW / 2) + '" y="' + (msRectY + msH / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="' + fsMs + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="700" fill="' + msColor + '">' + milestone + '.0% 里程碑</text>';
        } else {
          svg += '<line x1="' + pad.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + y.toFixed(1) + '" stroke="' + (v === 0 ? 'rgba(100,116,139,0.38)' : 'rgba(100,116,139,0.16)') + '" />';
        }
        svg += '<text x="' + (pad.l - 9) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="' + fsY + '" font-family="IBM Plex Mono,ui-monospace,monospace" fill="' + (v === milestone ? msColor : '#64748b') + '" font-weight="' + (v === milestone ? '700' : '400') + '">' + v + '%</text>';
      }

      var xInset = isAnnual ? (isMobile ? 32 : 44) : 24;
      var innerW = cw - xInset * 2;
      var stepX = innerW / Math.max(1, items.length - 1);
      var gmPts = [], opmPts = [], nimPts = [];
      var xs = [];

      items.forEach(function (it, i) {
        var x = items.length === 1 ? (pad.l + cw / 2) : (pad.l + xInset + i * stepX);
        xs.push(x);
        if (it.gm_pct != null && isFinite(it.gm_pct)) gmPts.push([x, pad.t + ch - ((clampVal(it.gm_pct) - minP) / spanP) * ch]);
        if (it.opm_pct != null && isFinite(it.opm_pct)) opmPts.push([x, pad.t + ch - ((clampVal(it.opm_pct) - minP) / spanP) * ch]);
        if (it.nim_pct != null && isFinite(it.nim_pct)) nimPts.push([x, pad.t + ch - ((clampVal(it.nim_pct) - minP) / spanP) * ch]);
      });

      var gmCurve = gmPts.length >= 2 ? buildSmoothSpline(gmPts) : '';
      var opmCurve = opmPts.length >= 2 ? buildSmoothSpline(opmPts) : '';
      var nimCurve = nimPts.length >= 2 ? buildSmoothSpline(nimPts) : '';
      if (gmCurve) svg += '<path class="area-fill-anim" d="' + gmCurve + ' L' + gmPts[gmPts.length - 1][0].toFixed(1) + ',' + baseY.toFixed(1) + ' L' + gmPts[0][0].toFixed(1) + ',' + baseY.toFixed(1) + ' Z" fill="url(#gmAreaGrad)" />';
      if (opmCurve) svg += '<path class="area-fill-anim" d="' + opmCurve + ' L' + opmPts[opmPts.length - 1][0].toFixed(1) + ',' + baseY.toFixed(1) + ' L' + opmPts[0][0].toFixed(1) + ',' + baseY.toFixed(1) + ' Z" fill="url(#opmAreaGrad)" />';
      if (nimCurve) svg += '<path class="area-fill-anim" d="' + nimCurve + ' L' + nimPts[nimPts.length - 1][0].toFixed(1) + ',' + baseY.toFixed(1) + ' L' + nimPts[0][0].toFixed(1) + ',' + baseY.toFixed(1) + ' Z" fill="url(#nimAreaGrad)" />';

      var bandW = isAnnual ? Math.min(68, stepX * 0.68) : Math.min(42, stepX * 0.8);
      var colsSvg = '', dotsSvg = '';
      items.forEach(function (it, i) {
        var x = xs[i];
        var okGm = it.gm_pct != null && isFinite(it.gm_pct);
        var okOp = it.opm_pct != null && isFinite(it.opm_pct);
        var okNi = it.nim_pct != null && isFinite(it.nim_pct);
        var yGm = okGm ? (pad.t + ch - ((clampVal(it.gm_pct) - minP) / spanP) * ch) : null;
        var yOp = okOp ? (pad.t + ch - ((clampVal(it.opm_pct) - minP) / spanP) * ch) : null;
        var yNi = okNi ? (pad.t + ch - ((clampVal(it.nim_pct) - minP) / spanP) * ch) : null;
        var isSel = isAnnual
          ? (state.mode === it.id || (activeFy === it.fy && !it.is_ttm))
          : (activeQ === it.id);
        var cls = 'margin-col' + (isSel ? ' is-selected' : '');
        var showPlain = isAnnual || (i % 2 === 0);
        var xLbl = fmtPeriodX(it, isAnnual);

        colsSvg += '<g class="' + cls + '" data-idx="' + i + '" data-id="' + escHtml(it.id) + '" data-kind="' + (isAnnual ? 'annual' : 'quarter') + '" style="cursor:pointer;">' +
          '<g class="m-hover-layer">' +
            '<rect x="' + (x - bandW / 2).toFixed(1) + '" y="' + pad.t + '" width="' + bandW.toFixed(1) + '" height="' + ch + '" rx="8" fill="rgba(0,115,230,0.08)" />' +
            '<line x1="' + x.toFixed(1) + '" y1="' + pad.t + '" x2="' + x.toFixed(1) + '" y2="' + baseY + '" stroke="rgba(0,115,230,0.34)" stroke-width="1.15" stroke-dasharray="3,3" />' +
          '</g></g>';

        var hoverPills = '';
        var pillHalf = pillW / 2;
        var pillTextOff = pillH / 2 + 4;
        if (okGm) {
          var gmPillY = Math.max(pad.t + 2, yGm - pillH - 10);
          hoverPills += '<circle cx="' + x.toFixed(1) + '" cy="' + yGm.toFixed(1) + '" r="8.5" fill="rgba(0,115,230,0.20)" />' +
            '<rect x="' + (x - pillHalf).toFixed(1) + '" y="' + gmPillY.toFixed(1) + '" width="' + pillW + '" height="' + pillH + '" rx="5.5" fill="' + gmColor + '" />' +
            '<text x="' + x.toFixed(1) + '" y="' + (gmPillY + pillTextOff).toFixed(1) + '" text-anchor="middle" font-size="' + fsPill + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="700" fill="#fff">' + it.gm_pct.toFixed(1) + '%</text>';
        }
        if (okOp) {
          var opPillY = okGm ? Math.max(yGm + 8, yOp - pillH - 9) : Math.max(pad.t + 2, yOp - pillH - 10);
          hoverPills += '<circle cx="' + x.toFixed(1) + '" cy="' + yOp.toFixed(1) + '" r="8.5" fill="rgba(0,137,123,0.20)" />' +
            '<rect x="' + (x - pillHalf).toFixed(1) + '" y="' + opPillY.toFixed(1) + '" width="' + pillW + '" height="' + pillH + '" rx="5.5" fill="' + opmColor + '" />' +
            '<text x="' + x.toFixed(1) + '" y="' + (opPillY + pillTextOff).toFixed(1) + '" text-anchor="middle" font-size="' + fsPill + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="700" fill="#fff">' + it.opm_pct.toFixed(1) + '%</text>';
        }
        if (okNi) {
          var niPillY = Math.min(baseY - pillH - 4, yNi + 10);
          hoverPills += '<circle cx="' + x.toFixed(1) + '" cy="' + yNi.toFixed(1) + '" r="8.5" fill="rgba(124,58,237,0.20)" />' +
            '<rect x="' + (x - pillHalf).toFixed(1) + '" y="' + niPillY.toFixed(1) + '" width="' + pillW + '" height="' + pillH + '" rx="5.5" fill="' + nimColor + '" />' +
            '<text x="' + x.toFixed(1) + '" y="' + (niPillY + pillTextOff).toFixed(1) + '" text-anchor="middle" font-size="' + fsPill + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="700" fill="#fff">' + it.nim_pct.toFixed(1) + '%</text>';
        }
        var topY = okGm ? yGm : (okOp ? yOp : yNi);
        var topVal = okGm ? it.gm_pct : (okOp ? it.opm_pct : it.nim_pct);
        var topClr = okGm ? gmColor : (okOp ? opmColor : nimColor);

        dotsSvg += '<g class="' + cls + '" data-idx="' + i + '" data-id="' + escHtml(it.id) + '" data-kind="' + (isAnnual ? 'annual' : 'quarter') + '" style="cursor:pointer;">' +
          '<g class="m-hover-layer">' + hoverPills + '</g>' +
          (okGm ? '<circle cx="' + x.toFixed(1) + '" cy="' + yGm.toFixed(1) + '" r="' + dotR + '" fill="#fff" stroke="' + gmColor + '" stroke-width="2.2" />' : '') +
          (okOp ? '<circle cx="' + x.toFixed(1) + '" cy="' + yOp.toFixed(1) + '" r="' + dotR + '" fill="#fff" stroke="' + opmColor + '" stroke-width="2.2" />' : '') +
          (okNi ? '<circle cx="' + x.toFixed(1) + '" cy="' + yNi.toFixed(1) + '" r="' + dotR + '" fill="#fff" stroke="' + nimColor + '" stroke-width="2.2" />' : '') +
          (showPlain && topY != null ? '<text class="m-plain-lbl" x="' + x.toFixed(1) + '" y="' + (topY - (isMobile ? 12 : 10)).toFixed(1) + '" text-anchor="middle" font-size="' + fsPlain + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="700" fill="' + topClr + '">' + topVal.toFixed(1) + '%</text>' : '') +
          '<rect x="' + (x - bandW / 2).toFixed(1) + '" y="' + pad.t + '" width="' + bandW.toFixed(1) + '" height="' + (ch + 32) + '" fill="transparent" />' +
          '<text x="' + x.toFixed(1) + '" y="' + (baseY + (isMobile ? 24 : 20)) + '" text-anchor="middle" font-size="' + fsX + '" font-family="IBM Plex Mono,ui-monospace,monospace" fill="' + (isSel ? gmColor : '#64748b') + '" font-weight="' + (isSel ? '700' : '500') + '">' + escHtml(xLbl) + '</text>' +
        '</g>';
      });

      svg += colsSvg;
      if (gmCurve) svg += '<path d="' + gmCurve + '" fill="none" stroke="' + gmColor + '" stroke-width="' + swGm + '" stroke-linecap="round" />';
      if (opmCurve) svg += '<path d="' + opmCurve + '" fill="none" stroke="' + opmColor + '" stroke-width="' + swOp + '" stroke-linecap="round" />';
      if (nimCurve) svg += '<path d="' + nimCurve + '" fill="none" stroke="' + nimColor + '" stroke-width="' + swNi + '" stroke-linecap="round" stroke-dasharray="6,4" />';
      svg += dotsSvg + '</svg></div>';
      svg += '<div class="margin-legend-row">' +
        (hasGm ? '<span class="margin-legend-chip"><span class="margin-legend-dot" style="background:' + gmColor + ';"></span>综合毛利率 (GM%)</span>' : '') +
        (hasOp ? '<span class="margin-legend-chip"><span class="margin-legend-dot" style="background:' + opmColor + ';"></span>营业利润率 (OpM%)</span>' : '') +
        (hasNi ? '<span class="margin-legend-chip"><span class="margin-legend-dot" style="background:' + nimColor + ';"></span>归母净利率 (NIM%)</span>' : '') +
      '</div>';

      el.innerHTML = svg;
      el.querySelectorAll('.margin-col').forEach(function (g) {
        var idx = +g.getAttribute('data-idx');
        var rec = items[idx];
        g.addEventListener('mouseenter', function (e) {
          el.querySelectorAll('.margin-col[data-idx="' + idx + '"]').forEach(function (n) { n.classList.add('is-hovered'); });
          showMarginPopover(e, rec, isAnnual);
        });
        g.addEventListener('mousemove', function (e) { showMarginPopover(e, rec, isAnnual); });
        g.addEventListener('mouseleave', function () {
          el.querySelectorAll('.margin-col[data-idx="' + idx + '"]').forEach(function (n) { n.classList.remove('is-hovered'); });
          hideSankeyCard();
        });
        g.addEventListener('click', function () {
          hideSankeyCard();
          setMode(state.mode === rec.id ? 'overview' : rec.id);
        });
      });
    }
  }

  /* ========================== CH01: 4 BREAKDOWNS ========================== */
  function renderBreakdowns() {
    var rec = getActiveRecord();
    var label = state.mode === 'overview' ? LATEST_ANNUAL.id : rec.id;

    // 1. P&L
    var bdPnl = document.getElementById('bdPnl');
    if (bdPnl) {
      var pnlRows = [
        ['总营收', fmtB(rec.rev)],
        ['营业成本', fmtB(rec.cos)],
        ['综合毛利', fmtB(rec.gm) + ' (' + fmtPct(rec.gm_pct, 1) + ')'],
        ['研发费用', rec.rd != null ? fmtB(rec.rd) : '—'],
        ['销管费用', rec.sga != null ? fmtB(rec.sga) : '—'],
        ['营业利润', fmtB(rec.op_inc) + ' (' + fmtPct(rec.opm_pct, 1) + ')'],
        ['归母净利', fmtB(rec.ni) + ' (' + fmtPct(rec.nim_pct, 1) + ')']
      ];
      bdPnl.innerHTML = '<h3 class="bd-title">利润表结构 <span>' + escHtml(label) + '</span></h3>' +
        pnlRows.map(function (r) {
          return '<div class="kv-row"><span class="kv-k">' + escHtml(r[0]) + '</span><span class="kv-v">' + escHtml(r[1]) + '</span></div>';
        }).join('');
    }

    // Shared accounting-grade mix renderer (always anchored to total revenue/base)
    function buildMixHtml(title, keys, fallbackList, baseVal, remainderLabel) {
      var rawItems = (keys || []).map(function (sk) {
        return { key: sk.key, name: sk.label, val: rec[sk.key], color: sk.color || '#1976d2' };
      }).filter(function (s) { return typeof s.val === 'number' && isFinite(s.val) && s.val !== 0; });

      var pos = rawItems.filter(function (s) { return s.val > 0; });
      var neg = rawItems.filter(function (s) { return s.val < 0; });

      if (!pos.length && fallbackList) {
        pos = fallbackList.filter(function (s) { return typeof s.val === 'number' && isFinite(s.val) && s.val > 0; });
        neg = [];
      }
      if (!pos.length) return null;

      var posSum = pos.reduce(function (a, b) { return a + b.val; }, 0);
      var negSum = neg.reduce(function (a, b) { return a + b.val; }, 0);
      var netSum = posSum + negSum;
      var denom = (typeof baseVal === 'number' && isFinite(baseVal) && baseVal > 0) ? baseVal : (posSum || 1);

      // If net sum of reported components is materially below total revenue/base (>1.5%), show explicit residual
      if (denom > 0 && netSum < denom * 0.985) {
        var gap = denom - netSum;
        if (gap > denom * 0.015) {
          pos.push({ key: '_rest', name: remainderLabel, val: gap, color: '#94a3b8' });
          posSum += gap;
          netSum += gap;
        }
      }

      var barDenom = Math.max(denom, posSum, 1);
      var html = '<h3 class="bd-title">' + escHtml(title) + ' <span>' + escHtml(label) + '</span></h3>';
      html += pos.map(function (s) {
        var pctVal = (s.val / denom) * 100;
        var barW = Math.max(0.5, Math.min(100, (s.val / barDenom) * 100));
        return '<div style="margin-bottom:10px;">' +
          '<div class="kv-row" style="border:none; padding:2px 0;"><span class="kv-k">' + escHtml(s.name) + '</span><span class="kv-v">' + fmtB(s.val) + ' <span style="color:var(--color-muted); font-weight:500;">(' + pctVal.toFixed(1) + '%)</span></span></div>' +
          '<div class="mix-bar"><div class="mix-fill" style="width:' + barW.toFixed(1) + '%; background:' + s.color + ';"></div></div>' +
        '</div>';
      }).join('');

      if (neg.length) {
        html += neg.map(function (s) {
          var pctVal = (s.val / denom) * 100;
          return '<div class="kv-row" style="border-top:1px dashed var(--color-line); margin-top:4px; padding-top:6px;">' +
            '<span class="kv-k">' + escHtml(s.name) + '</span>' +
            '<span class="kv-v" style="color:var(--color-muted);">' + fmtB(s.val) + ' (' + pctVal.toFixed(1) + '%)</span>' +
          '</div>';
        }).join('');
      }
      return html;
    }

    // 2. Revenue Segments / Products
    var bdProd = document.getElementById('bdProducts');
    if (bdProd) {
      var segFallback = [
        { name: CFG.seg1Label, val: rec.seg1, color: '#1976d2' },
        { name: CFG.seg2Label, val: rec.seg2, color: '#00897b' }
      ];
      var segHtml = buildMixHtml(
        CFG.bd2Title || '核心业务板块拆解',
        CFG.segmentKeys,
        segFallback,
        rec.rev,
        '其他业务与未分配'
      );
      if (segHtml) bdProd.innerHTML = segHtml;
    }

    // 3. Regions or Secondary Metrics
    var bdReg = document.getElementById('bdRegions');
    if (bdReg) {
      var regTitle = CFG.bd3Title || '区域与结构分布';
      var regRemLabel = /终端|业务线|事业部|订阅|产品与服务/.test(regTitle) ? '其他与未分配' : '其他地区';
      var regBase = (CFG.bd3Base && typeof rec[CFG.bd3Base] === 'number' && rec[CFG.bd3Base] > 0) ? rec[CFG.bd3Base] : rec.rev;
      var regHtml = buildMixHtml(
        regTitle,
        CFG.regionKeys,
        null,
        regBase,
        regRemLabel
      );
      if (regHtml) {
        bdReg.innerHTML = regHtml;
      } else {
        var extraRows = [
          ['毛利率 GM%', fmtPct(rec.gm_pct)],
          ['营利率 OpM%', fmtPct(rec.opm_pct)],
          ['净利率 NIM%', fmtPct(rec.nim_pct)],
          ['研发率 R&D%', rec.rev && rec.rd != null ? fmtPct((rec.rd / rec.rev) * 100) : '—'],
          ['稀释 EPS', fmtEps(rec.eps)]
        ];
        var fallbackTitle = (CFG.bd3Title && !/地理|区域|渠道|市场/.test(CFG.bd3Title)) ? CFG.bd3Title : '关键盈利与效率指标';
        bdReg.innerHTML = '<h3 class="bd-title">' + escHtml(fallbackTitle) + ' <span>' + escHtml(label) + '</span></h3>' +
          extraRows.map(function (r) {
            return '<div class="kv-row"><span class="kv-k">' + escHtml(r[0]) + '</span><span class="kv-v">' + escHtml(r[1]) + '</span></div>';
          }).join('');
      }
    }

    // 4. Cash Flow & Capital Return
    var bdCash = document.getElementById('bdCash');
    if (bdCash) {
      var cashRows = [
        ['经营现金流 OCF', rec.ocf != null ? fmtB(rec.ocf) : '—'],
        ['资本开支 CapEx', rec.capex != null ? fmtB(rec.capex) : '—'],
        ['自由现金流 FCF', rec.fcf != null ? fmtB(rec.fcf) : '—'],
        ['FCF 转化率', (rec.fcf != null && rec.ni > 0) ? ((rec.fcf / rec.ni) * 100).toFixed(1) + '%' : '—'],
        ['股票回购', rec.buy != null ? fmtB(rec.buy) : '—'],
        ['现金派息', rec.div != null ? fmtB(rec.div) : '—']
      ];
      bdCash.innerHTML = '<h3 class="bd-title">现金流与资本配置 <span>' + escHtml(label) + '</span></h3>' +
        cashRows.map(function (r) {
          return '<div class="kv-row"><span class="kv-k">' + escHtml(r[0]) + '</span><span class="kv-v">' + escHtml(r[1]) + '</span></div>';
        }).join('');
    }
  }

  /* ========================== CH01: 5-STAGE SANKEY ========================== */
  function renderSankey() {
    var container = document.getElementById('sankeyContainer');
    if (!container) return;
    var d = getActiveRecord();
    var prev = getPrevRecord(d);
    var label = state.mode === 'overview' ? LATEST_ANNUAL.id : d.id;

    var titleEl = document.getElementById('sankeyTitle');
    var revPill = document.getElementById('sankeyRevPill');
    var badgesEl = document.getElementById('sankeyBadges');
    var hintEl = document.getElementById('sankeyHint');

    if (titleEl) titleEl.textContent = '收入细分与利润流向拆解（' + label + '）';
    if (revPill) revPill.textContent = '总营收 ' + fmtB(d.rev);
    if (badgesEl) badgesEl.textContent = '毛利率 ' + fmtPct(d.gm_pct) + ' · 营利率 ' + fmtPct(d.opm_pct) + ' · 净利率 ' + fmtPct(d.nim_pct);

    var hasNegElim = (CFG.segmentKeys || []).some(function (sk) { return typeof d[sk.key] === 'number' && d[sk.key] < 0; });
    var streams = (CFG.segmentKeys || []).map(function (sk) {
      return { id: 's_' + sk.key, label: sk.label, val: d[sk.key] || 0, prevVal: prev ? prev[sk.key] : null, color: sk.color || '#1976d2' };
    }).filter(function (s) { return s.val > 0; });

    if (streams.length < 2) {
      streams = [
        { id: 's_1', label: CFG.seg1Label, val: Math.max(0, d.seg1 || (d.rev - (d.seg2 || 0))), prevVal: prev ? prev.seg1 : null, color: '#1976d2' },
        { id: 's_2', label: CFG.seg2Label, val: Math.max(0, d.seg2 || 0), prevVal: prev ? prev.seg2 : null, color: '#00897b' }
      ].filter(function (s) { return s.val > 0; });
    }
    var sumStreams = streams.reduce(function (a, b) { return a + b.val; }, 0);
    if (!hasNegElim && d.rev > 0 && sumStreams > 0 && sumStreams < d.rev * 0.985) {
      var gapS = d.rev - sumStreams;
      streams.push({ id: 's_other', label: '其他业务', val: gapS, prevVal: null, color: '#94a3b8' });
      sumStreams += gapS;
    }
    sumStreams = sumStreams || d.rev || 1;
    var rev = Math.max(1, d.rev || sumStreams);
    var rawGm = d.gm != null ? d.gm : (d.gm_pct != null ? (rev * d.gm_pct / 100) : (d.op_inc != null ? Math.max(0, d.op_inc) + Math.max(0, (d.rd || 0) + (d.sga || 0)) : rev * 0.5));
    var gm = Math.max(0, Math.min(rev, rawGm));
    var gmPctDisp = d.gm_pct != null ? d.gm_pct : +((gm / rev) * 100).toFixed(1);
    var cos = Math.max(0, d.cos != null ? d.cos : Math.max(0, rev - gm));
    var cosPctDisp = Math.max(0, 100 - gmPctDisp);
    var rawOp = d.op_inc != null ? d.op_inc : 0;
    var opInc = Math.max(0, rawOp);
    var rd = Math.max(0, d.rd || 0);
    var sga = Math.max(0, d.sga || 0);
    var opex = Math.max(0, (rd + sga) > 0 ? (rd + sga) : Math.max(0, gm - opInc));
    if (rd + sga === 0 && opex > 0) { rd = opex * 0.45; sga = opex * 0.55; }
    var rawNi = d.ni != null ? d.ni : 0;
    var ni = Math.max(0, rawNi);
    var taxOther = Math.max(0, opInc - ni);

    var W = 1160, H = 410;
    var scale = 250 / rev;
    var x1 = 215, w1 = 16;
    var x2 = 390, w2 = 18;
    var x3 = 575, w3 = 18;
    var x4 = 765, w4 = 18;
    var x5 = 955, w5 = 16;

    var paths = '', nodes = '';
    var flowMeta = [], nodeMeta = {};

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

    // Stage 2: Total Revenue
    var revH = Math.max(120, rev * scale);
    var revY = (H - revH) / 2;
    var yoyRev = calcYoY(d.rev, prev && prev.rev);
    nodeMeta.rev = { title: '总营收 (Total Revenue)', badge: '100%', val: fmtB(rev), sub: yoyRev !== null ? fmtYoYArrow(yoyRev) : label, color: '#1976d2', desc: '全业务合并营业收入总额。' };
    nodes += '<g class="sankey-node" data-node="rev">' +
      '<rect x="' + x2 + '" y="' + revY.toFixed(1) + '" width="' + w2 + '" height="' + revH.toFixed(1) + '" rx="3" fill="#1976d2" />' +
      '<text x="' + (x2 + w2 / 2) + '" y="' + (revY - 12).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1976d2">总营收 ' + fmtB(rev) + '</text>' +
      '</g>';

    // Stage 1: Revenue Streams
    var gap1 = 14;
    var totH1 = streams.reduce(function (a, s) { return a + Math.max(18, (s.val / sumStreams) * revH); }, 0) + gap1 * (streams.length - 1);
    var curY1 = Math.max(24, (H - totH1) / 2);
    var curRevOff = revY;

    streams.forEach(function (s) {
      var h = Math.max(18, (s.val / sumStreams) * revH);
      var dstH = Math.max(4, (s.val / sumStreams) * revH);
      var share = ((s.val / sumStreams) * 100).toFixed(1) + '%';
      var yoyS = calcYoY(s.val, s.prevVal);
      nodeMeta[s.id] = { title: s.label, badge: share, val: fmtB(s.val), sub: '占总营收 ' + share + (yoyS !== null ? ' · ' + fmtYoYArrow(yoyS) : ''), color: s.color, desc: s.label + ' 业务贡献收入 ' + fmtB(s.val) + '。' };
      paths += addRibbon(s.id, 'rev', x1 + w1, curY1, h, x2, curRevOff, dstH, s.color, 0.24, { title: s.label + ' → 总营收', badge: share, val: fmtB(s.val), sub: '占比 ' + share, color: s.color, desc: s.label + ' 汇入总营收池。' });
      nodes += '<g class="sankey-node" data-node="' + s.id + '">' +
        '<rect x="' + x1 + '" y="' + curY1.toFixed(1) + '" width="' + w1 + '" height="' + h.toFixed(1) + '" rx="3" fill="' + s.color + '" />' +
        '<text x="' + (x1 - 10) + '" y="' + (curY1 + h / 2 - 2).toFixed(1) + '" text-anchor="end" font-size="12" font-weight="700" fill="#1976d2">' + escHtml(s.label) + '</text>' +
        '<text x="' + (x1 - 10) + '" y="' + (curY1 + h / 2 + 13).toFixed(1) + '" text-anchor="end" font-size="10.5" font-family="IBM Plex Mono,ui-monospace,monospace" fill="#4f5d75">' + fmtB(s.val) + ' · ' + share + '</text>' +
        '</g>';
      curY1 += h + gap1;
      curRevOff += dstH;
    });

    // Stage 3: Gross Profit & Cost of Revenue
    var gmRatio = Math.max(0.05, Math.min(0.95, gm / rev));
    var gmH = Math.max(36, revH * gmRatio);
    var cosH = Math.max(24, revH - gmH);
    var gap3 = 36;
    var gmY = Math.max(36, (H - (gmH + cosH + gap3)) / 2);
    var cosY = gmY + gmH + gap3;
    var gmSplitH = revH * gmRatio;

    paths += addRibbon('rev', 'gm', x2 + w2, revY, gmSplitH, x3, gmY, gmH, '#00897b', 0.25, { title: '总营收 → 综合毛利', badge: fmtPct(gmPctDisp, 1), val: fmtB(gm), sub: '毛利率 ' + fmtPct(gmPctDisp), color: '#00897b', desc: '扣除营业成本后留存的综合毛利额。' });
    paths += addRibbon('rev', 'cos', x2 + w2, revY + gmSplitH, Math.max(4, revH - gmSplitH), x3, cosY, cosH, '#d32f2f', 0.20, { title: '总营收 → 营业成本 (COGS)', badge: fmtPct(cosPctDisp, 1), val: fmtB(cos), sub: '成本占比 ' + fmtPct(cosPctDisp), color: '#d32f2f', desc: '直接生产、采购与服务交付成本。' });

    nodeMeta.gm = { title: '综合毛利 (Gross Profit)', badge: fmtPct(gmPctDisp, 1), val: fmtB(gm), sub: '综合毛利率 ' + fmtPct(gmPctDisp), color: '#00897b', desc: '营业收入减去营业成本后的核心盈利池。' };
    nodeMeta.cos = { title: '营业成本 (Cost of Revenue)', badge: fmtPct(cosPctDisp, 1), val: fmtB(cos), sub: '占营收 ' + fmtPct(cosPctDisp), color: '#d32f2f', desc: '直接生产与交付成本总额。' };
    nodes += '<g class="sankey-node" data-node="gm">' +
      '<rect x="' + x3 + '" y="' + gmY.toFixed(1) + '" width="' + w3 + '" height="' + gmH.toFixed(1) + '" rx="3" fill="#00897b" />' +
      '<text x="' + (x3 + w3 / 2) + '" y="' + (gmY - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#00897b">毛利 ' + fmtB(gm) + ' (' + fmtPct(gmPctDisp, 1) + ')</text></g>';
    nodes += '<g class="sankey-node" data-node="cos">' +
      '<rect x="' + x3 + '" y="' + cosY.toFixed(1) + '" width="' + w3 + '" height="' + cosH.toFixed(1) + '" rx="3" fill="#d32f2f" />' +
      '<text x="' + (x3 + w3 / 2) + '" y="' + (cosY + cosH + 17).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#d32f2f">营业成本 ' + fmtB(cos) + '</text></g>';

    // Stage 4: Operating Income & OpEx
    var gmDenom = Math.max(1, opInc + opex);
    var opRatio = Math.max(0.08, Math.min(0.92, opInc / gmDenom));
    var opH = Math.max(28, gmH * opRatio);
    var opexH = Math.max(24, gmH - opH);
    var gap4 = 34;
    var opY = Math.max(38, gmY - 10);
    var opexY = opY + opH + gap4;
    var gmSplitOp = gmH * opRatio;
    var opColor = rawOp < 0 ? '#d32f2f' : '#00897b';

    paths += addRibbon('gm', 'op_inc', x3 + w3, gmY, gmSplitOp, x4, opY, opH, opColor, 0.28, { title: rawOp < 0 ? '毛利 → 营业亏损 (Operating Loss)' : '毛利 → 营业利润 (Operating Income)', badge: fmtPct(d.opm_pct, 1), val: fmtB(rawOp), sub: '营业利润率 ' + fmtPct(d.opm_pct), color: opColor, desc: '扣除研发与销管费用后的主营核心盈亏。' });
    paths += addRibbon('gm', 'opex', x3 + w3, gmY + gmSplitOp, Math.max(4, gmH - gmSplitOp), x4, opexY, opexH, '#ef6c00', 0.22, { title: '毛利 → 营业费用 (OpEx)', badge: fmtPct((opex / rev) * 100, 1), val: fmtB(opex), sub: 'R&D ' + fmtB(rd) + ' + SG&A ' + fmtB(sga), color: '#ef6c00', desc: '研发投入与销售管理费用合计。' });

    nodeMeta.op_inc = { title: rawOp < 0 ? '营业亏损 (Operating Loss)' : '营业利润 (Operating Income)', badge: fmtPct(d.opm_pct, 1), val: fmtB(rawOp), sub: '营业利润率 ' + fmtPct(d.opm_pct), color: opColor, desc: '剔除非经营损益的核心盈利能力标尺。' };
    nodeMeta.opex = { title: '营业费用 (Operating Expenses)', badge: fmtPct((opex / rev) * 100, 1), val: fmtB(opex), sub: '占营收 ' + fmtPct((opex / rev) * 100), color: '#ef6c00', desc: '包含研发费用与销管费用。' };
    nodes += '<g class="sankey-node" data-node="op_inc">' +
      '<rect x="' + x4 + '" y="' + opY.toFixed(1) + '" width="' + w4 + '" height="' + opH.toFixed(1) + '" rx="3" fill="' + opColor + '" />' +
      '<text x="' + (x4 + w4 / 2) + '" y="' + (opY - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + opColor + '">' + (rawOp < 0 ? '营亏 ' : '营利 ') + fmtB(rawOp) + '</text></g>';
    nodes += '<g class="sankey-node" data-node="opex">' +
      '<rect x="' + x4 + '" y="' + opexY.toFixed(1) + '" width="' + w4 + '" height="' + opexH.toFixed(1) + '" rx="3" fill="#ef6c00" />' +
      '<text x="' + (x4 + w4 / 2) + '" y="' + (opexY + opexH + 17).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#ef6c00">营业费用 ' + fmtB(opex) + '</text></g>';

    // Stage 5: Net Income, Tax/Other, SG&A, R&D
    var opDenom = Math.max(1, ni + taxOther);
    var niRatio = Math.max(0.15, Math.min(0.85, ni / opDenom));
    var niH = Math.max(24, opH * niRatio);
    var taxH = Math.max(16, opH - niH);
    var oxDenom = Math.max(1, rd + sga);
    var sgaRatio = Math.max(0.15, Math.min(0.85, sga / oxDenom));
    var sgaH = Math.max(18, opexH * sgaRatio);
    var rdH = Math.max(20, opexH - sgaH);

    var niY = Math.max(32, opY - 8);
    var taxY = niY + niH + 16;
    var sgaY = Math.max(taxY + taxH + 24, opexY - 4);
    var rdY = sgaY + sgaH + 18;
    var niColor = rawNi < 0 ? '#d32f2f' : '#00897b';

    var yoyNi = calcYoY(d.ni, prev && prev.ni);
    var yoyRd = calcYoY(d.rd, prev && prev.rd);

    paths += addRibbon('op_inc', 'ni', x4 + w4, opY, opH * niRatio, x5, niY, niH, niColor, 0.30, { title: rawNi < 0 ? '营业利润 → 归母净亏损' : '营业利润 → 归母净利润', badge: fmtPct(d.nim_pct, 1), val: fmtB(rawNi), sub: '净利率 ' + fmtPct(d.nim_pct) + (yoyNi !== null ? ' · ' + fmtYoYArrow(yoyNi) : ''), color: niColor, desc: '最终归属于普通股股东的净利润。' });
    paths += addRibbon('op_inc', 'tax', x4 + w4, opY + opH * niRatio, Math.max(3, opH * (1 - niRatio)), x5, taxY, taxH, '#d32f2f', 0.20, { title: '营业利润 → 税项及其他净额', badge: fmtPct((taxOther / rev) * 100, 1), val: fmtB(taxOther), sub: '占营收 ' + fmtPct((taxOther / rev) * 100), color: '#d32f2f', desc: '所得税拨备及利息/投资净收支差额。' });
    paths += addRibbon('opex', 'sga', x4 + w4, opexY, opexH * sgaRatio, x5, sgaY, sgaH, '#ef6c00', 0.20, { title: '营业费用 → 销管费用 (SG&A)', badge: fmtPct((sga / rev) * 100, 1), val: fmtB(sga), sub: '占营收 ' + fmtPct((sga / rev) * 100), color: '#ef6c00', desc: '销售、市场推广与行政管理费用。' });
    paths += addRibbon('opex', 'rd', x4 + w4, opexY + opexH * sgaRatio, Math.max(4, opexH * (1 - sgaRatio)), x5, rdY, rdH, '#d32f2f', 0.26, { title: '营业费用 → 研发费用 (R&D)', badge: fmtPct((rd / rev) * 100, 1), val: fmtB(rd), sub: '占营收 ' + fmtPct((rd / rev) * 100) + (yoyRd !== null ? ' · ' + fmtYoYArrow(yoyRd) : ''), color: '#d32f2f', desc: '面向下一代产品与核心技术护城河的研发开支。' });

    nodeMeta.ni = { title: rawNi < 0 ? '归母净亏损 (Net Loss)' : '归母净利润 (Net Income)', badge: fmtPct(d.nim_pct, 1), val: fmtB(rawNi), sub: '净利率 ' + fmtPct(d.nim_pct), color: niColor, desc: '归母净利润，同步转化自由现金流 ' + (d.fcf != null ? fmtB(d.fcf) : '—') + '。' };
    nodeMeta.tax = { title: '所得税及其他净额', badge: fmtPct((taxOther / rev) * 100, 1), val: fmtB(taxOther), sub: '占营收 ' + fmtPct((taxOther / rev) * 100), color: '#d32f2f', desc: '营业利润与净利润之间的所得税及非营业净项。' };
    nodeMeta.sga = { title: '销管费用 (SG&A)', badge: fmtPct((sga / rev) * 100, 1), val: fmtB(sga), sub: '占营收 ' + fmtPct((sga / rev) * 100), color: '#ef6c00', desc: '销售与行政管理支出。' };
    nodeMeta.rd = { title: '研发费用 (R&D)', badge: fmtPct((rd / rev) * 100, 1), val: fmtB(rd), sub: '占营收 ' + fmtPct((rd / rev) * 100), color: '#d32f2f', desc: '长期技术护城河与产品创新核心投入。' };

    nodes += '<g class="sankey-node" data-node="ni"><rect x="' + x5 + '" y="' + niY.toFixed(1) + '" width="' + w5 + '" height="' + niH.toFixed(1) + '" rx="3" fill="' + niColor + '" />' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (niY + niH / 2 - 2).toFixed(1) + '" font-size="12.5" font-weight="700" fill="' + (rawNi < 0 ? '#d32f2f' : '#1976d2') + '">' + (rawNi < 0 ? '净亏损 ' : '净利润 ') + fmtB(rawNi) + '</text>' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (niY + niH / 2 + 13).toFixed(1) + '" font-size="11" font-family="IBM Plex Mono,ui-monospace,monospace" fill="' + niColor + '">净利率 ' + fmtPct(d.nim_pct, 1) + '</text></g>';
    nodes += '<g class="sankey-node" data-node="tax"><rect x="' + x5 + '" y="' + taxY.toFixed(1) + '" width="' + w5 + '" height="' + taxH.toFixed(1) + '" rx="3" fill="#d32f2f" />' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (taxY + taxH / 2 + 4).toFixed(1) + '" font-size="11.5" font-weight="600" fill="#1976d2">税项及其他 ' + fmtB(taxOther) + '</text></g>';
    nodes += '<g class="sankey-node" data-node="sga"><rect x="' + x5 + '" y="' + sgaY.toFixed(1) + '" width="' + w5 + '" height="' + sgaH.toFixed(1) + '" rx="3" fill="#ef6c00" />' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (sgaY + sgaH / 2 + 4).toFixed(1) + '" font-size="11.5" font-weight="600" fill="#1976d2">销管费用 ' + fmtB(sga) + '</text></g>';
    nodes += '<g class="sankey-node" data-node="rd"><rect x="' + x5 + '" y="' + rdY.toFixed(1) + '" width="' + w5 + '" height="' + rdH.toFixed(1) + '" rx="3" fill="#d32f2f" />' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (rdY + rdH / 2 - 1).toFixed(1) + '" font-size="12" font-weight="700" fill="#d32f2f">研发费用 ' + fmtB(rd) + '</text>' +
      '<text x="' + (x5 + w5 + 10) + '" y="' + (rdY + rdH / 2 + 13).toFixed(1) + '" font-size="11" font-family="IBM Plex Mono,ui-monospace,monospace" fill="#d32f2f">占营收 ' + fmtPct((rd / rev) * 100, 1) + '</text></g>';

    container.innerHTML = '<svg class="sankey-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="收入细分与利润流向拆解">' + paths + nodes + '</svg>';
    if (hintEl) {
      hintEl.innerHTML = '当前焦点：<strong>' + escHtml(label) + ' 总营收 ' + fmtB(rev) + '</strong>，综合毛利 <strong>' + fmtB(gm) + '（' + fmtPct(gmPctDisp, 1) + '）</strong>，最终沉淀归母' + (rawNi < 0 ? '净亏损' : '净利润') + ' <strong>' + fmtB(rawNi) + '（' + fmtPct(d.nim_pct, 1) + '）</strong>。';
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
      var idx = +fEl.getAttribute('data-flow');
      var srcId = fEl.getAttribute('data-src'), dstId = fEl.getAttribute('data-dst');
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
          var s = f.getAttribute('data-src'), t = f.getAttribute('data-dst');
          var hit = (s === nid || t === nid);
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
        if (m && hintEl) {
          hintEl.innerHTML = '已锁定焦点：<strong>' + escHtml(m.title) + ' ' + escHtml(m.val) + '</strong> · ' + escHtml(m.sub) + ' — ' + escHtml(m.desc);
        }
      });
    });
    svgEl.addEventListener('mouseleave', clearHl);
  }

  /* ========================== CH02: SUBSCORES, RADAR, PILLARS ========================== */
  function renderSubscores() {
    var tbl = document.getElementById('subscoreTable');
    if (!tbl) return;
    var rows = (CFG.subscores || []).filter(function (s) {
      if (state.sf === 'A') return s.g.indexOf('A') === 0;
      if (state.sf === 'BC') return s.g.indexOf('A') !== 0;
      return true;
    });
    tbl.innerHTML = '<thead><tr><th>维度</th><th>评估指标</th><th>实测表现</th><th style="text-align:center;">评级</th></tr></thead><tbody>' +
      rows.map(function (s) {
        var cls = s.g.indexOf('A') === 0 ? 'delta-pos' : (s.g.indexOf('C') === 0 ? 'delta-neg' : 'era-tag');
        return '<tr><td style="font-weight:600; color:var(--color-muted);">' + escHtml(s.dim) + '</td>' +
          '<td style="font-weight:600;">' + escHtml(s.name) + '</td>' +
          '<td style="font-family:var(--font-mono); font-size:12px;">' + escHtml(s.val) + '</td>' +
          '<td style="text-align:center;"><span class="' + cls + '" style="font-family:var(--font-mono); font-size:11px; padding:2px 8px;">' + escHtml(s.g) + '</span></td></tr>';
      }).join('') + '</tbody>';
  }

  function renderRadar() {
    var el = document.getElementById('radarChart');
    if (!el || !CFG.radar) return;
    var isMobile = isMobileViewport();
    var axes = CFG.radar.axes;
    var series = CFG.radar.series;
    var W = 440, H = 276, cx = W / 2, cy = 142, R = 82;
    var n = axes.length;
    function pt(i, frac) {
      var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return [cx + Math.cos(ang) * R * frac, cy + Math.sin(ang) * R * frac];
    }
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="五维商业质量演进雷达">';
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var pts = axes.map(function (_, i) { return pt(i, f).map(function (v) { return v.toFixed(1); }).join(','); }).join(' ');
      svg += '<polygon points="' + pts + '" fill="none" stroke="rgba(100,116,139,0.22)" stroke-width="1" />';
    });
    axes.forEach(function (lbl, i) {
      var p = pt(i, 1);
      var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      var cosA = Math.cos(ang), sinA = Math.sin(ang);
      var lp = pt(i, 1.24);
      var anchor = Math.abs(cosA) < 0.15 ? 'middle' : (cosA > 0 ? 'start' : 'end');
      var dy = sinA < -0.5 ? -4 : (sinA > 0.5 ? 12 : 4);
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="rgba(100,116,139,0.22)" />';
      svg += '<text x="' + lp[0].toFixed(1) + '" y="' + (lp[1] + dy).toFixed(1) + '" text-anchor="' + anchor + '" font-size="' + (isMobile ? '13' : '11.5') + '" font-weight="600" fill="#0f172a">' + escHtml(lbl) + '</text>';
    });
    series.forEach(function (s) {
      var pts = s.vals.map(function (v, i) { return pt(i, v / 100).map(function (c) { return c.toFixed(1); }).join(','); }).join(' ');
      svg += '<polygon points="' + pts + '" fill="' + s.color + '" fill-opacity="' + (s.fillOp || 0.14) + '" stroke="' + s.color + '" stroke-width="' + (s.sw || 2) + '" />';
    });
    svg += '</svg>';
    el.innerHTML = svg;
  }

  function renderPillars() {
    var tabs = document.getElementById('pillarTabs');
    var proof = document.getElementById('pillarProof');
    var list = CFG.pillars || [];
    if (!tabs || !proof || !list.length) return;
    tabs.innerHTML = list.map(function (p, i) {
      return '<button class="pillar-btn' + (i === state.pillar ? ' active' : '') + '" data-p="' + i + '" type="button">' +
        '<div class="pillar-btn-k">' + escHtml(p.k) + '</div>' +
        '<div class="pillar-btn-t">' + escHtml(p.t) + '</div>' +
        '<div class="pillar-btn-m">' + escHtml(p.m) + '</div>' +
      '</button>';
    }).join('');
    proof.innerHTML = list[state.pillar].body;
  }

  /* ========================== CH03: 10Y ANNUAL TABLE ========================== */
  function renderAnnualTable() {
    var tbl = document.getElementById('annualTable');
    if (!tbl) return;
    var activeRec = getActiveRecord();
    var html = '<thead><tr>' +
      '<th>财年</th><th style="text-align:right;">总营收</th><th style="text-align:right;">' + escHtml(CFG.seg2Label) + '</th>' +
      '<th style="text-align:right;">毛利率</th><th style="text-align:right;">营业利润</th><th style="text-align:right;">营利率</th>' +
      '<th style="text-align:right;">归母净利</th><th style="text-align:right;">净利率</th><th style="text-align:right;">EPS</th><th style="text-align:right;">FCF</th>' +
      '</tr></thead><tbody>';

    ANNUALS.forEach(function (a) {
      var isAct = state.mode === a.id || (Q_BY_ID[state.mode] && Q_BY_ID[state.mode].fy === a.fy && !a.is_ttm);
      html += '<tr data-mode="' + escHtml(a.id) + '" class="' + (isAct ? 'active-row' : '') + '">' +
        '<td style="font-family:var(--font-mono); font-weight:700; color:var(--mui-palette-primary-main);">' + escHtml(a.id) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono); font-weight:600;">' + fmtB(a.rev) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono);">' + fmtB(a.seg2) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono); color:var(--mui-palette-primary-main); font-weight:600;">' + fmtPct(a.gm_pct, 1) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono);">' + fmtB(a.op_inc) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono); color:var(--mui-palette-secondary-main);">' + fmtPct(a.opm_pct, 1) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono); font-weight:600;">' + fmtB(a.ni) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono);">' + fmtPct(a.nim_pct, 1) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono);">' + fmtEps(a.eps) + '</td>' +
        '<td style="text-align:right; font-family:var(--font-mono);">' + (a.fcf != null ? fmtB(a.fcf) : '—') + '</td>' +
      '</tr>';
    });

    html += '<tr class="total-row" data-mode="overview">' +
      '<td style="font-family:var(--font-mono);">累计 (' + CUM_ANNUALS.length + 'Y)</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtB(CUM_TOTAL.rev) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtB(CUM_TOTAL.seg2) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtPct(CUM_TOTAL.gm_pct, 1) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtB(CUM_TOTAL.op_inc) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtPct(CUM_TOTAL.opm_pct, 1) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtB(CUM_TOTAL.ni) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + fmtPct(CUM_TOTAL.nim_pct, 1) + '</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">—</td>' +
      '<td style="text-align:right; font-family:var(--font-mono);">' + (CUM_TOTAL.fcf != null ? fmtB(CUM_TOTAL.fcf) : '—') + '</td>' +
    '</tr></tbody>';
    tbl.innerHTML = html;
  }

  /* ========================== CH04: COMPOUNDING SIMULATOR ========================== */
  function renderSim() {
    var P = state.sim.principal, Y = state.sim.years;
    var rBase = state.sim.cagr / 100;
    var rBoost = rBase + (state.sim.boost ? (state.sim.boostRate / 100) : 0);
    var lp = document.getElementById('lblPrincipal');
    var ly = document.getElementById('lblYears');
    var lc = document.getElementById('lblCagr');
    if (lp) lp.textContent = '$' + P.toLocaleString('en-US');
    if (ly) ly.textContent = Y + ' 年';
    if (lc) lc.textContent = state.sim.cagr.toFixed(1) + '%';

    var baseArr = [], boostArr = [];
    for (var y = 0; y <= Y; y++) {
      baseArr.push(P * Math.pow(1 + rBase, y));
      boostArr.push(P * Math.pow(1 + rBoost, y));
    }
    var endBase = baseArr[Y], endBoost = boostArr[Y], extra = endBoost - endBase;
    var maxV = Math.max(endBoost, endBase) * 1.1;

    var isMobile = isMobileViewport();
    var W = isMobile ? 360 : 620;
    var H = isMobile ? 220 : 230;
    var pad = isMobile ? { t: 20, r: 16, b: 32, l: 52 } : { t: 20, r: 22, b: 32, l: 62 };
    var fsSim = isMobile ? '11.5' : '10.5';
    var cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="回购复利推演">';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
      var yy = pad.t + ch - f * ch;
      svg += '<line x1="' + pad.l + '" y1="' + yy.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + yy.toFixed(1) + '" stroke="rgba(100,116,139,0.16)" stroke-dasharray="' + (f === 0 ? '' : '3,3') + '" />';
      svg += '<text x="' + (pad.l - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="' + fsSim + '" font-family="IBM Plex Mono,ui-monospace,monospace" fill="#64748b">$' + Math.round((maxV * f) / 1000) + 'k</text>';
    });
    var ptsBase = baseArr.map(function (v, i) { return [pad.l + (i / Y) * cw, pad.t + ch - (v / maxV) * ch]; });
    var ptsBoost = boostArr.map(function (v, i) { return [pad.l + (i / Y) * cw, pad.t + ch - (v / maxV) * ch]; });
    var dBase = buildSmoothSpline(ptsBase);
    var dBoost = buildSmoothSpline(ptsBoost);
    svg += '<path d="' + dBoost + ' L' + ptsBoost[Y][0].toFixed(1) + ',' + (pad.t + ch) + ' L' + ptsBoost[0][0].toFixed(1) + ',' + (pad.t + ch) + ' Z" fill="rgba(0,115,230,0.10)" />';
    svg += '<path d="' + dBase + '" fill="none" stroke="#00897b" stroke-width="2" stroke-dasharray="5,4" />';
    svg += '<path d="' + dBoost + '" fill="none" stroke="#0073E6" stroke-width="2.6" />';
    svg += '<circle cx="' + ptsBoost[Y][0].toFixed(1) + '" cy="' + ptsBoost[Y][1].toFixed(1) + '" r="4.5" fill="#0073E6" />';
    svg += '<text x="' + ptsBoost[0][0].toFixed(1) + '" y="' + (H - 10) + '" font-size="' + fsSim + '" font-family="IBM Plex Mono,ui-monospace,monospace" fill="#64748b">Y0</text>';
    svg += '<text x="' + ptsBoost[Y][0].toFixed(1) + '" y="' + (H - 10) + '" text-anchor="end" font-size="' + fsSim + '" font-family="IBM Plex Mono,ui-monospace,monospace" font-weight="700" fill="#0073E6">Y' + Y + '</text>';
    svg += '</svg>';

    var sc = document.getElementById('simChart');
    if (sc) sc.innerHTML = svg;
    var sk = document.getElementById('simKpis');
    if (sk) {
      sk.innerHTML =
        '<div class="sim-kpi focal"><div class="sim-kpi-l">期末含回购总值</div><div class="sim-kpi-v">$' + Math.round(endBoost).toLocaleString('en-US') + '</div></div>' +
        '<div class="sim-kpi"><div class="sim-kpi-l">纯内生盈利终值</div><div class="sim-kpi-v" style="color:var(--mui-palette-secondary-main);">$' + Math.round(endBase).toLocaleString('en-US') + '</div></div>' +
        '<div class="sim-kpi"><div class="sim-kpi-l">回购缩股超额增益</div><div class="sim-kpi-v">+$' + Math.round(extra).toLocaleString('en-US') + ' (' + (endBoost / P).toFixed(2) + '×)</div></div>';
    }
  }

  /* ========================== CH05: ERAS ========================== */
  function renderEras() {
    var el = document.getElementById('eraCards');
    if (!el) return;
    el.innerHTML = (CFG.eras || []).map(function (e) {
      return '<div class="era-card" data-jump="' + escHtml(e.qJump) + '">' +
        '<div class="era-tag" style="display:inline-block; font-size:10px; padding:2px 8px; margin-bottom:8px;">' + escHtml(e.badge) + '</div>' +
        '<div style="font-size:15px; font-weight:700; margin-bottom:6px; color:var(--color-ink);">' + escHtml(e.title) + '</div>' +
        '<div style="font-size:12.5px; color:var(--color-muted); line-height:1.58; margin-bottom:10px;">' + escHtml(e.desc) + '</div>' +
        '<div style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--mui-palette-primary-main);">' + escHtml(e.foot) + '</div>' +
      '</div>';
    }).join('');
  }

  /* ========================== CH06: BUFFETT 24-ITEM CHECKLIST ========================== */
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
    if (vChip) vChip.textContent = passed + ' / ' + total + ' 已通过 · ' + flaggedCnt + ' 项红旗警示';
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
      htmlOut += '<div class="wb-band-header ' + band.cls + '"><span class="wb-band-title">' + band.title + '</span><span class="wb-band-sub">' + bPass + ' / ' + bAll.length + ' 已通过</span></div><div class="wb-grid">';
      bItems.forEach(function (item) {
        var on = state.wbChecked.indexOf(item.id) !== -1;
        var fl = state.wbFlagged.indexOf(item.id) !== -1;
        var op = !!state.wbOpen[item.id];
        var note = notesMap[item.id];
        var cls = 'wb-item' + (on ? ' is-checked' : '') + (fl ? ' is-flagged' : '') + (op ? ' is-open' : '');
        htmlOut += '<div class="' + cls + '" data-wbid="' + item.id + '">' +
          '<div class="wb-item-head">' +
            '<div class="wb-head-left">' +
              '<button class="wb-check-btn" data-wbact="check" type="button" title="勾选通过">' + (on ? '✓' : '') + '</button>' +
              '<span class="wb-num">#' + String(item.id).padStart(2, '0') + '</span>' +
              (item.reverse ? '<span class="wb-rev-tag">逆向</span>' : '') +
            '</div>' +
            '<div class="wb-head-right">' +
              '<button class="wb-flag-btn" data-wbact="flag" type="button" title="红旗警示">⚑</button>' +
              '<button class="wb-info-btn" data-wbact="toggle" type="button" title="展开巴菲特原意">i</button>' +
            '</div>' +
          '</div>' +
          '<div class="wb-item-body" data-wbact="toggle">' +
            '<div class="wb-q">' + escHtml(item.zh) + '</div>' +
            '<div class="wb-rubric">' + escHtml(item.rubricZh) + '</div>' +
            (note ? '<div class="wb-note-pill">' + escHtml(note) + '</div>' : '') +
          '</div>' +
          '<div class="wb-insight"><div class="wb-insight-en">' + escHtml(item.en) + '</div>' + escHtml(item.insightZh) + '</div>' +
        '</div>';
      });
      htmlOut += '</div>';
    });

    if (!htmlOut) {
      var emptyMsg = state.wbBand === 'unchecked' ? '全部 24 条均已勾选通过！可点击「全部 24 条」查看完整清单。' : '当前筛选下暂无条目';
      htmlOut = '<div style="text-align:center; padding:28px 16px; color:var(--color-muted); font-size:13px;">' + emptyMsg + '</div>';
    }
    container.innerHTML = htmlOut;
  }

  /* ========================== CH07: SEC GRID ========================== */
  function renderSecGrid() {
    var el = document.getElementById('secGrid');
    if (!el) return;
    el.innerHTML = (CFG.secFilings || []).map(function (f) {
      return '<a class="sec-card" href="' + escHtml(f.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:5px;">' +
          '<span class="era-tag" style="font-size:10px; padding:1px 7px;">' + escHtml(f.tag || f.id) + '</span>' +
          '<span style="font-family:var(--font-mono); font-size:10.5px; color:var(--color-muted);">' + escHtml(f.date || '') + '</span>' +
        '</div>' +
        '<div style="font-size:12.5px; font-weight:700; color:var(--color-ink); line-height:1.4;">' + escHtml(f.title) + '</div>' +
        (f.desc ? '<div style="font-size:11.5px; color:var(--color-muted); margin-top:4px; line-height:1.45;">' + escHtml(f.desc) + '</div>' : '') +
      '</a>';
    }).join('');
  }

  /* ========================== MODE SWITCH & EXPORT ========================== */
  function setMode(mode) {
    state.mode = mode;
    if (Q_BY_ID[mode]) {
      var qMid = Math.max(1, QUARTERS.length - 20);
      state.ch1Gran = Q_BY_ID[mode]._idx < qMid ? 'q-early' : 'q-recent';
    } else if (A_BY_ID[mode]) {
      state.ch1Gran = 'annual';
    }
    renderHeroAndLedger();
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
      '- 巴菲特 24 条核查：' + state.wbChecked.length + ' / 24 已通过（' + state.wbFlagged.length + ' 项红旗）',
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
    a.download = (CFG.ticker || 'report').toLowerCase() + '_monograph_brief.md';
    a.click();
    showToast('已下载 Markdown 晨报文件');
  };

  window.jumpTo = function (id, btn) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (btn) {
      document.querySelectorAll('.side-nav-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
    }
    document.body.classList.remove('drawer-open', 'portal-detail-drawer');
    var sb = document.getElementById('muiSidebar');
    if (sb) sb.classList.remove('open');
    var bd = document.getElementById('drawerBackdrop');
    if (bd) bd.classList.remove('open');
  };

  /* ========================== THEME SYNC ========================== */
  function applyMonographTheme(next) {
    var scheme = next === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-mui-color-scheme', scheme);
    document.documentElement.setAttribute('data-theme', scheme);
    try {
      localStorage.setItem('anan_theme', scheme);
      localStorage.setItem('mui-mode', scheme);
    } catch (e) {}
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-theme-set') === scheme);
    });
  }

  /* ========================== EVENT WIRING ========================== */
  function bindEvents() {
    var granGrp = document.getElementById('ch1GranGroup');
    if (granGrp) granGrp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gran]');
      if (!b) return;
      state.ch1Gran = b.getAttribute('data-gran');
      renderCh1Chart();
    });
    var tabRev = document.getElementById('ch1TabRev');
    var tabMargin = document.getElementById('ch1TabMargin');
    if (tabRev) tabRev.addEventListener('click', function () {
      state.ch1View = 'rev';
      tabRev.classList.add('active');
      if (tabMargin) tabMargin.classList.remove('active');
      renderCh1Chart();
    });
    if (tabMargin) tabMargin.addEventListener('click', function () {
      state.ch1View = 'margin';
      tabMargin.classList.add('active');
      if (tabRev) tabRev.classList.remove('active');
      renderCh1Chart();
    });

    var sfGrp = document.getElementById('subscoreFilters');
    if (sfGrp) sfGrp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sf]');
      if (!b) return;
      state.sf = b.getAttribute('data-sf');
      sfGrp.querySelectorAll('[data-sf]').forEach(function (x) { x.classList.toggle('active', x === b); });
      renderSubscores();
    });

    var pTabs = document.getElementById('pillarTabs');
    if (pTabs) pTabs.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      state.pillar = +b.getAttribute('data-p');
      renderPillars();
    });

    var toggleAnn = document.getElementById('btnToggleAnnual');
    if (toggleAnn) toggleAnn.addEventListener('click', function () {
      state.annualOpen = !state.annualOpen;
      var wrap = document.getElementById('annualTableWrap');
      if (wrap) wrap.classList.toggle('mui-collapsed', !state.annualOpen);
      toggleAnn.textContent = state.annualOpen ? '收起年度表' : '展开年度表';
    });

    var annTbl = document.getElementById('annualTable');
    if (annTbl) annTbl.addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-mode]');
      if (!tr) return;
      var m = tr.getAttribute('data-mode');
      setMode(m === state.mode ? 'overview' : m);
      showToast(m === 'overview' ? '已切换回十年全景总账' : ('已切换至 ' + m + ' 财年视图'));
    });

    var simPre = document.getElementById('simPresets');
    if (simPre) simPre.addEventListener('click', function (e) {
      var b = e.target.closest('[data-preset]');
      if (!b) return;
      var map = CFG.simPresets || { cons: 7.0, base: 11.5, bull: 14.0 };
      var key = b.getAttribute('data-preset');
      state.sim.cagr = map[key] || 11.5;
      var rc = document.getElementById('rngCagr');
      if (rc) rc.value = state.sim.cagr;
      simPre.querySelectorAll('[data-preset]').forEach(function (x) { x.classList.toggle('active', x === b); });
      renderSim();
    });

    var rngP = document.getElementById('rngPrincipal');
    var rngY = document.getElementById('rngYears');
    var rngC = document.getElementById('rngCagr');
    var chkB = document.getElementById('chkBoost');
    if (rngP) rngP.addEventListener('input', function () { state.sim.principal = +this.value; renderSim(); });
    if (rngY) rngY.addEventListener('input', function () { state.sim.years = +this.value; renderSim(); });
    if (rngC) rngC.addEventListener('input', function () { state.sim.cagr = +this.value; renderSim(); });
    if (chkB) chkB.addEventListener('change', function () { state.sim.boost = !!this.checked; renderSim(); });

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

    var clEl = document.getElementById('checkList');
    if (clEl) clEl.addEventListener('click', function (e) {
      var actEl = e.target.closest('[data-wbact]');
      var card = e.target.closest('[data-wbid]');
      if (!actEl || !card) return;
      var id = +card.getAttribute('data-wbid');
      var act = actEl.getAttribute('data-wbact');
      if (act === 'check') {
        var ci = state.wbChecked.indexOf(id);
        if (ci === -1) {
          state.wbChecked.push(id);
          var fi = state.wbFlagged.indexOf(id);
          if (fi !== -1) state.wbFlagged.splice(fi, 1);
        } else {
          state.wbChecked.splice(ci, 1);
        }
        saveWbState();
        renderChecklist();
      } else if (act === 'flag') {
        var fli = state.wbFlagged.indexOf(id);
        if (fli === -1) {
          state.wbFlagged.push(id);
          var cIdx = state.wbChecked.indexOf(id);
          if (cIdx !== -1) state.wbChecked.splice(cIdx, 1);
        } else {
          state.wbFlagged.splice(fli, 1);
        }
        saveWbState();
        renderChecklist();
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
      wbF.querySelectorAll('[data-band]').forEach(function (x) { x.classList.toggle('active', x === b); });
      renderChecklist();
    });

    var bAll = document.getElementById('btnCheckAll');
    var bRst = document.getElementById('btnCheckReset');
    var bClr = document.getElementById('btnCheckClear');
    if (bAll) bAll.addEventListener('click', function () {
      state.wbChecked = WB_MASTER_ITEMS.map(function (i) { return i.id; });
      state.wbFlagged = [];
      saveWbState(); renderChecklist(); showToast('已全部勾选 24 条');
    });
    if (bRst) bRst.addEventListener('click', function () {
      state.wbChecked = (CFG.wbPresetChecked || []).slice();
      state.wbFlagged = (CFG.wbPresetFlagged || []).slice();
      saveWbState(); renderChecklist(); showToast('已恢复 ' + CFG.ticker + ' 预置评估');
    });
    if (bClr) bClr.addEventListener('click', function () {
      state.wbChecked = []; state.wbFlagged = [];
      saveWbState(); renderChecklist(); showToast('已清空全部勾选');
    });

    var resetOv = document.getElementById('btnResetOverview');
    if (resetOv) resetOv.addEventListener('click', function () { setMode('overview'); showToast('已返回十年全景总账'); });

    ['btnPrint', 'sideBtnPrint'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener('click', function () { window.print(); });
    });
    ['btnOpenBrief', 'sideBtnBrief'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener('click', window.openExportDialog);
    });

    var sideThemeGrp = document.getElementById('sideThemeGroup');
    if (sideThemeGrp) sideThemeGrp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-theme-set]');
      if (!b) return;
      applyMonographTheme(b.getAttribute('data-theme-set'));
    });

    // Sync when unified site-header toggles theme
    window.addEventListener('anan:themechange', function (e) {
      if (e && e.detail && e.detail.theme) {
        applyMonographTheme(e.detail.theme);
      }
    });

    // Quick Jump search
    var qInput = document.getElementById('quickJumpInput');
    var qPop = document.getElementById('quickJumpPopover');
    var jumpItems = [
      { title: '00 · 核心摘要与审计总账', sub: 'Hero 与十年/当期总账', action: function () { window.jumpTo('sec-00'); } },
      { title: '01 · 营收盈利曲线与桑基图', sub: '年度/季度图 + 4 拆解 + 5 阶段桑基图', action: function () { window.jumpTo('sec-01'); } },
      { title: '02 · 五维质量评分与支柱', sub: '评级、雷达与四大复利支柱', action: function () { window.jumpTo('sec-02'); } },
      { title: '03 · 10 年年度财报总账', sub: '点击任意财年联动全页', action: function () { window.jumpTo('sec-03'); } },
      { title: '04 · 回购缩股复利与多空', sub: '复利推演曲线与多空博弈', action: function () { window.jumpTo('sec-04'); } },
      { title: '05 · 十年四纪元演进史', sub: '四大战略纪元与案例复盘', action: function () { window.jumpTo('sec-05'); } },
      { title: '06 · 巴菲特 24 条核查清单', sub: '交互勾选与红旗警示', action: function () { window.jumpTo('sec-06'); } },
      { title: '07 · SEC EDGAR 原件索引', sub: '原始财报链接与会计口径', action: function () { window.jumpTo('sec-07'); } }
    ];
    ANNUALS.forEach(function (a) {
      jumpItems.push({
        title: a.id + ' 财年全景 (' + fmtB(a.rev) + ')',
        sub: '毛利率 ' + fmtPct(a.gm_pct, 1) + ' · 净利 ' + fmtB(a.ni),
        action: function () { setMode(a.id); window.jumpTo('sec-00'); }
      });
    });

    function renderJump(q) {
      if (!qPop) return;
      var s = (q || '').trim().toLowerCase();
      var hits = jumpItems.filter(function (it) {
        return !s || (it.title + ' ' + it.sub).toLowerCase().indexOf(s) !== -1;
      }).slice(0, 10);
      qPop.innerHTML = hits.map(function (it, i) {
        return '<button class="quick-jump-item" data-ji="' + i + '" type="button"><span class="quick-jump-item-title">' + escHtml(it.title) + '</span><span class="quick-jump-item-sub">' + escHtml(it.sub) + '</span></button>';
      }).join('') || '<div style="padding:10px; font-size:12px; color:var(--color-muted);">无匹配项</div>';
      qPop._hits = hits;
      qPop.classList.add('open');
    }

    if (qInput && qPop) {
      qInput.addEventListener('focus', function () { renderJump(qInput.value); });
      qInput.addEventListener('input', function () { renderJump(qInput.value); });
      qPop.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ji]');
        if (!b || !qPop._hits) return;
        var hit = qPop._hits[+b.getAttribute('data-ji')];
        if (hit) hit.action();
        qPop.classList.remove('open');
        qInput.value = '';
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.quick-search-wrap')) qPop.classList.remove('open');
      });
    }

    // Scroll progress + Scroll Spy
    window.addEventListener('scroll', function () {
      var pf = document.getElementById('progressFill');
      if (!pf) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      pf.style.width = pct.toFixed(1) + '%';
    }, { passive: true });

    var sections = Array.prototype.slice.call(document.querySelectorAll('main .section'));
    var navBtns = Array.prototype.slice.call(document.querySelectorAll('.side-nav-btn'));
    if (window.IntersectionObserver && sections.length) {
      var spyObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navBtns.forEach(function (b) {
            var oc = b.getAttribute('onclick') || '';
            b.classList.toggle('active', oc.indexOf("'" + id + "'") !== -1);
          });
        });
      }, { rootMargin: '-20% 0px -65% 0px' });
      sections.forEach(function (s) { spyObs.observe(s); });
    }

    // MUI Ripple
    document.addEventListener('pointerdown', function (e) {
      var target = e.target.closest('.btn-outline, .btn-accent, .tab-btn, .pill-btn, .mui-icon-btn');
      if (!target) return;
      var rect = target.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement('span');
      ripple.className = 'mui-ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      target.appendChild(ripple);
      setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 580);
    });

    // Re-render responsive SVG charts when switching between mobile and desktop viewports
    if (window.matchMedia) {
      var mqMobile = window.matchMedia('(max-width: 720px)');
      var onBpChange = function () {
        renderCh1Chart();
        renderRadar();
        renderSim();
      };
      if (mqMobile.addEventListener) {
        mqMobile.addEventListener('change', onBpChange);
      } else if (mqMobile.addListener) {
        mqMobile.addListener(onBpChange);
      }
    }
  }

  /* ========================== INIT ========================== */
  function init() {
    var cur = document.documentElement.getAttribute('data-theme') || document.documentElement.getAttribute('data-mui-color-scheme') || 'light';
    applyMonographTheme(cur);
    renderHeroAndLedger();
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
