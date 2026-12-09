import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const reportsDir = path.join(rootDir, 'reports');
const outPath = path.join(rootDir, 'src', 'monographCardsData.ts');

// Curated flagship cards (exact wording preserved)
const FLAGSHIP_OVERRIDES = {
  'drv_aapl_08.html': {
    ticker: 'AAPL',
    zhName: '苹果公司',
    enName: 'Apple Inc.',
    period: 'FY2017 Q1 – FY2026 Q4',
    quartersLabel: '40 季度 · 10 财年',
    grade: 'A',
    rev10Y: '$3.46T',
    marginLabel: 'GM 48.79%',
    fcfLabel: 'FCF $895.8B',
    thesisZh: '服务 40 季零下滑跃升至 $123.3B，综合毛利率首破 50%，十年回购 $769.9B 缩股 31.3%。',
    thesisEn: '40 consecutive quarters of Services growth to $123.3B, 50%+ peak GM, and $895.8B 10Y FCF.',
  },
  'drv_msft_12.html': {
    ticker: 'MSFT',
    zhName: '微软公司',
    enName: 'Microsoft Corp.',
    period: 'FY2017 Q1 – FY2026 Q4',
    quartersLabel: '40 季度 · 10 财年',
    grade: 'A',
    rev10Y: '$1.95T',
    marginLabel: 'OpM 45%+',
    fcfLabel: 'Azure AI 云引擎',
    thesisZh: '智能云与生产力双轮驱动，企业级软件现金牛叠加 AI 基础设施跃迁。',
    thesisEn: 'Intelligent Cloud + Productivity twin compounder scaling enterprise AI infrastructure.',
  },
  'drv_nvda_05.html': {
    ticker: 'NVDA',
    zhName: '英伟达',
    enName: 'NVIDIA Corp.',
    period: 'FY2017 Q1 – FY2027 Q3',
    quartersLabel: '43 季度 · 10+ 财年',
    grade: 'A',
    rev10Y: 'Data Center 核爆',
    marginLabel: 'GM ~75%',
    fcfLabel: 'CUDA 全栈垄断',
    thesisZh: '从游戏 GPU 到全球 AI 算力基建底座，CUDA 软件栈铸就 75% 级硬件毛利率奇迹。',
    thesisEn: 'From gaming GPUs to the global AI compute backbone with ~75% gross margins.',
  },
  'drv_google_12.html': {
    ticker: 'GOOGL',
    zhName: '谷歌 Alphabet',
    enName: 'Alphabet Inc.',
    period: 'FY2016 Q1 – FY2026 Q3',
    quartersLabel: '43 季度 · 10+ 财年',
    grade: 'A',
    rev10Y: 'Search + Cloud',
    marginLabel: 'OpM 32%+',
    fcfLabel: '自研 TPU 算力壁垒',
    thesisZh: '搜索与 YouTube 现金牛稳健护航，Google Cloud 跨越盈利拐点，全栈 AI 闭环成型。',
    thesisEn: 'Search & YouTube cash engines funding profitable Google Cloud and full-stack TPU AI.',
  },
  'drv_meta_13.html': {
    ticker: 'META',
    zhName: 'Meta Platforms',
    enName: 'Meta Platforms',
    period: 'FY2016 Q1 – FY2026 Q3',
    quartersLabel: '43 季度 · 10+ 财年',
    grade: 'A-',
    rev10Y: '33 亿+ 日活生态',
    marginLabel: 'GM 81%+',
    fcfLabel: 'AI 推荐提效复利',
    thesisZh: '效率之年后盈利能力强势反弹，AI 广告推荐系统持续拉升变现率与自由现金流。',
    thesisEn: '3.3B+ daily active ecosystem compounding ad monetization via AI ranking models.',
  },
  'drv_tsmc_03.html': {
    ticker: 'TSM',
    zhName: '台积电 TSMC',
    enName: 'TSMC (TSM / 2330)',
    period: 'FY2016 Q1 – FY2026 Q3',
    quartersLabel: '43 季度 · 10+ 财年',
    grade: 'A',
    rev10Y: '先进制程 2nm/3nm',
    marginLabel: 'GM 60%+',
    fcfLabel: '$128.2B 现金壁垒',
    thesisZh: '全球先进晶圆代工绝对霸主，3nm/2nm 产能满载与 HPC 需求驱动毛利率阶梯跃升。',
    thesisEn: 'Undisputed leading-edge foundry monopoly powering global AI silicon with 60%+ GM.',
  },
};

function fmtMoney(m, cur = '$') {
  if (m == null || !isFinite(m)) return null;
  const s = m < 0 ? '-' : '';
  const a = Math.abs(m);
  if (a >= 1000000) return `${s}${cur}${(a / 1000000).toFixed(2)}T`;
  if (a >= 1000) return `${s}${cur}${(a / 1000).toFixed(1)}B`;
  if (a >= 10) return `${s}${cur}${Math.round(a)}M`;
  return `${s}${cur}${a.toFixed(1)}M`;
}

function cleanThesis(str, maxLen = 78) {
  const s = String(str || '').replace(/\s+/g, ' ').trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const p = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('；'), cut.lastIndexOf('，'));
  if (p >= 38) return cut.slice(0, p) + '。';
  return cut.replace(/[，、；：,\s]+$/, '') + '…';
}

const files = fs.readdirSync(reportsDir).filter((f) => f.endsWith('.html')).sort();
const cards = {};

for (const f of files) {
  const html = fs.readFileSync(path.join(reportsDir, f), 'utf8');
  if (!html.includes('window.MONOGRAPH_CONFIG')) continue;
  if (FLAGSHIP_OVERRIDES[f]) {
    cards[f] = { file: f, ...FLAGSHIP_OVERRIDES[f] };
    continue;
  }

  const m = html.match(/window\.MONOGRAPH_CONFIG\s*=\s*(\{[\s\S]*?\});\s*\n?<\/script>/);
  if (!m) continue;
  const cfg = JSON.parse(m[1]);
  const cur = cfg.currencySymbol || '$';
  const annuals = cfg.annuals || [];
  const quarters = cfg.quarters || [];
  const fulls = annuals.filter((a) => !a.is_ttm);
  const cumList = fulls.length >= 4 ? fulls : annuals;
  const totRev = cumList.reduce((a, b) => a + (b.rev || 0), 0);
  const totFcf = cumList.reduce((a, b) => a + (typeof b.fcf === 'number' ? b.fcf : 0), 0);
  const hasFcf = cumList.some((b) => typeof b.fcf === 'number');
  const lastA = annuals[annuals.length - 1] || {};
  const isSemi = Boolean(quarters[0]?.half);

  const revChip = fmtMoney(totRev, cur) || fmtMoney(lastA.rev, cur) || '10Y 全景';
  const marginChip =
    lastA.gm_pct != null
      ? `GM ${Number(lastA.gm_pct).toFixed(1)}%`
      : lastA.opm_pct != null
        ? `OpM ${Number(lastA.opm_pct).toFixed(1)}%`
        : `NIM ${Number(lastA.nim_pct ?? 0).toFixed(1)}%`;

  let thirdChip;
  if (hasFcf && Math.abs(totFcf) >= 1) {
    thirdChip = `FCF ${fmtMoney(totFcf, cur)}`;
  } else if (lastA.opm_pct != null && !marginChip.startsWith('OpM')) {
    thirdChip = `OpM ${Number(lastA.opm_pct).toFixed(1)}%`;
  } else if (lastA.nim_pct != null) {
    thirdChip = `NIM ${Number(lastA.nim_pct).toFixed(1)}%`;
  } else {
    thirdChip = `${lastA.short || lastA.id} ${fmtMoney(lastA.rev, cur)}`;
  }

  const period = String(cfg.periodLabel || cfg.shortSpan || '').replace(/\s*—\s*/g, ' – ');
  const quartersLabel = `${quarters.length} ${isSemi ? '半年度' : '季度'} · ${annuals.length} 财年`;
  const thesisZh = cleanThesis(cfg.hero?.prose || cfg.hero?.title || `${cfg.companyZh} 十年全量财报全景深度分析。`);
  const thesisEn = `${cfg.companyEn} ${period} audited financial monograph (${quarters.length} periods · ${marginChip}).`;

  cards[f] = {
    file: f,
    ticker: cfg.ticker,
    zhName: cfg.companyZh,
    enName: cfg.companyEn,
    period,
    quartersLabel,
    grade: cfg.grade || 'A',
    rev10Y: revChip,
    marginLabel: marginChip,
    fcfLabel: thirdChip,
    thesisZh,
    thesisEn,
  };
}

const out = `// Auto-generated from all ${Object.keys(cards).length} Material UI Ten-Year Financial Monographs.
// Regenerate via: node scripts/generate-monograph-cards.mjs

export interface MonographCardMeta {
  file: string;
  ticker: string;
  zhName: string;
  enName: string;
  period: string;
  quartersLabel: string;
  grade: string;
  rev10Y: string;
  marginLabel: string;
  fcfLabel: string;
  thesisZh: string;
  thesisEn: string;
}

export const MONOGRAPH_CARDS_BY_FILE: Record<string, MonographCardMeta> = ${JSON.stringify(cards, null, 2)};
`;

fs.writeFileSync(outPath, out, 'utf8');
console.log(`Generated ${outPath} with ${Object.keys(cards).length} ten-year financial monograph cards.`);
