export interface CatalogCategory {
  id: string;
  zh: string;
  en: string;
}

export interface CatalogEntity {
  id: string;
  ticker: string;
  zh: string;
  en: string;
  sub: string;
}

export interface CatalogReport {
  file: string;
  entity: string;
  cats: string[];
  zhTitle: string;
  enTitle: string;
  seriesId?: string;
  seriesZh?: string;
  seriesEn?: string;
}

export interface ReportsCatalog {
  cats: CatalogCategory[];
  entities: CatalogEntity[];
  reports: CatalogReport[];
}

declare global {
  interface Window {
    ANAN_REPORTS_CATALOG?: ReportsCatalog;
  }
}

export function getCatalog(): ReportsCatalog {
  return (
    window.ANAN_REPORTS_CATALOG ?? {
      cats: [],
      entities: [],
      reports: [],
    }
  );
}

export function isTenYearFinancialHub(report: CatalogReport): boolean {
  if (!report.cats.includes('fin')) return false;
  if (/2026\s*Q3\s*财报全景/i.test(report.zhTitle)) return false;
  return /近十年|十年.*季|10年.*季|财报全景|财务专论|财务中枢|年度财报深度分析.*中枢/i.test(
    report.zhTitle
  );
}

export interface FlagshipHub {
  file: string;
  entityId: string;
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
  refactored: boolean;
}

export const FLAGSHIP_FINANCIAL_HUBS: FlagshipHub[] = [
  {
    file: 'drv_aapl_08.html',
    entityId: 'apple',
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
    thesisEn: '40 straight quarters of Services growth to $123.3B, 50% GM milestone, and $769.9B buybacks.',
    refactored: true,
  },
  {
    file: 'drv_msft_12.html',
    entityId: 'msft',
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
    thesisEn: 'Intelligent Cloud + Productivity flywheel compounding enterprise software and AI infrastructure.',
    refactored: true,
  },
  {
    file: 'drv_nvda_05.html',
    entityId: 'nvda',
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
    thesisEn: 'Transformation from gaming GPUs to global AI compute infrastructure with ~75% gross margins.',
    refactored: true,
  },
  {
    file: 'drv_google_12.html',
    entityId: 'google',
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
    thesisEn: 'Search & YouTube cash engines powering profitable Google Cloud scaling and full-stack TPU AI.',
    refactored: true,
  },
  {
    file: 'drv_meta_13.html',
    entityId: 'meta',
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
    thesisEn: 'Post-Year-of-Efficiency operating leverage fueled by AI-driven ad ranking across 3.3B+ DAP.',
    refactored: true,
  },
  {
    file: 'drv_tsmc_03.html',
    entityId: 'tsmc',
    ticker: 'TSM',
    zhName: '台积电 TSMC',
    enName: 'TSMC (2330 / TSM)',
    period: 'FY2016 – FY2026 Q3',
    quartersLabel: '43 季度 · 10+ 财年',
    grade: 'A',
    rev10Y: '先进制程 2nm/3nm',
    marginLabel: 'GM 60%+',
    fcfLabel: '$128.2B 现金壁垒',
    thesisZh: '全球先进晶圆代工绝对霸主，3nm/2nm 产能满载与 HPC 需求驱动毛利率阶梯跃升。',
    thesisEn: 'Unrivaled leading-edge foundry monopoly as 3nm/2nm and HPC drive structural margin expansion.',
    refactored: true,
  },
];

export const INVESTOR_ENTITY_IDS = new Set([
  'buffett',
  'munger',
  'graham',
  'duan',
  'lilu',
  'lynch',
  'musk',
  'jobs',
]);
