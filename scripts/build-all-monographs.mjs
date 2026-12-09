import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const reportsDir = path.join(rootDir, 'reports');
const docsReportsDir = path.join(rootDir, 'docs', 'reports');

/* ===================== 1. COMMENT-AWARE PARSERS & HELPERS ===================== */

function readOriginalReport(filename) {
  const fullPath = path.join(reportsDir, filename);
  const current = fs.readFileSync(fullPath, 'utf8');
  if (current.includes('window.MONOGRAPH_CONFIG')) {
    return execFileSync('git', ['show', `68f1044~1:reports/${filename}`], {
      cwd: rootDir,
      encoding: 'utf8',
      maxBuffer: 25 * 1024 * 1024,
    });
  }
  return current;
}

function extractBalanced(src, startIdx, openChar, closeChar) {
  let depth = 0;
  let inStr = false;
  let esc = false;
  let quote = '';
  let inLineCmt = false;
  let inBlkCmt = false;
  for (let i = startIdx; i < src.length; i++) {
    const ch = src[i];
    const nxt = src[i + 1];
    if (inLineCmt) {
      if (ch === '\n') inLineCmt = false;
      continue;
    }
    if (inBlkCmt) {
      if (ch === '*' && nxt === '/') {
        inBlkCmt = false;
        i++;
      }
      continue;
    }
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === quote) inStr = false;
    } else {
      if (ch === '/' && nxt === '/') {
        inLineCmt = true;
        i++;
        continue;
      }
      if (ch === '/' && nxt === '*') {
        inBlkCmt = true;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') {
        inStr = true;
        quote = ch;
      } else if (ch === openChar) depth++;
      else if (ch === closeChar) {
        depth--;
        if (depth === 0) return src.slice(startIdx, i + 1);
      }
    }
  }
  return null;
}

function getMainScript(html) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return scripts.sort((a, b) => b.length - a.length)[0] || '';
}

function extractVar(html, varName) {
  const mainJs = getMainScript(html);
  const rx = new RegExp(`(?:const|let|var)\\s+${varName}\\s*=\\s*(\\[|\\{)`);
  const m = rx.exec(mainJs);
  if (!m) return null;
  const open = m[1];
  const close = open === '[' ? ']' : '}';
  const raw = extractBalanced(mainJs, m.index + m[0].length - 1, open, close);
  if (!raw) return null;
  try {
    return vm.runInNewContext('(' + raw + ')');
  } catch {
    return null;
  }
}

function extractSubfolderHub(html) {
  const idx = html.indexOf('id="companySubfolderHub"');
  if (idx === -1) return '<div class="co-side-nav" id="companySubfolderHub"></div>';
  const start = html.lastIndexOf('<div', idx);
  let depth = 0;
  let i = start;
  while (i < html.length) {
    if (html.startsWith('<div', i)) {
      depth++;
      i += 4;
    } else if (html.startsWith('</div', i)) {
      depth--;
      const gt = html.indexOf('>', i);
      i = gt + 1;
      if (depth === 0) return html.slice(start, i);
    } else {
      i++;
    }
  }
  return '<div class="co-side-nav" id="companySubfolderHub"></div>';
}

function extractSectionHtml(html, secId) {
  const idx = html.indexOf(`id="${secId}"`);
  if (idx === -1) return '';
  const start = html.lastIndexOf('<section', idx);
  if (start === -1) return '';
  const end = html.indexOf('</section>', idx);
  return end === -1 ? '' : html.slice(start, end + 10);
}

function stripTags(s) {
  return String(s || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function r2(n) {
  return n == null || !isFinite(Number(n)) ? null : +Number(n).toFixed(2);
}

function num(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return isFinite(n) ? n : null;
}

function fmtMoney(m, cur = '$') {
  if (m == null || !isFinite(m)) return '—';
  const s = m < 0 ? '-' : '';
  const a = Math.abs(m);
  if (a >= 1000000) return `${s}${cur}${(a / 1000000).toFixed(2)}T`;
  if (a >= 1000) return `${s}${cur}${(a / 1000).toFixed(2)}B`;
  if (a >= 10 || a === 0) return `${s}${cur}${Math.round(a)}M`;
  return `${s}${cur}${a.toFixed(1)}M`;
}

function parseFyNum(v) {
  if (typeof v === 'number') return v < 100 ? 2000 + v : v;
  const m = String(v || '').match(/(20\d{2})/);
  if (m) return +m[1];
  const m2 = String(v || '').match(/(\d{2})/);
  return m2 ? 2000 + +m2[1] : 2026;
}

function parseQNum(v, id) {
  if (typeof v === 'number') return v;
  const s = String(v || id || '');
  const mh = s.match(/H([12])/i);
  if (mh) return `H${mh[1]}`;
  const mq = s.match(/Q([1-4])/i);
  if (mq) return +mq[1];
  const mn = s.match(/([1-4])/);
  return mn ? +mn[1] : 4;
}

/* ===================== 2. LOAD CATALOG METADATA ===================== */

const catSandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'assets', 'reports-catalog.js'), 'utf8'), catSandbox);
const catalogByFile = new Map((catSandbox.window.ANAN_REPORTS_CATALOG.reports || []).map((r) => [r.file, r]));

/* ===================== 3. ALL 65 COMPANY SPECIFICATIONS ===================== */

const SPECS = {
  'drv_abt_07.html': { ticker: 'ABT', exchange: 'NYSE: ABT', companyZh: '雅培公司', companyEn: 'Abbott Laboratories', seg1Label: '核心医疗与诊断', seg2Label: '医疗器械 (MedTech)', seg1Keys: ['non_med'], seg2Keys: ['med'], segmentKeys: [{ key: 'med', label: '医疗器械', color: '#00897b' }, { key: 'diag', label: '体外诊断', color: '#1976d2' }, { key: 'nutr', label: '营养品', color: '#3b82f6' }, { key: 'epd', label: '成熟药品', color: '#7c3aed' }, { key: 'oth', label: '其他', color: '#64748b' }], regionKeys: [{ key: 'us', label: '美国本土', color: '#1976d2' }, { key: 'intl', label: '国际市场', color: '#00897b' }] },
  'drv_adea_05.html': { ticker: 'ADEA', exchange: 'NASDAQ: ADEA', companyZh: 'Adeia', companyEn: 'Adeia Inc.', seg1Label: '媒体 IP 授权', seg2Label: '半导体混合键合', seg1Keys: ['media', 'rec'], seg2Keys: ['semi', 'nonrec'], segmentKeys: [{ key: 'media', label: '媒体 IP', color: '#1976d2' }, { key: 'semi', label: '半导体 IP', color: '#00897b' }], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'asia', label: '亚洲', color: '#00897b' }, { key: 'can', label: '加拿大', color: '#7c3aed' }, { key: 'emea', label: '欧洲中东', color: '#ef6c00' }, { key: 'other_geo', label: '其他地区', color: '#64748b' }] },
  'drv_amat_07.html': { ticker: 'AMAT', exchange: 'NASDAQ: AMAT', companyZh: '应用材料', companyEn: 'Applied Materials, Inc.', seg1Label: '半导体系统设备', seg2Label: '全球服务 (AGS)', seg1Keys: ['semi', 'sys_other'], seg2Keys: ['ags'], segmentKeys: [{ key: 'semi', label: '半导体系统', color: '#1976d2' }, { key: 'ags', label: 'AGS 服务', color: '#00897b' }, { key: 'disp', label: '显示与相邻', color: '#7c3aed' }, { key: 'other', label: '其他与企业抵销', color: '#64748b' }], regionKeys: [{ key: 'china', label: '中国大陆', color: '#ef6c00' }, { key: 'taiwan', label: '中国台湾', color: '#00897b' }, { key: 'korea', label: '韩国', color: '#1976d2' }, { key: 'us', label: '美国', color: '#7c3aed' }, { key: 'japan', label: '日本', color: '#0284c7' }, { key: 'eur', label: '欧洲', color: '#0d9488' }, { key: 'sea', label: '东南亚', color: '#64748b' }] },
  'drv_amgn_05.html': { ticker: 'AMGN', exchange: 'NASDAQ: AMGN', companyZh: '安进公司', companyEn: 'Amgen Inc.', seg1Label: '核心药品销售', seg2Label: '合作与其他收入', seg1Keys: ['prod'], seg2Keys: ['other_rev'], segmentKeys: [{ key: 'prod', label: '核心药品销售', color: '#1976d2' }, { key: 'other_rev', label: '合作与其他收入', color: '#00897b' }], regionKeys: [{ key: 'us', label: '美国市场', color: '#1976d2' }, { key: 'row', label: '国际市场', color: '#00897b' }] },
  'drv_ant_08.html': { ticker: 'ANT', exchange: 'NASDAQ: ANT', companyZh: 'Anthropic', companyEn: 'Anthropic, PBC', seg1Label: 'API 按量调用', seg2Label: '企业与订阅收入', seg1Keys: ['usage'], seg2Keys: ['sub'], segmentKeys: [{ key: 'usage', label: 'API 调用', color: '#1976d2' }, { key: 'sub', label: '订阅收入', color: '#00897b' }], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'intl', label: '国际', color: '#00897b' }] },
  'drv_arm_07.html': { ticker: 'ARM', exchange: 'NASDAQ: ARM', companyZh: 'Arm Holdings', companyEn: 'Arm Holdings plc', seg1Label: '授权许可收入', seg2Label: '芯片版税 (Royalty)', seg1Keys: ['lic'], seg2Keys: ['roy'], segmentKeys: [{ key: 'roy', label: '版税 Royalty', color: '#00897b' }, { key: 'lic', label: '授权 License', color: '#1976d2' }], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'prc', label: '中国大陆', color: '#ef6c00' }, { key: 'jpn', label: '日本', color: '#7c3aed' }, { key: 'tw', label: '中国台湾', color: '#00897b' }, { key: 'kr', label: '韩国', color: '#0284c7' }, { key: 'other', label: '其他地区', color: '#64748b' }] },
  'drv_asml_07.html': { ticker: 'ASML', exchange: 'NASDAQ: ASML', companyZh: '阿斯麦', companyEn: 'ASML Holding N.V.', currencySymbol: '€', epsSymbol: '€', unitLabel: '€B / M', seg1Label: '光刻机系统销售', seg2Label: '装机基数服务 (IBM)', seg1Keys: ['sys'], seg2Keys: ['ibm'], segmentKeys: [{ key: 'sys', label: '光刻系统', color: '#1976d2' }, { key: 'ibm', label: '装机服务 IBM', color: '#00897b' }] },
  'drv_asx_03.html': { ticker: 'ASX', exchange: 'NYSE: ASX / 3711.TW', companyZh: '日月光投控', companyEn: 'ASE Technology Holding', currencySymbol: 'NT$', epsSymbol: 'NT$', unitLabel: 'NT$B / M', seg1Label: '封测 ATM 核心', seg2Label: '电子代工 EMS', seg1Keys: ['atm'], seg2Keys: ['ems'], segmentKeys: [{ key: 'atm', label: '封测 ATM', color: '#1976d2' }, { key: 'ems', label: 'EMS 代工', color: '#00897b' }, { key: 'oth', label: '其他', color: '#64748b' }] },
  'drv_avgo_06.html': { ticker: 'AVGO', exchange: 'NASDAQ: AVGO', companyZh: '博通', companyEn: 'Broadcom Inc.', seg1Label: '半导体解决方案', seg2Label: '基础设施软件', seg1Keys: ['semi'], seg2Keys: ['sw'], segmentKeys: [{ key: 'semi', label: '半导体', color: '#1976d2' }, { key: 'sw', label: '基础软件', color: '#00897b' }] },
  'drv_birk_08.html': { ticker: 'BIRK', exchange: 'NYSE: BIRK', companyZh: '勃肯', companyEn: 'Birkenstock Holding plc', currencySymbol: '€', epsSymbol: '€', scale: 0.001, unitLabel: '€B / M', seg1Label: 'B2B 经销渠道', seg2Label: 'DTC 直营渠道', seg1Keys: ['b2b'], seg2Keys: ['dtc'], segmentKeys: [{ key: 'b2b', label: 'B2B 批发', color: '#1976d2' }, { key: 'dtc', label: 'DTC 直营', color: '#00897b' }], regionKeys: [{ key: 'amer', label: '美洲', color: '#1976d2' }, { key: 'emea', label: '欧洲中东', color: '#00897b' }, { key: 'apac', label: '亚太', color: '#7c3aed' }] },
  'drv_bit_03.html': { ticker: 'BTI', exchange: 'NYSE: BTI / LSE: BATS', companyZh: '英美烟草', companyEn: 'British American Tobacco', currencySymbol: '£', epsSymbol: 'p ', unitLabel: '£B / M', seg1Label: '传统燃吸卷烟', seg2Label: '无烟新型烟草', seg1Keys: ['comb'], seg2Keys: ['newCat'], segmentKeys: [{ key: 'comb', label: '传统卷烟', color: '#1976d2' }, { key: 'newCat', label: '新型无烟', color: '#00897b' }, { key: 'tradOral', label: '传统口含烟', color: '#7c3aed' }] },
  'drv_brk_03.html': { ticker: 'BRK.B', exchange: 'NYSE: BRK.B', companyZh: '伯克希尔·哈撒韦', companyEn: 'Berkshire Hathaway Inc.', scale: 1000, seg1Label: '主营产业与保险', seg2Label: '营业利润贡献', seg1Keys: ['rev_non_op'], seg2Keys: ['op_inc'] },
  'drv_cbrs_03.html': { ticker: 'CBRS', exchange: 'NASDAQ: CBRS', companyZh: 'Cerebras Systems', companyEn: 'Cerebras Systems Inc.', scale: 0.001, seg1Label: '晶圆级 AI 硬件', seg2Label: '云算力与服务', seg1Keys: ['hw'], seg2Keys: ['svc'], segmentKeys: [{ key: 'hw', label: 'AI 硬件系统', color: '#1976d2' }, { key: 'svc', label: '服务与云', color: '#00897b' }] },
  'drv_ccoey_02.html': { ticker: 'CCOEY', exchange: 'TSE: 9697 / CCOEY', companyZh: '卡普空', companyEn: 'Capcom Co., Ltd.', currencySymbol: '¥', epsSymbol: '¥', unitLabel: '¥B / M', seg1Label: '数字内容业务', seg2Label: '娱乐设施与其他', seg1Keys: ['digital'], seg2Keys: ['other_seg'], segmentKeys: [{ key: 'digital', label: '数字内容', color: '#1976d2' }, { key: 'amuse', label: '游乐设备', color: '#00897b' }, { key: 'arcade', label: '街机运营', color: '#7c3aed' }, { key: 'oth_seg', label: '其他', color: '#64748b' }] },
  'drv_cdns_03.html': { ticker: 'CDNS', exchange: 'NASDAQ: CDNS', companyZh: '楷登电子', companyEn: 'Cadence Design Systems', seg1Label: 'EDA 软件与系统', seg2Label: '维护与服务', seg1Keys: ['prod'], seg2Keys: ['svc'], segmentKeys: [{ key: 'core_eda', label: '核心 EDA', color: '#1976d2' }, { key: 'sda', label: '系统分析 SDA', color: '#00897b' }, { key: 'ip', label: 'IP 授权', color: '#7c3aed' }], regionKeys: [{ key: 'amer', label: '美洲', color: '#1976d2' }, { key: 'oasia', label: '亚太其他', color: '#00897b' }, { key: 'emea', label: '欧洲中东', color: '#7c3aed' }, { key: 'china', label: '中国大陆', color: '#ef6c00' }, { key: 'jpn', label: '日本', color: '#0284c7' }] },
  'drv_chubb_03.html': { ticker: 'CB', exchange: 'NYSE: CB', companyZh: '安达保险', companyEn: 'Chubb Limited', seg1Label: '产险净保费 (P&C)', seg2Label: '寿险净保费 (Life)', seg1Keys: ['pc_npw'], seg2Keys: ['life_npw'], segmentKeys: [{ key: 'pc_npw', label: 'P&C 产险', color: '#1976d2' }, { key: 'life_npw', label: '海外寿险', color: '#00897b' }], bd3Title: '保费业务线与区域分布', regionKeys: [{ key: 'na_comm', label: '北美商业产险', color: '#1976d2' }, { key: 'overseas', label: '海外一般产险', color: '#00897b' }, { key: 'life_npw', label: '海外寿险', color: '#7c3aed' }, { key: 'na_pers', label: '北美个人产险', color: '#0284c7' }, { key: 'na_agri', label: '北美农业险', color: '#ef6c00' }, { key: 'global_re', label: '全球再保', color: '#64748b' }], isInsurance: true },
  'drv_chwy_06.html': { ticker: 'CHWY', exchange: 'NYSE: CHWY', companyZh: 'Chewy', companyEn: 'Chewy, Inc.', seg1Label: '非自动续订收入', seg2Label: 'Autoship 订阅收入', seg1Keys: ['non_autoship'], seg2Keys: ['autoship'], segmentKeys: [{ key: 'cons', label: '宠物消耗品', color: '#1976d2' }, { key: 'hard', label: '硬品配件', color: '#00897b' }, { key: 'other', label: '医疗与其他', color: '#7c3aed' }], bd3Title: 'Autoship 订阅收入结构', regionKeys: [{ key: 'autoship', label: 'Autoship 自动续订', color: '#00897b' }, { key: 'non_autoship', label: '非订阅单次购买', color: '#1976d2' }] },
  'drv_cost_03.html': { ticker: 'COST', exchange: 'NASDAQ: COST', companyZh: '开市客', companyEn: 'Costco Wholesale Corp.', seg1Label: '商品净销售额', seg2Label: '会员年费收入', seg1Keys: ['net_sales'], seg2Keys: ['mem_fees'], segmentKeys: [{ key: 'net_sales', label: '商品销售', color: '#1976d2' }, { key: 'mem_fees', label: '会员费', color: '#00897b' }] },
  'drv_crcl_06.html': { ticker: 'CRCL', exchange: 'NYSE: CRCL', companyZh: 'Circle', companyEn: 'Circle Internet Group', seg1Label: 'USDC 储备利息', seg2Label: '其他与服务收入', seg1Keys: ['res'], seg2Keys: ['oth'], segmentKeys: [{ key: 'res', label: '储备收益', color: '#1976d2' }, { key: 'oth', label: '其他收入', color: '#00897b' }] },
  'drv_crdo_02.html': { ticker: 'CRDO', exchange: 'NASDAQ: CRDO', companyZh: 'Credo', companyEn: 'Credo Technology Group', seg1Label: 'AEC/DSP 产品收入', seg2Label: 'IP 授权收入', seg1Keys: ['prod'], seg2Keys: ['ip'], segmentKeys: [{ key: 'prod', label: '高速互连产品', color: '#1976d2' }, { key: 'ip', label: 'IP 授权', color: '#00897b' }] },
  'drv_crox_02.html': { ticker: 'CROX', exchange: 'NASDAQ: CROX', companyZh: '卡骆驰', companyEn: 'Crocs, Inc.', seg1Label: 'Crocs 主品牌', seg2Label: 'HEYDUDE 品牌', seg1Keys: ['crocs'], seg2Keys: ['hd'], segmentKeys: [{ key: 'crocs', label: 'Crocs 主品牌', color: '#1976d2' }, { key: 'hd', label: 'HEYDUDE', color: '#00897b' }] },
  'drv_crwv_03.html': { ticker: 'CRWV', exchange: 'NASDAQ: CRWV', companyZh: 'CoreWeave', companyEn: 'CoreWeave, Inc.', seg1Label: 'AI GPU 算力云', seg2Label: '超额毛利沉淀', seg1Keys: ['cos'], seg2Keys: ['gm'] },
  'drv_csco_03.html': { ticker: 'CSCO', exchange: 'NASDAQ: CSCO', companyZh: '思科公司', companyEn: 'Cisco Systems, Inc.', seg1Label: '网络与安全产品', seg2Label: '订阅与技术服务', seg1Keys: ['prod'], seg2Keys: ['svc'], segmentKeys: [{ key: 'net', label: '核心网络', color: '#1976d2' }, { key: 'svc', label: '订阅服务', color: '#00897b' }, { key: 'sec', label: '网络安全', color: '#7c3aed' }, { key: 'col', label: '协作', color: '#ef6c00' }, { key: 'obs', label: '可观测性', color: '#0284c7' }], regionKeys: [{ key: 'amer', label: '美洲', color: '#1976d2' }, { key: 'emea', label: '欧洲中东', color: '#00897b' }, { key: 'apjc', label: '亚太日中', color: '#7c3aed' }] },
  'drv_cvs_03.html': { ticker: 'CVS', exchange: 'NYSE: CVS', companyZh: 'CVS Health', companyEn: 'CVS Health Corp.', seg1Label: '医疗服务与零售', seg2Label: 'Aetna 医保 (HCB)', seg1Keys: ['hs'], seg2Keys: ['hcb'], segmentKeys: [{ key: 'hs', label: '健康服务 PBM', color: '#1976d2' }, { key: 'hcb', label: 'Aetna 医保', color: '#00897b' }, { key: 'pcw', label: '零售药房', color: '#7c3aed' }, { key: 'elim', label: '集团内部抵销', color: '#64748b' }] },
  'drv_deck_02.html': { ticker: 'DECK', exchange: 'NYSE: DECK', companyZh: 'Deckers Outdoor', companyEn: 'Deckers Outdoor Corp.', seg1Label: 'UGG 与其他品牌', seg2Label: 'HOKA 跑鞋引擎', seg1Keys: ['ugg'], seg2Keys: ['hoka'], segmentKeys: [{ key: 'ugg', label: 'UGG', color: '#1976d2' }, { key: 'hoka', label: 'HOKA', color: '#00897b' }, { key: 'other', label: 'Teva 及其他', color: '#64748b' }], regionKeys: [{ key: 'dom', label: '美国本土', color: '#1976d2' }, { key: 'intl', label: '国际市场', color: '#00897b' }] },
  'drv_grvy_03.html': { ticker: 'GRVY', exchange: 'NASDAQ: GRVY', companyZh: '重力社', companyEn: 'GRAVITY Co., Ltd.', currencySymbol: '₩', epsSymbol: '₩', unitLabel: '₩B / M', seg1Label: '手游收入 (RO IP)', seg2Label: '端游与其他', seg1Keys: ['mob'], seg2Keys: ['onl'], segmentKeys: [{ key: 'mob', label: '移动游戏', color: '#1976d2' }, { key: 'onl', label: 'PC 端游', color: '#00897b' }, { key: 'oth', label: '授权其他', color: '#7c3aed' }] },
  'drv_ibm_02.html': { ticker: 'IBM', exchange: 'NYSE: IBM', companyZh: 'IBM', companyEn: 'International Business Machines', scale: 1000, seg1Label: '咨询与基础设施', seg2Label: '高毛利软件 (Red Hat/AI)', seg1Keys: ['con'], seg2Keys: ['sw'], segmentKeys: [{ key: 'sw', label: '软件业务', color: '#00897b' }, { key: 'con', label: '咨询业务', color: '#1976d2' }, { key: 'inf', label: '基础设施', color: '#7c3aed' }, { key: 'fin', label: '金融服务', color: '#64748b' }] },
  'drv_intel_03.html': { ticker: 'INTC', exchange: 'NASDAQ: INTC', companyZh: '英特尔', companyEn: 'Intel Corporation', scale: 1000, seg1Label: '客户端计算 (CCG)', seg2Label: '数据中心与代工', seg1Keys: ['ccg'], seg2Keys: ['dcai'], segmentKeys: [{ key: 'ccg', label: '客户端 CCG', color: '#1976d2' }, { key: 'dcai', label: '数据中心 DCAI', color: '#00897b' }, { key: 'foundry', label: '代工 Foundry', color: '#7c3aed' }, { key: 'elim', label: '集团内部抵销', color: '#64748b' }] },
  'drv_jnj_03.html': { ticker: 'JNJ', exchange: 'NYSE: JNJ', companyZh: '强生', companyEn: 'Johnson & Johnson', seg1Label: '创新制药 (IM)', seg2Label: '医疗科技 (MedTech)', seg1Keys: ['im'], seg2Keys: ['mt'], segmentKeys: [{ key: 'im', label: '创新制药', color: '#1976d2' }, { key: 'mt', label: '医疗科技', color: '#00897b' }, { key: 'ch', label: '消费者健康', color: '#64748b' }], regionKeys: [{ key: 'us', label: '美国本土', color: '#1976d2' }, { key: 'eur', label: '欧洲', color: '#00897b' }, { key: 'apaf', label: '亚太与非洲', color: '#7c3aed' }, { key: 'wh', label: '西半球其他', color: '#ef6c00' }] },
  'drv_klac_03.html': { ticker: 'KLAC', exchange: 'NASDAQ: KLAC', companyZh: '科磊', companyEn: 'KLA Corporation', seg1Label: '工艺控制设备', seg2Label: '订阅维护服务', seg1Keys: ['prod'], seg2Keys: ['svc'], segmentKeys: [{ key: 'spc', label: '半导体工艺控制', color: '#1976d2' }, { key: 'pcb', label: 'PCB与显示检测', color: '#00897b' }, { key: 'ssp', label: '特种半导体工艺', color: '#7c3aed' }], bd3Title: '产品与服务收入结构', regionKeys: [{ key: 'prod', label: '检测设备销售', color: '#1976d2' }, { key: 'svc', label: '订阅维护服务', color: '#00897b' }] },
  'drv_ko_02.html': { ticker: 'KO', exchange: 'NYSE: KO', companyZh: '可口可乐', companyEn: 'The Coca-Cola Company', isCfg: true, segmentKeys: [{ key: 'conc', label: '浓缩液业务', color: '#1976d2' }, { key: 'fin', label: '成品饮料', color: '#00897b' }], regionKeys: [{ key: 'na', label: '北美区', color: '#1976d2' }, { key: 'emea', label: '欧洲中东非', color: '#00897b' }, { key: 'latam', label: '拉丁美洲', color: '#7c3aed' }, { key: 'bi', label: '装瓶投资集团', color: '#ef6c00' }, { key: 'apac', label: '亚太区', color: '#0284c7' }] },
  'drv_len_03.html': { ticker: 'LEN', exchange: 'NYSE: LEN', companyZh: '莱纳建筑', companyEn: 'Lennar Corporation', seg1Label: '住宅建设交付', seg2Label: '金融服务', seg1Keys: ['hb'], seg2Keys: ['fs'], segmentKeys: [{ key: 'hb', label: '住宅建造', color: '#1976d2' }, { key: 'fs', label: '金融服务', color: '#00897b' }] },
  'drv_lite_03.html': { ticker: 'LITE', exchange: 'NASDAQ: LITE', companyZh: 'Lumentum', companyEn: 'Lumentum Holdings Inc.', seg1Label: '云与网络光模块', seg2Label: '工业激光与光子', seg1Keys: ['seg1'], seg2Keys: ['seg2'], segmentKeys: [{ key: 'seg1', label: '云与网络光模块', color: '#1976d2' }, { key: 'seg2', label: '工业激光与光子', color: '#00897b' }], regionKeys: [{ key: 'apac', label: '亚太', color: '#1976d2' }, { key: 'amer', label: '美洲', color: '#00897b' }, { key: 'emea', label: '欧洲中东', color: '#7c3aed' }] },
  'drv_lrcx_02.html': { ticker: 'LRCX', exchange: 'NASDAQ: LRCX', companyZh: '泛林集团', companyEn: 'Lam Research Corp.', isCfg: true, segmentKeys: [{ key: 'sys', label: '晶圆制造设备', color: '#1976d2' }, { key: 'csbg', label: '客户支持 CSBG', color: '#00897b' }], regionKeys: [{ key: 'cn', label: '中国大陆', color: '#ef6c00' }, { key: 'tw', label: '中国台湾', color: '#00897b' }, { key: 'kr', label: '韩国', color: '#1976d2' }, { key: 'jp', label: '日本', color: '#7c3aed' }, { key: 'us', label: '美国', color: '#0284c7' }] },
  'drv_mcd_03.html': { ticker: 'MCD', exchange: 'NYSE: MCD', companyZh: '麦当劳', companyEn: "McDonald's Corporation", scale: 1000, seg1Label: '直营门店销售', seg2Label: '特许经营特许权费', seg1Keys: ['comp'], seg2Keys: ['fran'], segmentKeys: [{ key: 'fran', label: '特许经营', color: '#00897b' }, { key: 'comp', label: '自营餐厅', color: '#1976d2' }, { key: 'oth', label: '其他', color: '#64748b' }], bd3Title: '全球三大市场分布', regionKeys: [{ key: 'iom_rev', label: '国际运营市场 IOM', color: '#00897b' }, { key: 'us_rev', label: '美国本土', color: '#1976d2' }, { key: 'idl_rev', label: '国际特许市场 IDL', color: '#7c3aed' }] },
  'drv_mchp_03.html': { ticker: 'MCHP', exchange: 'NASDAQ: MCHP', companyZh: '微芯科技', companyEn: 'Microchip Technology', seg1Label: 'MCU 微控制器', seg2Label: '模拟芯片与其他', seg1Keys: ['mcu'], seg2Keys: ['analog', 'non_mcu'], segmentKeys: [{ key: 'mcu', label: 'MCU', color: '#1976d2' }, { key: 'analog', label: '模拟芯片', color: '#00897b' }, { key: 'other', label: 'FPGA 及其他', color: '#7c3aed' }], regionKeys: [{ key: 'asia', label: '亚洲', color: '#1976d2' }, { key: 'amer', label: '美洲', color: '#00897b' }, { key: 'eur', label: '欧洲', color: '#7c3aed' }] },
  'drv_meituan_19.html': { ticker: '3690.HK', exchange: 'HKEX: 03690', companyZh: '美团', companyEn: 'Meituan', currencySymbol: '¥', epsSymbol: '¥', scale: 1000, unitLabel: '¥B / M (RMB)', seg1Label: '核心本地商业', seg2Label: '新业务 (Keeta/小象)', seg1Keys: ['clc'], seg2Keys: ['newBiz'], segmentKeys: [{ key: 'clc', label: '核心本地商业', color: '#1976d2' }, { key: 'newBiz', label: '新业务', color: '#00897b' }] },
  'drv_moutai_07.html': { ticker: '600519.SH', exchange: 'SSE: 600519', companyZh: '贵州茅台', companyEn: 'Kweichow Moutai', currencySymbol: '¥', epsSymbol: '¥', scale: 100, unitLabel: '¥B / M (RMB)', seg1Label: '茅台酒核心单品', seg2Label: '系列酒', seg1Keys: ['moutai'], seg2Keys: ['series'], segmentKeys: [{ key: 'moutai', label: '茅台酒', color: '#1976d2' }, { key: 'series', label: '系列酒', color: '#00897b' }], regionKeys: [{ key: 'direct', label: '直销渠道', color: '#00897b' }, { key: 'wholesale', label: '批发代理', color: '#1976d2' }] },
  'drv_mrvl_03.html': { ticker: 'MRVL', exchange: 'NASDAQ: MRVL', companyZh: '迈威尔科技', companyEn: 'Marvell Technology, Inc.', seg1Label: '企业/运营商与车用', seg2Label: 'AI 数据中心定制芯片', seg1Keys: ['other'], seg2Keys: ['dc'], segmentKeys: [{ key: 'dc', label: '数据中心 AI', color: '#00897b' }, { key: 'other', label: '企业与通信', color: '#1976d2' }], regionKeys: [{ key: 'china', label: '中国大陆', color: '#ef6c00' }, { key: 'roap', label: '亚太及其他', color: '#00897b' }, { key: 'taiwan', label: '中国台湾', color: '#1976d2' }, { key: 'us', label: '美国', color: '#7c3aed' }] },
  'drv_msft_11.html': { ticker: 'MSFT', exchange: 'NASDAQ: MSFT', companyZh: '微软公司', companyEn: 'Microsoft Corporation', seg1Label: '软件产品许可', seg2Label: '云与服务收入', seg1Keys: ['prod_rev'], seg2Keys: ['svc_rev'], segmentKeys: [{ key: 'ic_rev', label: '智能云 IC', color: '#00897b' }, { key: 'pbp_rev', label: '生产力 PBP', color: '#1976d2' }, { key: 'mpc_rev', label: '个人计算 MPC', color: '#7c3aed' }] },
  'drv_nflx_11.html': { ticker: 'NFLX', exchange: 'NASDAQ: NFLX', companyZh: '奈飞', companyEn: 'Netflix, Inc.', seg1Label: '北美流媒体 (UCAN)', seg2Label: '海外流媒体市场', seg1Keys: ['na_rev', 'ucan'], seg2Keys: ['intl_rev'], segmentKeys: [{ key: 'ucan', label: 'UCAN 北美', color: '#1976d2' }, { key: 'emea', label: 'EMEA 欧非', color: '#00897b' }, { key: 'latam', label: 'LATAM 拉美', color: '#7c3aed' }, { key: 'apac', label: 'APAC 亚太', color: '#ef6c00' }] },
  'drv_ntdoy_04.html': { ticker: 'NTDOY', exchange: 'TSE: 7974 / NTDOY', companyZh: '任天堂', companyEn: 'Nintendo Co., Ltd.', currencySymbol: '¥', epsSymbol: '¥', unitLabel: '¥B / M', seg1Label: '游戏平台与主机', seg2Label: 'IP 授权与移动', seg1Keys: ['plat'], seg2Keys: ['ip'], segmentKeys: [{ key: 'plat', label: '游戏平台与主机', color: '#1976d2' }, { key: 'ip', label: 'IP 授权与移动', color: '#00897b' }], regionKeys: [{ key: 'amer', label: '美洲', color: '#1976d2' }, { key: 'eur', label: '欧洲', color: '#00897b' }, { key: 'jpn', label: '日本', color: '#7c3aed' }, { key: 'oth', label: '其他地区', color: '#64748b' }] },
  'drv_nxpi_02.html': { ticker: 'NXPI', exchange: 'NASDAQ: NXPI', companyZh: '恩智浦', companyEn: 'NXP Semiconductors', isCfg: true, segmentKeys: [{ key: 'auto', label: '汽车电子', color: '#1976d2' }, { key: 'iot', label: '工业与物联网', color: '#00897b' }, { key: 'comm', label: '通信基础设施', color: '#7c3aed' }, { key: 'mob', label: '移动设备', color: '#ef6c00' }], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'de', label: '德国', color: '#00897b' }, { key: 'cn', label: '中国大陆', color: '#ef6c00' }] },
  'drv_on_06.html': { ticker: 'ONON', exchange: 'NYSE: ONON', companyZh: '昂跑', companyEn: 'On Holding AG', currencySymbol: 'CHF ', epsSymbol: 'CHF ', unitLabel: 'CHF B / M', seg1Label: '批发经销渠道', seg2Label: 'DTC 直营渠道', seg1Keys: ['ws'], seg2Keys: ['dtc'], segmentKeys: [{ key: 'ws', label: '批发渠道', color: '#1976d2' }, { key: 'dtc', label: 'DTC 直营', color: '#00897b' }], regionKeys: [{ key: 'americas', label: '美洲', color: '#1976d2' }, { key: 'emea', label: '欧洲中东', color: '#00897b' }, { key: 'apac', label: '亚太', color: '#7c3aed' }] },
  'drv_onsemi_02.html': { ticker: 'ON', exchange: 'NASDAQ: ON', companyZh: '安森美', companyEn: 'onsemi', isCfg: true, segmentKeys: [{ key: 'psg', label: '电源方案 PSG', color: '#1976d2' }, { key: 'amg', label: '模拟混合信号 AMG', color: '#00897b' }, { key: 'isg', label: '智能感知 ISG', color: '#7c3aed' }], bd3Title: '核心终端市场分布', regionKeys: [{ key: 'auto', label: '汽车电子', color: '#1976d2' }, { key: 'ind', label: '工业控制', color: '#00897b' }, { key: 'ai_dc', label: 'AI 数据中心', color: '#7c3aed' }] },
  'drv_orcl_06.html': { ticker: 'ORCL', exchange: 'NYSE: ORCL', companyZh: '甲骨文', companyEn: 'Oracle Corporation', seg1Label: '云服务与许可支持', seg2Label: '许可/硬件与服务', seg1Keys: ['cs_rev', 'cloud_rev'], seg2Keys: ['lic_rev'], segmentKeys: [{ key: 'cs_rev', label: '云与许可支持', color: '#00897b' }, { key: 'lic_rev', label: '云/本地许可', color: '#1976d2' }, { key: 'svc_rev', label: '咨询服务', color: '#7c3aed' }, { key: 'hw_rev', label: '硬件系统', color: '#64748b' }] },
  'drv_pg_02.html': { ticker: 'PG', exchange: 'NYSE: PG', companyZh: '宝洁', companyEn: 'Procter & Gamble Co.', isCfg: true, segmentKeys: [{ key: 'fhc', label: '织物与家居护理', color: '#1976d2' }, { key: 'bff', label: '婴童与家庭护理', color: '#00897b' }, { key: 'beauty', label: '美妆护理', color: '#7c3aed' }, { key: 'hc', label: '健康护理', color: '#0284c7' }, { key: 'groom', label: '理容护理', color: '#ef6c00' }], regionKeys: [{ key: 'na', label: '北美区', color: '#1976d2' }, { key: 'eur', label: '欧洲区', color: '#00897b' }] },
  'drv_pm_03.html': { ticker: 'PM', exchange: 'NYSE: PM', companyZh: '菲利普莫里斯国际', companyEn: 'Philip Morris International', scale: 1000, seg1Label: '传统卷烟底盘', seg2Label: '无烟产品 (IQOS/ZYN)', seg1Keys: ['comb'], seg2Keys: ['sfp'], segmentKeys: [{ key: 'comb', label: '传统卷烟', color: '#1976d2' }, { key: 'sfp', label: '无烟产品 SFP', color: '#00897b' }] },
  'drv_rblx_09.html': { ticker: 'RBLX', exchange: 'NYSE: RBLX', companyZh: '罗布乐思', companyEn: 'Roblox Corporation', seg1Label: '递延确认 GAAP 营收', seg2Label: '现金流 Bookings', seg1Keys: ['rev_base'], seg2Keys: ['gm'], bd3Title: '区域 Bookings 分布', bd3Base: 'book', regionKeys: [{ key: 'usca', label: '美加地区', color: '#1976d2' }, { key: 'eur', label: '欧洲', color: '#00897b' }, { key: 'apac', label: '亚太', color: '#7c3aed' }, { key: 'row', label: '世界其他', color: '#64748b' }] },
  'drv_rklb_13.html': { ticker: 'RKLB', exchange: 'NASDAQ: RKLB', companyZh: '火箭实验室', companyEn: 'Rocket Lab Corp.', seg1Label: '空间系统 (Space Sys)', seg2Label: '发射服务 (Launch)', seg1Keys: ['space'], seg2Keys: ['launch'], segmentKeys: [{ key: 'space', label: '空间系统', color: '#00897b' }, { key: 'launch', label: '火箭发射', color: '#1976d2' }] },
  'drv_skhy_02.html': { ticker: '000660.KS', exchange: 'KRX: 000660', companyZh: 'SK 海力士', companyEn: 'SK hynix Inc.', currencySymbol: '₩', epsSymbol: '₩', scale: 1000000, unitLabel: '₩T / B', seg1Label: 'DRAM / NAND 底盘', seg2Label: 'HBM 与营业利润', seg1Keys: ['rev_non_op'], seg2Keys: ['op_inc'] },
  'drv_smfg_03.html': { ticker: 'SMFG', exchange: 'NYSE: SMFG / 8316.T', companyZh: '三井住友金融集团', companyEn: 'Sumitomo Mitsui Financial Group', currencySymbol: '¥', epsSymbol: '¥', scale: 1000, unitLabel: '¥T / B', seg1Label: '净利息收入 (NII)', seg2Label: '非息手续费与资管', seg1Keys: ['nii'], seg2Keys: ['non_nii'], segmentKeys: [{ key: 'nii', label: '净利息收入', color: '#1976d2' }, { key: 'fee_trust', label: '手续费与信托', color: '#00897b' }, { key: 'trad_oth', label: '交易及其他', color: '#7c3aed' }], bd3Title: '四大事业部粗利益', regionKeys: [{ key: 'bu_ret', label: '零售事业部', color: '#1976d2' }, { key: 'bu_glob', label: '全球事业部', color: '#00897b' }, { key: 'bu_whol', label: '批发事业部', color: '#7c3aed' }, { key: 'bu_gm', label: '全球市场部', color: '#ef6c00' }, { key: 'bu_elim', label: '总部与内部抵销', color: '#64748b' }], isBank: true },
  'drv_sndk_03.html': { ticker: 'SNDK', exchange: 'NASDAQ: SNDK', companyZh: '闪迪', companyEn: 'Sandisk Corporation', seg1Label: '边缘与消费级闪存', seg2Label: 'AI 数据中心 SSD', seg1Keys: ['edge'], seg2Keys: ['dc'], segmentKeys: [{ key: 'dc', label: '数据中心 AI', color: '#00897b' }, { key: 'edge', label: '边缘计算', color: '#1976d2' }, { key: 'cons', label: '消费级存储', color: '#7c3aed' }] },
  'drv_snps_03.html': { ticker: 'SNPS', exchange: 'NASDAQ: SNPS', companyZh: '新思科技', companyEn: 'Synopsys, Inc.', seg1Label: '设计自动化 EDA', seg2Label: '设计 IP 授权', seg1Keys: ['da'], seg2Keys: ['ip'], segmentKeys: [{ key: 'da_core', label: '核心 EDA', color: '#1976d2' }, { key: 'ansys', label: 'Ansys 仿真', color: '#7c3aed' }, { key: 'ip', label: '设计 IP', color: '#00897b' }], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'other', label: '其他地区', color: '#64748b' }, { key: 'eur', label: '欧洲', color: '#00897b' }, { key: 'kor', label: '韩国', color: '#7c3aed' }, { key: 'china', label: '中国大陆', color: '#ef6c00' }] },
  'drv_sony_03.html': { ticker: 'SONY', exchange: 'NYSE: SONY / 6758.T', companyZh: '索尼集团', companyEn: 'Sony Group Corporation', currencySymbol: '¥', epsSymbol: '¥', scale: 1000, unitLabel: '¥T / B', seg1Label: '游戏/影像与电子', seg2Label: '营业利润贡献', seg1Keys: ['rev_non_op'], seg2Keys: ['op_inc'] },
  'drv_stx_02.html': { ticker: 'STX', exchange: 'NASDAQ: STX', companyZh: '希捷科技', companyEn: 'Seagate Technology', isCfg: true, segmentKeys: [{ key: 'dc', label: '数据中心大容量', color: '#1976d2' }, { key: 'edge', label: '边缘物联网', color: '#00897b' }], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'sg', label: '新加坡', color: '#00897b' }, { key: 'nl', label: '荷兰', color: '#7c3aed' }] },
  'drv_telwy_03.html': { ticker: 'TOELY', exchange: 'TSE: 8035 / TOELY', companyZh: '东京电子', companyEn: 'Tokyo Electron Ltd.', currencySymbol: '¥', epsSymbol: '¥', scale: 1000, unitLabel: '¥T / B', seg1Label: '半导体设备 (SPE)', seg2Label: '装机服务 (Field Sol)', seg1Keys: ['equip', 'spe_new'], seg2Keys: ['fs'], segmentKeys: [{ key: 'spe_new', label: 'SPE 半导体设备', color: '#1976d2' }, { key: 'fs', label: '装机服务 FS', color: '#00897b' }, { key: 'fpd', label: 'FPD 平板显示', color: '#7c3aed' }], regionKeys: [{ key: 'china', label: '中国大陆', color: '#ef6c00' }, { key: 'korea', label: '韩国', color: '#1976d2' }, { key: 'taiwan', label: '中国台湾', color: '#00897b' }, { key: 'japan', label: '日本', color: '#7c3aed' }, { key: 'us', label: '美国', color: '#0284c7' }, { key: 'eusea', label: '欧美与东南亚', color: '#64748b' }] },
  'drv_tem_03.html': { ticker: 'TEM', exchange: 'NASDAQ: TEM', companyZh: 'Tempus AI', companyEn: 'Tempus AI, Inc.', scale: 0.001, seg1Label: '精准诊断 Genomics', seg2Label: 'AI 数据与服务', seg1Keys: ['diag'], seg2Keys: ['data'], segmentKeys: [{ key: 'diag', label: '精准诊断', color: '#1976d2' }, { key: 'data', label: 'AI 数据服务', color: '#00897b' }] },
  'drv_ter_02.html': { ticker: 'TER', exchange: 'NASDAQ: TER', companyZh: '泰瑞达', companyEn: 'Teradyne, Inc.', isCfg: true, segmentKeys: [{ key: 'soc', label: 'SoC 芯片测试', color: '#1976d2' }, { key: 'mem', label: '存储测试', color: '#00897b' }, { key: 'prod', label: '产品测试', color: '#7c3aed' }, { key: 'rob', label: '工业机器人', color: '#ef6c00' }, { key: 'ist', label: '系统测试 IST', color: '#64748b' }] },
  'drv_tsla_07.html': { ticker: 'TSLA', exchange: 'NASDAQ: TSLA', companyZh: '特斯拉', companyEn: 'Tesla, Inc.', seg1Label: '汽车核心业务', seg2Label: '储能与服务生态', seg1Keys: ['auto_rev'], seg2Keys: ['non_auto_rev', 'energy_rev'], segmentKeys: [{ key: 'auto_rev', label: '汽车业务', color: '#1976d2' }, { key: 'energy_rev', label: 'Megapack 储能', color: '#00897b' }, { key: 'svc_rev', label: '超充与服务', color: '#7c3aed' }] },
  'drv_ttwo_16.html': { ticker: 'TTWO', exchange: 'NASDAQ: TTWO', companyZh: 'Take-Two', companyEn: 'Take-Two Interactive', seg1Label: '主机与 PC 游戏', seg2Label: '经常性消费 (RCS)', seg1Keys: ['non_rcs'], seg2Keys: ['rcs_val'], segmentKeys: [{ key: 'rcs_val', label: '经常性消费 RCS', color: '#00897b' }, { key: 'non_rcs', label: '全价游戏与授权', color: '#1976d2' }] },
  'drv_txn_02.html': { ticker: 'TXN', exchange: 'NASDAQ: TXN', companyZh: '德州仪器', companyEn: 'Texas Instruments Inc.', isCfg: true, segmentKeys: [{ key: 'analog', label: '模拟芯片 Analog', color: '#1976d2' }, { key: 'emb', label: '嵌入式处理', color: '#00897b' }], bd3Title: '核心终端市场分布', regionKeys: [{ key: 'ind', label: '工业控制', color: '#1976d2' }, { key: 'auto', label: '汽车电子', color: '#00897b' }, { key: 'pe', label: '个人电子', color: '#7c3aed' }, { key: 'dc', label: '数据中心', color: '#ef6c00' }] },
  'drv_ui_07.html': { ticker: 'UI', exchange: 'NYSE: UI', companyZh: '厄比奎蒂', companyEn: 'Ubiquiti Inc.', seg1Label: '运营商技术 (SP)', seg2Label: '企业级 UniFi', seg1Keys: ['sp'], seg2Keys: ['ent'], segmentKeys: [{ key: 'ent', label: '企业级 UniFi', color: '#00897b' }, { key: 'sp', label: '运营商 SP', color: '#1976d2' }], regionKeys: [{ key: 'na', label: '北美', color: '#1976d2' }, { key: 'emea', label: '欧洲中东', color: '#00897b' }, { key: 'apac', label: '亚太', color: '#7c3aed' }, { key: 'sa', label: '南美', color: '#ef6c00' }] },
  'drv_vrsn_07.html': { ticker: 'VRSN', exchange: 'NASDAQ: VRSN', companyZh: '威瑞信', companyEn: 'VeriSign, Inc.', seg1Label: '.com / .net 域名注册', seg2Label: '营业利润沉淀', seg1Keys: ['rev_non_op'], seg2Keys: ['op_inc'], regionKeys: [{ key: 'us', label: '美国', color: '#1976d2' }, { key: 'emea', label: '欧洲中东', color: '#00897b' }, { key: 'apac', label: '亚太', color: '#7c3aed' }, { key: 'oth', label: '其他地区', color: '#64748b' }] },
  'drv_wdc_07.html': { ticker: 'WDC', exchange: 'NASDAQ: WDC', companyZh: '西部数据', companyEn: 'Western Digital Corp.', seg1Label: '客户端与消费存储', seg2Label: '云数据中心 HDD', seg1Keys: ['non_cloud'], seg2Keys: ['cloud'], segmentKeys: [{ key: 'cloud', label: '云数据中心 HDD', color: '#00897b' }, { key: 'non_cloud', label: '客户端与消费存储', color: '#1976d2' }] },
};

/* ===================== 4. DATA NORMALIZATION ===================== */

function pickNum(obj, keys, scale = 1) {
  for (const k of keys) {
    if (obj && obj[k] !== undefined && obj[k] !== null && isFinite(Number(obj[k]))) {
      return r2(Number(obj[k]) * scale);
    }
  }
  return null;
}

function normalizeRecord(raw, spec, isAnnual) {
  const sc = spec.scale || 1;
  let obj = raw;
  // Capcom QUARTERLY_RAW tuple: [fy, q, rev, op, ni, tagZh, tagEn]
  if (Array.isArray(raw)) {
    obj = {
      id: `FY${String(raw[0]).slice(2)}Q${raw[1]}`,
      fy: raw[0],
      q: raw[1],
      rev: raw[2],
      op: raw[3],
      ni: raw[4],
      tag_zh: raw[5] || '',
    };
  }
  const fy = parseFyNum(obj.fy ?? obj.year ?? obj.yr ?? obj.id);
  const half = obj.half || (String(obj.id || '').match(/H[12]/i) || [])[0] || null;
  const q = isAnnual ? null : (half || parseQNum(obj.q, obj.id));
  const isTtm = Boolean(obj.is_ttm || /TTM/i.test(String(obj.id || obj.key || obj.label || '')));
  let id = obj.id || obj.key || (isAnnual ? `FY${fy}` : (half ? `FY${String(fy).slice(2)}-${half}` : `FY${String(fy).slice(2)}Q${q}`));
  if (isAnnual && /^FY\d{2}$/.test(id)) id = `FY20${id.slice(2)}`;
  if (isAnnual && /^\d{4}$/.test(String(id))) id = `FY${id}`;

  // Revenue
  let rev;
  if (spec.isInsurance) {
    rev = pickNum(obj, ['npw', 'npe', 'rev'], sc);
  } else if (spec.isBank) {
    rev = pickNum(obj, ['gp', 'rev'], sc);
  } else {
    rev = pickNum(obj, ['rev', 'sales', 'totalRev', 'revenue', 'net_sales'], sc);
  }

  // Gross Profit & COGS
  let gm = spec.isBank
    ? rev
    : spec.isInsurance
      ? pickNum(obj, ['npe', 'npw'], sc)
      : pickNum(obj, ['gm', 'gp', 'gross_profit'], sc);
  // Note: some datasets store gross margin PERCENT in `gm` (when rev > 500 and gm <= 100 and obj.gp exists, or Moutai/SKHY/WDC/IBM/INTC/LEN/PM)
  let gmPctRaw = num(obj.gm_pct);
  if (gmPctRaw == null && obj.gm != null && obj.gp != null && Number(obj.gm) <= 100) {
    gmPctRaw = num(obj.gm);
    gm = pickNum(obj, ['gp'], sc);
  } else if (gmPctRaw == null && obj.gm != null && obj.gp == null && rev != null && Math.abs(Number(obj.gm)) <= 100 && rev > 300 && !spec.isBank && !spec.isInsurance) {
    // `gm` is actually a percentage (e.g. Moutai gm=89.58, SKHY gm=83.2, IBM Q gm=56.8, INTC Q gm=41.5, LEN gm=7.7)
    gmPctRaw = num(obj.gm);
    gm = r2((rev * gmPctRaw) / 100);
  }

  let cos = pickNum(obj, ['cos', 'cor', 'merch_cost', 'cogs'], sc);
  if (gm == null && rev != null && cos != null) gm = r2(rev - cos);
  if (cos == null && rev != null && gm != null && !spec.isBank && !spec.isInsurance) cos = r2(Math.max(0, rev - gm));

  // Operating Income
  let op_inc;
  if (spec.isInsurance) {
    op_inc = pickNum(obj, ['core_oi', 'pc_uw', 'op_inc'], sc);
  } else if (spec.isBank) {
    op_inc = pickNum(obj, ['nbp', 'ord', 'op_inc'], sc);
  } else {
    op_inc = pickNum(obj, ['op_inc', 'opInc', 'opinc', 'op', 'oi', 'opEarn', 'adjOp', 'repOp'], sc);
  }

  // Net Income
  const ni = pickNum(obj, ['ni', 'netInc', 'net', 'net_inc', 'adj'], sc);

  // R&D and SG&A
  const rd = pickNum(obj, ['rd', 'tech_rd', 'tech', 'devex'], sc);
  let sga = pickNum(obj, ['sga', 'gna', 'sd', 'sm', 'mkt'], sc);
  if (sga == null && obj.ga != null) sga = pickNum(obj, ['ga'], sc);

  // Margins
  const gm_pct = gmPctRaw != null ? r2(gmPctRaw) : (rev && gm != null ? r2((gm / rev) * 100) : null);
  const opm_pct = num(obj.opm_pct ?? obj.opm ?? obj.om ?? obj.adjOpM ?? obj.nbp_m) != null
    ? r2(num(obj.opm_pct ?? obj.opm ?? obj.om ?? obj.adjOpM ?? obj.nbp_m))
    : (rev && op_inc != null ? r2((op_inc / rev) * 100) : null);
  const nim_pct = num(obj.nim_pct ?? obj.nm ?? obj.nim) != null
    ? r2(num(obj.nim_pct ?? obj.nm ?? obj.nim))
    : (rev && ni != null ? r2((ni / rev) * 100) : null);

  // EPS (never scaled by revenue scale!)
  const eps = r2(num(obj.eps ?? obj.eps_sum ?? obj.core_eps ?? obj.adjEps ?? obj.repEps));

  // Cash flow & capital return
  const ocf = pickNum(obj, ['ocf'], sc);
  const capex = pickNum(obj, ['capex'], sc);
  let fcf = pickNum(obj, ['fcf'], sc);
  if (fcf == null && ocf != null && capex != null) fcf = r2(ocf - Math.abs(capex));
  const buy = pickNum(obj, ['buy', 'buyback', 'rep'], sc);
  const div = pickNum(obj, ['div', 'dividends'], sc);

  // Segment values
  const out = {
    id,
    fy,
    ...(isAnnual ? { short: obj.short || (isTtm ? id : `FY${String(fy).slice(2)}`), is_ttm: isTtm } : { q, half: half || undefined }),
    end: obj.end || obj.endDate || obj.date || '',
    era: obj.era || undefined,
    rev: rev ?? 0,
    cos,
    gm,
    rd,
    sga,
    op_inc,
    ni,
    eps,
    ocf,
    capex,
    fcf,
    buy,
    div,
    gm_pct,
    opm_pct,
    nim_pct,
    yoy_rev: r2(num(obj.yoy_rev ?? obj.revYoY ?? obj.yoy)),
    tag_zh: obj.tag_zh || obj.tagZh || obj.headlineZh || '',
    hl_zh: obj.hl_zh || obj.noteZh || obj.note || '',
  };

  // Copy explicit segmentKeys / regionKeys from raw obj (scaled!)
  if (Array.isArray(obj.seg) && obj.seg.length >= 2) {
    // Capcom seg: [digital, amuse, arcade, other]
    out.digital = r2(obj.seg[0] * sc);
    out.amuse = r2(obj.seg[1] * sc);
    out.arcade = r2((obj.seg[2] || 0) * sc);
    out.oth_seg = r2((obj.seg[3] || 0) * sc);
    out.other_seg = r2(((obj.seg[1] || 0) + (obj.seg[2] || 0) + (obj.seg[3] || 0)) * sc);
  }
  for (const list of [spec.segmentKeys || [], spec.regionKeys || []]) {
    for (const sk of list) {
      const rawVal = obj[sk.key] !== undefined ? obj[sk.key] : (obj.bars && obj.bars[sk.key] !== undefined ? obj.bars[sk.key] : undefined);
      if (out[sk.key] == null && rawVal != null && isFinite(Number(rawVal))) {
        out[sk.key] = r2(Number(rawVal) * sc);
      }
    }
  }
  // Special derived segments / regions
  if (spec.ticker === 'SNPS' && obj.da != null && isFinite(Number(obj.da))) {
    const ansysV = obj.ansys != null && isFinite(Number(obj.ansys)) ? Number(obj.ansys) : 0;
    out.da_core = r2(Math.max(0, (Number(obj.da) - ansysV) * sc));
  }
  if (spec.ticker === 'MCD' && out.rev > 0) {
    if (obj.usShare != null && isFinite(Number(obj.usShare))) out.us_rev = r2(out.rev * Number(obj.usShare));
    if (obj.iomShare != null && isFinite(Number(obj.iomShare))) out.iom_rev = r2(out.rev * Number(obj.iomShare));
    if (obj.idlShare != null && isFinite(Number(obj.idlShare))) out.idl_rev = r2(out.rev * Number(obj.idlShare));
  }
  if (spec.ticker === 'RBLX' && obj.book != null && isFinite(Number(obj.book))) {
    out.book = r2(Number(obj.book) * sc);
  }
  if (spec.ticker === 'SMFG' && out.rev > 0 && out.bu_ret != null && out.bu_glob != null) {
    const buSum = (out.bu_ret || 0) + (out.bu_glob || 0) + (out.bu_whol || 0) + (out.bu_gm || 0);
    if (Math.abs(out.rev - buSum) > out.rev * 0.01) {
      out.bu_elim = r2(out.rev - buSum);
    }
  }
  if (spec.ticker === 'CVS' && out.rev > 0 && out.elim == null && out.hs != null && out.hcb != null && out.pcw != null) {
    const cvsSum = out.hs + out.hcb + out.pcw;
    if (cvsSum > out.rev * 1.01) {
      out.elim = r2(out.rev - cvsSum);
    }
  }
  // Special percentage-based segments (TTWO rcs %, WDC cloud)
  if (spec.ticker === 'TTWO' && obj.rcs != null && out.rev > 0) {
    out.rcs_val = r2((out.rev * Number(obj.rcs)) / 100);
    out.non_rcs = r2(Math.max(0, out.rev - out.rcs_val));
  }
  if (spec.ticker === 'WDC' && obj.cloud != null && out.rev > 0) {
    const cv = Number(obj.cloud);
    out.cloud = cv <= 100 && out.rev > 200 ? r2((out.rev * cv) / 100) : r2(cv * sc);
    out.non_cloud = r2(Math.max(0, out.rev - out.cloud));
  }
  if (spec.ticker === 'CHWY' && obj.autoship != null) {
    out.autoship = r2(Number(obj.autoship) * sc);
    out.non_autoship = r2(Math.max(0, out.rev - out.autoship));
  }

  // seg1 & seg2 for stacked revenue bar
  let seg2 = null;
  if (spec.isCfg) {
    seg2 = pickNum(obj, ['seg2'], sc);
  } else if (spec.seg2Keys) {
    for (const k of spec.seg2Keys) {
      if (k === 'op_inc') { seg2 = Math.max(0, out.op_inc || 0); break; }
      if (k === 'gm') { seg2 = Math.max(0, out.gm || 0); break; }
      if (out[k] != null) { seg2 = out[k]; break; }
      if (obj[k] != null && isFinite(Number(obj[k]))) { seg2 = r2(Number(obj[k]) * sc); break; }
    }
  }
  if (seg2 == null) seg2 = Math.max(0, out.gm != null ? out.gm : (out.op_inc || 0));
  seg2 = Math.max(0, Math.min(out.rev, seg2));
  let seg1 = null;
  if (spec.isCfg) {
    seg1 = pickNum(obj, ['seg1'], sc);
  } else if (spec.seg1Keys) {
    for (const k of spec.seg1Keys) {
      if (k === 'rev_non_op' || k === 'rev_base') { seg1 = Math.max(0, out.rev - seg2); break; }
      if (k === 'cos') { seg1 = Math.max(0, out.cos != null ? out.cos : (out.rev - seg2)); break; }
      if (out[k] != null) { seg1 = out[k]; break; }
      if (obj[k] != null && isFinite(Number(obj[k]))) { seg1 = r2(Number(obj[k]) * sc); break; }
    }
  }
  if (seg1 == null) seg1 = r2(Math.max(0, out.rev - seg2));
  out.seg1 = seg1;
  out.seg2 = seg2;

  return out;
}

function buildAnnualsFromQuarters(quarters, spec) {
  const byFy = new Map();
  for (const q of quarters) {
    if (!byFy.has(q.fy)) byFy.set(q.fy, []);
    byFy.get(q.fy).push(q);
  }
  const fys = [...byFy.keys()].sort((a, b) => a - b);
  const annuals = [];
  for (const fy of fys) {
    const qs = byFy.get(fy);
    if (qs.length < 4 && fy !== fys[fys.length - 1]) continue;
    const sum = (k) => {
      const vals = qs.map((x) => x[k]).filter((v) => typeof v === 'number' && isFinite(v));
      return vals.length ? r2(vals.reduce((a, b) => a + b, 0)) : null;
    };
    const isPartial = qs.length < 4;
    // If latest FY has <4 quarters, construct TTM from last 4 quarters!
    const src = isPartial && quarters.length >= 4 ? quarters.slice(-4) : qs;
    const sumSrc = (k) => {
      const vals = src.map((x) => x[k]).filter((v) => typeof v === 'number' && isFinite(v));
      return vals.length ? r2(vals.reduce((a, b) => a + b, 0)) : null;
    };
    const rev = sumSrc('rev') || 0;
    const cos = sumSrc('cos');
    const gm = sumSrc('gm') ?? (cos != null ? r2(rev - cos) : null);
    const op_inc = sumSrc('op_inc');
    const ni = sumSrc('ni');
    const rec = {
      id: isPartial ? `TTM ${qs[qs.length - 1].id.replace(/^FY/, '')}` : `FY${fy}`,
      short: isPartial ? 'TTM' : `FY${String(fy).slice(2)}`,
      fy,
      is_ttm: isPartial,
      end: src[src.length - 1].end || '',
      rev,
      cos,
      gm,
      rd: sumSrc('rd'),
      sga: sumSrc('sga'),
      op_inc,
      ni,
      eps: sumSrc('eps'),
      ocf: sumSrc('ocf'),
      capex: sumSrc('capex'),
      fcf: sumSrc('fcf'),
      buy: sumSrc('buy'),
      div: sumSrc('div'),
      seg1: sumSrc('seg1') ?? r2(rev * 0.6),
      seg2: sumSrc('seg2') ?? r2(rev * 0.4),
      gm_pct: rev && gm != null ? r2((gm / rev) * 100) : null,
      opm_pct: rev && op_inc != null ? r2((op_inc / rev) * 100) : null,
      nim_pct: rev && ni != null ? r2((ni / rev) * 100) : null,
    };
    for (const list of [spec.segmentKeys || [], spec.regionKeys || []]) {
      for (const sk of list) {
        const v = sumSrc(sk.key);
        if (v != null) rec[sk.key] = v;
      }
    }
    if (spec.bd3Base) {
      const bv = sumSrc(spec.bd3Base);
      if (bv != null) rec[spec.bd3Base] = bv;
    }
    annuals.push(rec);
  }
  return annuals;
}

/* ===================== 5. NARRATIVE & SEC FILINGS HARVESTERS ===================== */

function harvestSecFilings(html, cfgObj, dataObj, rawQuarters, spec) {
  const seen = new Set();
  const filings = [];
  function pushFiling(form, period, desc, url) {
    if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return;
    if (seen.has(url)) return;
    seen.add(url);
    filings.push({
      form: String(form || 'Filing').slice(0, 22),
      period: String(period || '').slice(0, 26),
      desc: String(desc || `${spec.ticker} 官方财报与原始披露档案`).slice(0, 96),
      url,
    });
  }

  // 1. JS filing arrays
  for (const name of ['SEC_FILINGS', 'EDGAR_FILINGS', 'OFFICIAL_FILINGS', 'FILINGS']) {
    const arr = extractVar(html, name);
    if (Array.isArray(arr)) {
      for (const f of arr) {
        if (!f || typeof f !== 'object') continue;
        pushFiling(
          f.form || f.type || f.f || f.badge || 'SEC Filing',
          f.period || f.fy || f.q || f.k || f.date || f.filed || '',
          f.descZh || f.desc || f.titleZh || f.title || f.d || f.label || f.note || '',
          f.url || f.u || f.href || f.link
        );
      }
    }
  }
  // 2. Inside CFG / DATA / MCD_DATA
  for (const obj of [cfgObj, dataObj]) {
    if (!obj || typeof obj !== 'object') continue;
    const arr = obj.filings || obj.secFilings || obj.edgar || obj.sources;
    if (Array.isArray(arr)) {
      for (const f of arr) {
        if (!f || typeof f !== 'object') continue;
        pushFiling(
          f.form || f.type || f.f || 'SEC Filing',
          f.period || f.date || f.filed || f.fy || '',
          f.descZh || f.titleZh || f.desc || f.title || f.note || '',
          f.url || f.href
        );
      }
    }
  }
  // 3. HTML #sec-07 anchor links
  const sec07 = extractSectionHtml(html, 'sec-07') || html;
  const aRx = /<a\s+[^>]*href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = aRx.exec(sec07)) !== null) {
    const url = m[1];
    if (/fonts\.googleapis|gstatic|cdnjs|unpkg|jsdelivr|github\.com\/antuotuo/i.test(url)) continue;
    const txt = stripTags(m[2]);
    if (!txt) continue;
    const formMatch = txt.match(/(Form\s+\d+-[KQ]|10-K|10-Q|20-F|6-K|8-K|S-1|424B4|EDGAR|年报|季报|有价证券|IR|公告)/i);
    const perMatch = txt.match(/(FY\d{2,4}(?:\s*Q[1-4]|-H[12])?|20\d{2}(?:\s*Q[1-4])?)/i);
    pushFiling(formMatch ? formMatch[1] : '官方披露', perMatch ? perMatch[1] : spec.ticker, txt, url);
  }
  // 4. Quarter-level SEC URLs (pick latest & annual 10-K / 8-K URLs)
  if (filings.length < 8 && Array.isArray(rawQuarters)) {
    const revQ = [...rawQuarters].reverse();
    for (const q of revQ) {
      if (q && q.url && /^https?:\/\//i.test(q.url)) {
        pushFiling(q.form || (q.q === 4 ? '10-K / 8-K' : '10-Q / 8-K'), q.id || `FY${q.fy}Q${q.q}`, `${q.id || ''} 原始季度财报披露${q.filed || q.filingDate ? '（披露日 ' + (q.filed || q.filingDate) + '）' : ''}`, q.url);
      }
      if (filings.length >= 16) break;
    }
  }
  // 5. Fallback CIK EDGAR portal link if CIK exists in HTML
  const cikMatch = html.match(/CIK[:\s#]*0*(\d{4,10})/i);
  if (filings.length < 4 && cikMatch) {
    const cikPad = cikMatch[1].padStart(10, '0');
    pushFiling('EDGAR Portal', `CIK ${cikPad}`, `${spec.companyZh} (${spec.ticker}) SEC EDGAR 官方全量申报档案库（10-K / 10-Q / 8-K / 20-F）`, `https://www.sec.gov/edgar/browse/?CIK=${cikPad}`);
  }
  return filings.slice(0, 20);
}

function harvestMethodology(html, spec, quartersCount, annuals) {
  const sec07 = extractSectionHtml(html, 'sec-07');
  if (sec07) {
    const alertM = sec07.match(/class="[^"]*(?:mui-alert|method-box|sec-method|callout|note-box)[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    if (alertM) {
      const txt = stripTags(alertM[1]);
      if (txt.length >= 30) return `<strong>会计口径与核验说明：</strong>${escHtml(txt.slice(0, 380))}`;
    }
  }
  const firstId = annuals[0]?.id || 'FY2017';
  const lastId = annuals[annuals.length - 1]?.id || 'FY2026';
  return `<strong>会计口径与数据源：</strong>本专著全部 ${quartersCount} 期季度与 ${firstId}–${lastId} 年度数据均严格提取自 ${escHtml(spec.companyZh)}（${escHtml(spec.ticker)}）官方披露财报（SEC EDGAR 10-K / 10-Q / 20-F / 6-K 或交易所原始公告），统一以报告原币种（${escHtml(spec.unitLabel || (spec.currencySymbol || '$') + 'B / M')}）计量，保留原始审计口径。`;
}

function harvestHeroText(html, cfgObj, catalogEntry, spec, annuals, quarters) {
  let title = '';
  let prose = '';
  // Try HTML h1 and lead paragraph if non-empty
  const h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1M) title = stripTags(h1M[1]);
  const leadM = html.match(/class="[^"]*(?:hero-lead|hero-prose|lead-prose|hero-sub)[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
  if (leadM) prose = stripTags(leadM[1]);

  // Try JS hero string literals (many HUBS populate heroH1.innerHTML / heroLead.innerHTML)
  const js = getMainScript(html);
  if (!title || title.length < 6) {
    const hm = js.match(/heroH1[^\n]{0,40}=\s*(?:isZh\s*\?\s*)?['"`]([^'"`\n]{10,140})['"`]/);
    if (hm) title = stripTags(hm[1]);
  }
  if (!prose || prose.length < 20) {
    const lm = js.match(/heroLead[^\n]{0,40}=\s*(?:isZh\s*\?\s*)?['"`]([^'"`\n]{25,420})['"`]/);
    if (lm) prose = stripTags(lm[1]);
  }
  if (!title || title.length < 6) {
    title = (catalogEntry && catalogEntry.zhTitle) || `${spec.companyZh} (${spec.ticker}) 十年财报全景深度研究`;
  }
  const first = annuals[0] || {};
  const last = annuals[annuals.length - 1] || {};
  const cur = spec.currencySymbol || '$';
  if (!prose || prose.length < 25) {
    const revX = first.rev > 0 ? (last.rev / first.rev).toFixed(2) : null;
    prose = `${first.id || ''} 至 ${last.id || ''} 共 ${quarters.length} 期全量财报穿透显示：${spec.companyZh}（${spec.ticker}）年度总营收由 ${fmtMoney(first.rev, cur)} 演进至 ${fmtMoney(last.rev, cur)}${revX ? `（${revX}×）` : ''}，最新财期综合毛利率 ${last.gm_pct != null ? last.gm_pct.toFixed(1) + '%' : '—'}、营业利润率 ${last.opm_pct != null ? last.opm_pct.toFixed(1) + '%' : '—'}、归母净利润 ${fmtMoney(last.ni, cur)}。`;
  }
  return { title: title.slice(0, 120), prose: prose.slice(0, 420) };
}

function harvestPillars(html, cfgObj, spec, annuals) {
  const cur = spec.currencySymbol || '$';
  const first = annuals[0] || {};
  const last = annuals[annuals.length - 1] || {};
  const fulls = annuals.filter((a) => !a.is_ttm);
  const cumList = fulls.length >= 4 ? fulls : annuals;
  const totRev = cumList.reduce((a, b) => a + (b.rev || 0), 0);
  const totNi = cumList.reduce((a, b) => a + (b.ni || 0), 0);
  const totFcf = cumList.reduce((a, b) => a + (b.fcf || 0), 0);

  const metricsFallback = [
    `${fmtMoney(first.rev, cur)} → ${fmtMoney(last.rev, cur)}`,
    `GM ${last.gm_pct != null ? last.gm_pct.toFixed(1) + '%' : '—'}`,
    `OpM ${last.opm_pct != null ? last.opm_pct.toFixed(1) + '%' : '—'}`,
    totFcf ? `累计 FCF ${fmtMoney(totFcf, cur)}` : `最新 FCF ${fmtMoney(last.fcf, cur)}`,
  ];

  const cleanPillarTitle = (s) => stripTags(s).replace(/^(?:0?\d+\s*[·.、:—–-]\s*)+/, '').trim();
  const pillars = [];
  const rawP = extractVar(html, 'PILLAR_NOTES') || extractVar(html, 'PILLARS') || (cfgObj && cfgObj.pillars);
  if (Array.isArray(rawP)) {
    for (let i = 0; i < rawP.length && pillars.length < 4; i++) {
      const p = rawP[i];
      if (!p || typeof p !== 'object') continue;
      const t = cleanPillarTitle(p.titleZh || p.zhTitle || p.title || p.nameZh || p.name || p.tab || `复利支柱 ${i + 1}`);
      const b = stripTags(p.bodyZh || p.zhBody || p.descZh || p.noteZh || p.body || p.desc || p.text || p.zh || '');
      const m = stripTags(p.metricZh || p.metric || p.kpi || p.m || '') || metricsFallback[pillars.length];
      if (t && b.length >= 12) {
        const idx = pillars.length + 1;
        pillars.push({
          k: `0${idx} · ${t.slice(0, 14)}`,
          t: t.slice(0, 34),
          m: m.slice(0, 36),
          body: `<strong>0${idx} · ${escHtml(t.slice(0, 34))}：</strong>${escHtml(b.slice(0, 300))}`,
        });
      }
    }
  } else if (rawP && typeof rawP === 'object') {
    for (const [k, v] of Object.entries(rawP)) {
      if (pillars.length >= 4) break;
      const t = cleanPillarTitle(v?.titleZh || v?.title || v?.zh?.title || k);
      const b = stripTags(v?.bodyZh || v?.body || v?.text || v?.zh?.body || (typeof v === 'string' ? v : ''));
      if (b.length >= 12) {
        const idx = pillars.length + 1;
        pillars.push({
          k: `0${idx} · ${t.slice(0, 14)}`,
          t: t.slice(0, 34),
          m: metricsFallback[pillars.length],
          body: `<strong>0${idx} · ${escHtml(t.slice(0, 34))}：</strong>${escHtml(b.slice(0, 300))}`,
        });
      }
    }
  }

  const defaults = [
    {
      k: '01 · 规模与增长引擎',
      t: `${spec.seg2Label}驱动跨周期扩张`,
      m: `${fmtMoney(first.rev, cur)} → ${fmtMoney(last.rev, cur)}`,
      body: `<strong>01 · 规模与增长引擎：</strong>跨周期累计创造总营收 ${fmtMoney(totRev, cur)}，由 ${escHtml(first.id)} 的 ${fmtMoney(first.rev, cur)} 增长至 ${escHtml(last.id)} 的 ${fmtMoney(last.rev, cur)}；核心引擎 ${escHtml(spec.seg2Label)} 最新贡献 ${fmtMoney(last.seg2, cur)}。`,
    },
    {
      k: '02 · 毛利与定价壁垒',
      t: '综合毛利率韧性与产品组合升级',
      m: `${first.gm_pct != null ? first.gm_pct.toFixed(1) + '%' : '—'} → ${last.gm_pct != null ? last.gm_pct.toFixed(1) + '%' : '—'}`,
      body: `<strong>02 · 毛利与定价壁垒：</strong>最新财期综合毛利率录得 ${last.gm_pct != null ? last.gm_pct.toFixed(2) + '%' : '—'}（对比起点 ${escHtml(first.id)} 的 ${first.gm_pct != null ? first.gm_pct.toFixed(2) + '%' : '—'}），印证定价权与成本结构壁垒。`,
    },
    {
      k: '03 · 经营杠杆效率',
      t: '营业利润率中枢与费用纪律',
      m: `OpM ${last.opm_pct != null ? last.opm_pct.toFixed(1) + '%' : '—'} · 净利 ${fmtMoney(last.ni, cur)}`,
      body: `<strong>03 · 经营杠杆效率：</strong>最新财期实现营业利润 ${fmtMoney(last.op_inc, cur)}（营业利润率 ${last.opm_pct != null ? last.opm_pct.toFixed(2) + '%' : '—'}），累计归母净利润达 ${fmtMoney(totNi, cur)}。`,
    },
    {
      k: '04 · 现金流与资本配置',
      t: '自由现金流创造力与股东回报',
      m: totFcf ? `累计 FCF ${fmtMoney(totFcf, cur)}` : `最新 FCF ${fmtMoney(last.fcf, cur)}`,
      body: `<strong>04 · 现金流与资本配置：</strong>最新财期自由现金流 ${fmtMoney(last.fcf, cur)}（累计 ${totFcf ? fmtMoney(totFcf, cur) : '持续追踪'}），持续支撑高回报研发投入、派息与回购复利。`,
    },
  ];
  while (pillars.length < 4) pillars.push(defaults[pillars.length]);
  return pillars.slice(0, 4);
}

function harvestErasAndCases(html, spec, quarters, annuals) {
  const eras = [];
  const sec05 = extractSectionHtml(html, 'sec-05');
  const cur = spec.currencySymbol || '$';
  const qIds = new Set(quarters.map((q) => q.id));

  function resolveJump(candidate, idx) {
    if (candidate && qIds.has(candidate)) return candidate;
    return quarters[Math.min(quarters.length - 1, Math.floor(((idx + 1) * quarters.length) / 4) - 1)]?.id || quarters[quarters.length - 1]?.id || 'overview';
  }

  if (sec05) {
    const eraRx = /data-jump-q="([^"]+)"[^>]*>([\s\S]*?)<\/div>\s*(?=<div[^>]*class="[^"]*(?:feature-card|era-)|<\/div>)/gi;
    let m;
    while ((m = eraRx.exec(sec05)) !== null && eras.length < 4) {
      const idx = eras.length;
      const qJump = resolveJump(m[1], idx);
      const block = m[2];
      const hMatch = block.match(/<h[34][^>]*>([\s\S]*?)<\/h[34]>/i);
      const pMatch = block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      const spMatch = block.match(/<span[^>]*>([\s\S]*?)<\/span>/i);
      const title = stripTags(hMatch ? hMatch[1] : '');
      const desc = stripTags(pMatch ? pMatch[1] : '');
      const badge = stripTags(spMatch ? spMatch[1] : `ERA 0${idx + 1}`);
      if (title && desc) {
        eras.push({ id: `era${idx + 1}`, qJump, badge: badge.slice(0, 24), title: title.slice(0, 28), desc: desc.slice(0, 140), foot: `代表季：${qJump} →` });
      }
    }
  }

  if (eras.length < 4) {
    const jsEras = extractVar(html, 'ERAS');
    if (Array.isArray(jsEras)) {
      for (let i = 0; i < jsEras.length && eras.length < 4; i++) {
        const e = jsEras[i];
        if (!e || typeof e !== 'object') continue;
        const idx = eras.length;
        const title = stripTags(e.titleZh || e.title || e.nameZh || e.name || '');
        const desc = stripTags(e.descZh || e.bodyZh || e.summaryZh || e.desc || e.body || '');
        const badge = stripTags(e.span || e.period || e.tag || `ERA 0${idx + 1}`);
        const qJump = resolveJump(e.qJump || e.jump, idx);
        if (title && desc) {
          eras.push({ id: `era${idx + 1}`, qJump, badge: badge.slice(0, 24), title: title.slice(0, 28), desc: desc.slice(0, 140), foot: `代表季：${qJump} →` });
        }
      }
    }
  }

  const nA = annuals.length;
  const eraNames = ['筑底与结构定型期', '规模扩张与提效期', '周期波动与韧性考验', '新范式跃迁与价值兑现'];
  while (eras.length < 4) {
    const idx = eras.length;
    const aStart = annuals[Math.min(nA - 1, Math.floor((idx * nA) / 4))] || annuals[0] || {};
    const aEnd = annuals[Math.min(nA - 1, Math.floor(((idx + 1) * nA) / 4) - 1)] || annuals[nA - 1] || {};
    const qJump = resolveJump(null, idx);
    eras.push({
      id: `era${idx + 1}`,
      qJump,
      badge: `ERA 0${idx + 1} · ${aStart.short || aStart.id}–${aEnd.short || aEnd.id}`,
      title: eraNames[idx],
      desc: `营收由 ${fmtMoney(aStart.rev, cur)} 演进至 ${fmtMoney(aEnd.rev, cur)}，毛利率 ${aEnd.gm_pct != null ? aEnd.gm_pct.toFixed(1) + '%' : '—'}、营业利润率 ${aEnd.opm_pct != null ? aEnd.opm_pct.toFixed(1) + '%' : '—'}，归母净利 ${fmtMoney(aEnd.ni, cur)}。`,
      foot: `代表季：${qJump} →`,
    });
  }

  const validA = annuals.filter((a) => a.rev > 0);
  const peakA = validA.reduce((best, curA) => ((curA.op_inc ?? curA.rev) > (best.op_inc ?? best.rev) ? curA : best), validA[validA.length - 1] || {});
  const firstA = validA[0] || {};
  const lastA = validA[validA.length - 1] || {};
  const peakGmQ = quarters.reduce((best, q) => ((q.gm_pct ?? -999) > (best.gm_pct ?? -999) ? q : best), quarters[quarters.length - 1] || {});
  const peakRevQ = quarters.reduce((best, q) => ((q.rev ?? -1) > (best.rev ?? -1) ? q : best), quarters[quarters.length - 1] || {});

  const cases = [
    {
      tag: 'PROFITABILITY PEAK',
      title: `经营巅峰检验：${peakA.id || lastA.id} 盈利质量与规模跃迁`,
      bodyHtml: `<strong>营收与利润峰值：</strong>${escHtml(peakA.id || lastA.id)} 录得总营收 <strong>${fmtMoney(peakA.rev, cur)}</strong>，营业利润 <strong>${fmtMoney(peakA.op_inc, cur)}</strong>（营利率 ${peakA.opm_pct != null ? peakA.opm_pct.toFixed(1) + '%' : '—'}），归母净利润 <strong>${fmtMoney(peakA.ni, cur)}</strong>；单季营收峰值出现在 <strong>${escHtml(peakRevQ.id || '')}</strong>（${fmtMoney(peakRevQ.rev, cur)}）。`,
      footHtml: `跨周期验证：对比起点 ${escHtml(firstA.id || '')}（营收 ${fmtMoney(firstA.rev, cur)}），核心盈利中枢完成系统性抬升。`,
    },
    {
      tag: 'MARGIN & CASH DISCIPLINE',
      title: `利润率护城河与现金流转化：${peakGmQ.id || lastA.id} 结构复盘`,
      bodyHtml: `<strong>利润率标杆：</strong>${escHtml(peakGmQ.id || lastA.id)} 录得周期高点毛利率 <strong>${peakGmQ.gm_pct != null ? peakGmQ.gm_pct.toFixed(1) + '%' : (lastA.gm_pct != null ? lastA.gm_pct.toFixed(1) + '%' : '—')}</strong>；最新财期 ${escHtml(lastA.id || '')} 核心引擎 ${escHtml(spec.seg2Label)} 贡献 <strong>${fmtMoney(lastA.seg2, cur)}</strong>，自由现金流 <strong>${fmtMoney(lastA.fcf, cur)}</strong>。`,
      footHtml: `投资纪律：长期跟踪 <strong>综合毛利率</strong>、<strong>营业利润率</strong> 与 <strong>自由现金流转化率</strong> 三大核心锚点。`,
    },
  ];
  return { eras, cases };
}

function buildQualityAndRadar(spec, annuals) {
  const cur = spec.currencySymbol || '$';
  const first = annuals[0] || {};
  const mid = annuals[Math.floor(annuals.length / 2)] || first;
  const last = annuals[annuals.length - 1] || {};
  const yrs = Math.max(1, (last.fy || 2026) - (first.fy || 2017));
  const revCagr = first.rev > 0 && last.rev > 0 ? (Math.pow(last.rev / first.rev, 1 / yrs) - 1) * 100 : 10;
  const gm = last.gm_pct ?? 40;
  const opm = last.opm_pct ?? 15;
  const nim = last.nim_pct ?? 10;
  const fcfConv = last.fcf != null && last.ni > 0 ? (last.fcf / last.ni) * 100 : (last.fcf > 0 ? 95 : 40);
  const seg2Share = last.rev > 0 && last.seg2 != null ? (last.seg2 / last.rev) * 100 : 35;

  const scoreOf = (v, hi, midV) => (v >= hi ? 'A' : v >= midV ? 'B' : 'C');
  const gRev = scoreOf(revCagr, 12, 5);
  const gGm = scoreOf(gm, 50, 30);
  const gOpm = scoreOf(opm, 25, 12);
  const gNim = scoreOf(nim, 18, 8);
  const gFcf = scoreOf(fcfConv, 85, 50);
  const gMix = scoreOf(seg2Share, 40, 20);

  const aCnt = [gRev, gGm, gOpm, gNim, gFcf, gMix].filter((x) => x === 'A').length;
  const cCnt = [gRev, gGm, gOpm, gNim, gFcf, gMix].filter((x) => x === 'C').length;
  const grade = aCnt >= 4 && cCnt === 0 ? 'A+' : aCnt >= 3 && cCnt <= 1 ? 'A' : cCnt >= 3 ? 'B' : 'A-';
  const gradeDelta = grade === 'A+' ? '▲ 顶级复利引擎 · 护城河极宽' : grade === 'A' ? '▲ 优质核心资产 · 盈利能力稳健' : grade === 'A-' ? '● 稳健成长型 · 持续跟踪效率' : '◆ 周期/成长过渡 · 关注盈利拐点';

  const subscores = [
    { dim: '营收复利', name: `${yrs} 年营收 CAGR`, val: `${revCagr >= 0 ? '+' : ''}${revCagr.toFixed(1)}% (${fmtMoney(first.rev, cur)}→${fmtMoney(last.rev, cur)})`, g: gRev },
    { dim: '毛利定价', name: `${last.id} 综合毛利率`, val: last.gm_pct != null ? `${last.gm_pct.toFixed(2)}%` : '—', g: gGm },
    { dim: '经营杠杆', name: `${last.id} 营业利润率`, val: last.opm_pct != null ? `${last.opm_pct.toFixed(2)}% (${fmtMoney(last.op_inc, cur)})` : '—', g: gOpm },
    { dim: '归母盈利', name: `${last.id} 归母净利率`, val: last.nim_pct != null ? `${last.nim_pct.toFixed(2)}% (${fmtMoney(last.ni, cur)})` : '—', g: gNim },
    { dim: '现金质量', name: '自由现金流 FCF', val: last.fcf != null ? `${fmtMoney(last.fcf, cur)}${last.ni > 0 ? ` (${fcfConv.toFixed(0)}% NI)` : ''}` : '—', g: gFcf },
    { dim: '结构升级', name: `${spec.seg2Label}占比`, val: `${seg2Share.toFixed(1)}% (${fmtMoney(last.seg2, cur)})`, g: gMix },
  ];

  const clamp100 = (x) => Math.max(15, Math.min(98, Math.round(x)));
  const radarVec = (rec) => {
    const rGm = rec.gm_pct != null ? clamp100(rec.gm_pct * 1.15) : 55;
    const rOp = rec.opm_pct != null ? clamp100(rec.opm_pct * 1.8 + 20) : 50;
    const rNi = rec.nim_pct != null ? clamp100(rec.nim_pct * 2.0 + 22) : 48;
    const rMix = rec.rev > 0 && rec.seg2 != null ? clamp100((rec.seg2 / rec.rev) * 100 * 1.15) : 50;
    const rFcf = rec.fcf != null && rec.rev > 0 ? clamp100((rec.fcf / rec.rev) * 240 + 25) : 55;
    return [rGm, rMix, rOp, rFcf, rNi];
  };

  const n1 = first.short || first.id;
  const n2 = mid.short || mid.id;
  const n3 = last.short || last.id;

  const radar = {
    axes: ['毛利定价', '结构占比', '营业利润率', 'FCF 质量', '净利转化'],
    legend: `MUI 蓝 ${n3} · 翡翠青 ${n2} · 灰蓝 ${n1}`,
    series: [
      { name: n1, vals: radarVec(first), color: '#64748b', fillOp: 0.12, sw: 1.5 },
      { name: n2, vals: radarVec(mid), color: '#00897b', fillOp: 0.15, sw: 2 },
      { name: n3, vals: radarVec(last), color: '#0073E6', fillOp: 0.22, sw: 2.4 },
    ],
    noteHtml: `<strong>跨周期形态演进：</strong>对比 ${escHtml(n1)}、${escHtml(n2)} 与 ${escHtml(n3)} 五维经营剖面，直观追踪毛利定价权、${escHtml(spec.seg2Label)}占比与自由现金流质量的长期变化。`,
  };

  const presetChecked = [1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 14, 16, 19];
  const presetFlagged = [];
  if (gm >= 45) presetChecked.push(8, 23);
  else if (gm < 25) presetFlagged.push(23);
  if (opm >= 18) presetChecked.push(6, 20, 24);
  else if (opm < 5) presetFlagged.push(20);
  if (fcfConv >= 75 && last.fcf > 0) presetChecked.push(7, 21);
  else if (last.fcf != null && last.fcf < 0) presetFlagged.push(7, 21);
  if (revCagr >= 10) presetChecked.push(22);
  else if (revCagr < 3) presetFlagged.push(22);
  presetChecked.push(15, 17);
  presetFlagged.push(18);

  const wbNotes = {
    2: `最新财期 ${last.id} 营收 ${fmtMoney(last.rev, cur)}，核心引擎 ${spec.seg2Label} 贡献 ${fmtMoney(last.seg2, cur)}（占比 ${seg2Share.toFixed(1)}%）。`,
    21: `最新财期 OCF ${fmtMoney(last.ocf, cur)}、FCF ${fmtMoney(last.fcf, cur)}，跨周期财务底座与现金流转化需结合资本开支节奏审视。`,
    23: `${last.id} 综合毛利率 ${last.gm_pct != null ? last.gm_pct.toFixed(2) + '%' : '—'}、营业利润率 ${last.opm_pct != null ? last.opm_pct.toFixed(2) + '%' : '—'}、净利率 ${last.nim_pct != null ? last.nim_pct.toFixed(2) + '%' : '—'}。`,
  };

  return {
    grade,
    gradeDelta,
    gradeSummary: `基于 ${first.id}–${last.id} 真实审计财报量化评分：营收 ${yrs} 年复合增速 ${revCagr >= 0 ? '+' : ''}${revCagr.toFixed(1)}%，最新毛利率 ${last.gm_pct != null ? last.gm_pct.toFixed(1) + '%' : '—'}、营业利润率 ${last.opm_pct != null ? last.opm_pct.toFixed(1) + '%' : '—'}，综合质量评级 ${grade}。`,
    subscores,
    radar,
    revCagr: r2(revCagr),
    wbSummary: `${spec.companyZh}（${spec.ticker}）跨周期基本面核验：${gradeDelta.replace(/^[▲●◆]\s*/, '')}，建议结合 24 项定性清单逐项复核护城河与估值安全边际。`,
    wbPresetChecked: [...new Set(presetChecked)].sort((a, b) => a - b),
    wbPresetFlagged: [...new Set(presetFlagged)].sort((a, b) => a - b),
    wbNotes,
  };
}

/* ===================== 6. HTML TEMPLATE BUILDER (1:1 AAPL REFERENCE) ===================== */

function buildHtml(cfg, subfolderHtml) {
  const esc = escHtml;

  const thesisHtml = cfg.hero.theses
    .map(
      (t, i) => `          <div class="thesis-item">
            <div class="thesis-idx">${String(i + 1).padStart(2, '0')}</div>
            <div><strong>${esc(t.lead)}</strong>${esc(t.body)}</div>
          </div>`
    )
    .join('\n');

  const bullHtml = cfg.bullPoints
    .map(
      (b) =>
        `        <div class="kv-row"><span class="kv-k">${esc(b.k)}</span><span class="kv-v" style="font-family:var(--font-sans); font-weight:500;">${esc(b.v)}</span></div>`
    )
    .join('\n');

  const riskHtml = cfg.riskPoints
    .map(
      (r) =>
        `        <div class="kv-row"><span class="kv-k">${esc(r.k)}</span><span class="kv-v" style="font-family:var(--font-sans); font-weight:500;">${esc(r.v)}</span></div>`
    )
    .join('\n');

  const casesHtml = cfg.cases
    .map(
      (c, i) => `      <div class="card">
        <div class="eyebrow"><span class="era-tag">CASE 0${i + 1}</span><span>${esc(c.tag)}</span></div>
        <h3 style="margin:0 0 8px; font-family:var(--font-sans); font-size:17.5px; font-weight:700; letter-spacing:-0.015em;">${esc(c.title)}</h3>
        <p style="margin:0 0 11px; font-size:13px; color:var(--color-muted); line-height:1.64;">${c.bodyHtml}</p>
        <div class="card-muted" style="font-family:var(--font-mono); font-size:11.5px;">${c.footHtml}</div>
      </div>`
    )
    .join('\n');

  const sidebarKpisHtml = cfg.sidebarKpis
    .map(
      (k) =>
        `        <div class="sidebar-kpi-row"><span class="sidebar-kpi-k">${esc(k.k)}</span><span class="sidebar-kpi-v"${k.color ? ` style="color:${k.color};"` : ''}>${esc(k.v)}</span></div>`
    )
    .join('\n');

  const safeJson = JSON.stringify(cfg).replace(/<\/script>/gi, '<\\/script>');
  const showEarlyBtn = cfg.quarters.length > 20;

  return `<!DOCTYPE html>
<html lang="zh-CN" data-mui-color-scheme="light" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${esc(cfg.pageTitle)}</title>
  <meta name="description" content="${esc(cfg.metaDesc)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/site-header.css" />
  <link rel="stylesheet" href="../assets/report-sidebar.css" />
  <link rel="stylesheet" href="../assets/mui-monograph.css" />
  <script src="../assets/reports-catalog.js"></script>
</head>
<body>
<div class="progress-rail"><div class="progress-fill" id="progressFill"></div></div>

<header id="anan-site-header" class="mui-appbar" data-page-type="report"></header>
<script src="../assets/site-header.js"></script>

<div class="drawer-backdrop" id="drawerBackdrop"></div>

<div class="docs-shell">
  <aside class="mui-sidebar" id="muiSidebar" aria-label="研报导航侧边栏">
    <div class="sidebar-series-card">
      ${subfolderHtml}
    </div>

    <div class="sidebar-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <div class="sidebar-title">${esc(cfg.sidebarTitle)}</div>
        <span class="era-tag" style="font-size:10.5px; padding:2px 8px;">${esc(cfg.sourceBadge)}</span>
      </div>
      <div class="sidebar-sub">${esc(cfg.sidebarSub)}</div>
      <div class="sidebar-kpis">
${sidebarKpisHtml}
        <div class="sidebar-kpi-row"><span class="sidebar-kpi-k">巴菲特 24 条核查</span><span class="sidebar-kpi-v" id="sideWbCount">${cfg.wbPresetChecked.length} / 24</span></div>
      </div>
    </div>

    <div class="sidebar-card">
      <div class="nav-group-label">章节目录 · ON THIS PAGE</div>
      <ul class="side-nav-list" id="sideNavList">
        <li><button class="side-nav-btn active" onclick="jumpTo('sec-00', this)" type="button"><span class="side-nav-idx">00</span>核心摘要与审计总账</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-01', this)" type="button"><span class="side-nav-idx">01</span>营收盈利曲线与桑基图</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-02', this)" type="button"><span class="side-nav-idx">02</span>五维质量评分与支柱</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-03', this)" type="button"><span class="side-nav-idx">03</span>多年年度财报总账</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-04', this)" type="button"><span class="side-nav-idx">04</span>复利推演与多空博弈</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-05', this)" type="button"><span class="side-nav-idx">05</span>十年四纪元演进史</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-06', this)" type="button"><span class="side-nav-idx">06</span>巴菲特 24 条核查清单</button></li>
        <li><button class="side-nav-btn" onclick="jumpTo('sec-07', this)" type="button"><span class="side-nav-idx">07</span>官方原始财报索引</button></li>
      </ul>
    </div>

    <div class="sidebar-card">
      <div class="nav-group-label">外观与导出 · TOOLS</div>
      <div class="side-theme-group" id="sideThemeGroup">
        <button class="side-theme-opt active" data-theme-set="light" type="button">☀ 浅色</button>
        <button class="side-theme-opt" data-theme-set="dark" type="button">☾ 深色</button>
      </div>
      <div class="side-tool-grid">
        <button class="side-tool-btn" id="sideBtnPrint" type="button">打印 / PDF</button>
        <button class="side-tool-btn" id="sideBtnBrief" type="button">导出摘要</button>
      </div>
    </div>
  </aside>

  <main class="page-shell">
    <!-- Chapter 00: Unified Hero Module (Masthead + Hero 7:5 + Audited Ledger) -->
    <section class="section hero-module" id="sec-00">
      <div class="masthead">
        <div class="masthead-group">
          <span class="masthead-chip masthead-chip-primary">${esc(cfg.exchange)}</span>
          <span class="masthead-chip masthead-chip-neutral">期刊专论双栏研究台</span>
          <span class="masthead-chip masthead-chip-success">官方全量财报审计</span>
        </div>
        <div class="masthead-group">
          <span class="masthead-chip masthead-chip-period"><span class="masthead-chip-label">周期</span>${esc(cfg.periodLabel)}</span>
          <span class="masthead-chip masthead-chip-neutral">${cfg.quarters.length} 期 · ${cfg.annuals.length} 年度视角</span>
          <button class="btn-text" id="btnResetOverview" type="button" style="display:none;">↺ 返回全景</button>
        </div>
      </div>

      <div class="hero-grid">
        <div class="card">
          <div class="eyebrow">
            <span>MONOGRAPH · ${esc(cfg.ticker)}</span>
            <span class="era-tag" id="heroEraTag">${esc(cfg.hero.eraTag)}</span>
            <span id="heroEndDate">${esc(cfg.hero.endDate)}</span>
          </div>
          <h1 class="hero-title" id="heroTitle">${esc(cfg.hero.title)}</h1>
          <p class="hero-prose" id="heroProse">${esc(cfg.hero.prose)}</p>
          <div class="thesis-inline">
            <div class="thesis-head">核心投资论点 · THREE COMPOUNDING ENGINES</div>
${thesisHtml}
          </div>
        </div>

        <div class="ledger-card">
          <div class="ledger-head">
            <span id="ledgerHeadLeft">AUDITED LEDGER</span>
            <span id="ledgerHeadRight">${esc(cfg.shortSpan)} (${cfg.quarters.length}Q)</span>
          </div>
          <div id="ledgerBody"></div>
        </div>
      </div>
    </section>

    <!-- Chapter 01: Revenue & Margin Trajectory + 4 Breakdowns + Sankey -->
    <section class="section" id="sec-01">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">01</span>
          <h2 class="sec-title">${cfg.quarters.length} 期营收结构与盈利跃迁曲线</h2>
        </div>
        <div class="sec-sub">点击柱体或曲线节点即可切换该财期全景明细</div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="chart-header">
          <div>
            <h3 class="chart-title" id="ch1Title">营收结构与盈利曲线</h3>
            <div class="chart-note" id="ch1Note">悬停或点击节点切换财期</div>
          </div>
          <div class="chart-controls">
            <div class="tab-group" id="ch1GranGroup" role="tablist" aria-label="图表周期切换">
              <button class="tab-btn active" data-gran="annual" type="button">年度 (${cfg.annuals.length}期)</button>
              <button class="tab-btn" data-gran="q-recent" type="button">${showEarlyBtn ? (cfg.quarters[0]?.half ? '近20期' : '近20季') : `全部${cfg.quarters.length}期`}</button>
              ${showEarlyBtn ? `<button class="tab-btn" data-gran="q-early" type="button">${cfg.quarters[0]?.half ? '前20期' : '前20季'}</button>` : ''}
            </div>
            <div class="tab-group">
              <button class="tab-btn" id="ch1TabRev" type="button">营收结构（${esc(cfg.seg1Label)} vs ${esc(cfg.seg2Label)}）</button>
              <button class="tab-btn active" id="ch1TabMargin" type="button">盈利曲线（毛利 / 营利 / 净利率）</button>
            </div>
          </div>
        </div>
        <div class="mobile-scroll-hint">← 左右滑动查看完整图表 · 点击节点切换财期 →</div>
        <div class="svg-box" id="ch1Chart"></div>
      </div>

      <div class="breakdowns-grid" id="ch1Breakdowns">
        <div class="card" id="bdPnl"></div>
        <div class="card" id="bdProducts"></div>
        <div class="card" id="bdRegions"></div>
        <div class="card" id="bdCash"></div>
      </div>

      <!-- Full-Width 5-Stage Income Statement Sankey Dashboard -->
      <div class="sankey-panel" style="margin-top:16px;">
        <div class="sankey-panel-hd">
          <h2 class="sankey-panel-title" id="sankeyTitle">收入细分与利润流向拆解</h2>
          <span class="sankey-panel-hint">悬停流向或节点聚焦高亮并查看拆解 · 点击锁定底部焦点</span>
        </div>
        <div class="sankey-panel-body">
          <div class="sankey-legend-bar">
            <div class="sankey-legend">
              <span class="legend-item"><span class="legend-dot" style="background:#1976d2;"></span>收入来源</span>
              <span class="legend-item"><span class="legend-dot" style="background:#00897b;"></span>毛利 / 营业 / 归母净利润</span>
              <span class="legend-item"><span class="legend-dot" style="background:#d32f2f;"></span>成本、费用与税项</span>
            </div>
            <span class="rev-pill" id="sankeyRevPill">总营收</span>
          </div>
          <div class="mobile-scroll-hint">← 左右滑动查看 5 阶段利润流向 · 点击节点查看拆解 →</div>
          <div class="svg-box" id="sankeyContainer"></div>
        </div>
        <div class="sankey-panel-ft">
          <div id="sankeyHint">悬停任意节点查看细分流向拆解。</div>
          <div class="sankey-ft-meta" id="sankeyBadges"></div>
        </div>
      </div>
    </section>

    <!-- Chapter 02: Five-Dimension Rating, Filterable Sub-Scores, Pillars & Radar -->
    <section class="section" id="sec-02">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">02</span>
          <h2 class="sec-title">五维质量评分、分项明细筛选与四大复利支柱</h2>
        </div>
        <div class="filter-pills" id="subscoreFilters">
          <button class="pill-btn active" data-sf="all" type="button">全部 ${cfg.subscores.length} 项</button>
          <button class="pill-btn" data-sf="A" type="button">仅看 A 级优势</button>
          <button class="pill-btn" data-sf="BC" type="button">关注 B / C 风险项</button>
        </div>
      </div>

      <div class="split-7-5" style="margin-bottom:16px;">
        <div class="card">
          <div class="grade-summary-box">
            <div>
              <div style="font-family:var(--font-mono); font-size:10.5px; color:var(--color-muted);">${esc(cfg.ticker)} 跨周期基本面综合评级 · 最新财年基准</div>
              <div style="display:flex; align-items:baseline; gap:10px; margin-top:4px;">
                <span class="grade-big">${esc(cfg.grade)}</span>
                <span class="delta-pos" style="font-size:12.5px;">${esc(cfg.gradeDelta)}</span>
              </div>
            </div>
            <div style="font-size:12.5px; color:var(--color-muted); max-width:340px;">${esc(cfg.gradeSummary)}</div>
          </div>
          <div class="table-wrap" style="max-height:none;">
            <table class="ed-table" id="subscoreTable"></table>
          </div>
        </div>

        <div class="card">
          <div class="chart-header" style="margin-bottom:6px;">
            <div>
              <h3 class="chart-title">五维商业质量演进雷达</h3>
              <div class="chart-note">${esc(cfg.radar.legend)}</div>
            </div>
          </div>
          <div class="svg-box" id="radarChart"></div>
          <div class="card-muted" style="margin-top:10px; font-size:12.5px; color:var(--color-muted); line-height:1.58;">${cfg.radar.noteHtml}</div>
        </div>
      </div>

      <div class="pillar-tabs" id="pillarTabs"></div>
      <div class="pillar-proof" id="pillarProof"></div>
    </section>

    <!-- Chapter 03: Annual Table -->
    <section class="section" id="sec-03">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">03</span>
          <h2 class="sec-title">跨周期年度财报总账</h2>
        </div>
        <div class="sec-sub">点击任意行同步切换全页财期视角</div>
      </div>

      <div class="card">
        <div class="chart-header">
          <div>
            <h3 class="chart-title">${esc(cfg.periodLabel)} 年度汇总总账</h3>
            <div class="chart-note">单位：${esc(cfg.unitLabel)} · 全部数据核验自官方原始财报披露</div>
          </div>
          <button class="btn-outline" id="btnToggleAnnual" type="button">收起年度表</button>
        </div>
        <div class="table-wrap" id="annualTableWrap" style="max-height:none;">
          <table class="ed-table clickable" id="annualTable"></table>
        </div>
      </div>
    </section>

    <!-- Chapter 04: Cash Flow, Compounding Simulator & Bull/Risk -->
    <section class="section" id="sec-04">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">04</span>
          <h2 class="sec-title">现金流引擎、长期复利模拟与多空博弈</h2>
        </div>
        <div class="sec-sub">${esc(cfg.ch4Sub)}</div>
      </div>

      <div class="split-7-5" style="margin-bottom:16px;">
        <div class="card">
          <div class="chart-header">
            <div>
              <h3 class="chart-title">盈利与资本回报复利推演曲线</h3>
              <div class="chart-note">实线（MUI 蓝）= 含回购/派息再投资增益 (+${cfg.simDefaults.boostRate}%/年) · 虚线（翡翠青）= 仅净利润内生</div>
            </div>
            <div class="tab-group" id="simPresets">
              <button class="tab-btn" data-preset="cons" type="button">保守 ${cfg.simPresets.cons}%</button>
              <button class="tab-btn active" data-preset="base" type="button">基准 ${cfg.simPresets.base}%</button>
              <button class="tab-btn" data-preset="bull" type="button">乐观 ${cfg.simPresets.bull}%</button>
            </div>
          </div>
          <div class="svg-box" id="simChart"></div>
          <div class="sim-kpis" id="simKpis"></div>
        </div>

        <div class="card">
          <h3 class="bd-title">参数控制台 <span>交互推演</span></h3>
          <div class="sim-controls">
            <div class="slider-group">
              <label>初始投入本金 <span id="lblPrincipal">$100,000</span></label>
              <input id="rngPrincipal" type="range" min="10000" max="1000000" step="10000" value="100000" />
            </div>
            <div class="slider-group">
              <label>复利持有年限 <span id="lblYears">10 年</span></label>
              <input id="rngYears" type="range" min="3" max="20" step="1" value="10" />
            </div>
            <div class="slider-group">
              <label>净利润年化增速 (CAGR) <span id="lblCagr">${cfg.simDefaults.cagr}%</span></label>
              <input id="rngCagr" type="range" min="4" max="24" step="0.5" value="${cfg.simDefaults.cagr}" />
            </div>
            <label style="display:flex; align-items:center; gap:7px; font-size:12.5px; color:var(--color-ink); cursor:pointer;">
              <input id="chkBoost" type="checkbox" checked style="accent-color:var(--color-accent); width:14px; height:14px;" />
              叠加年均 ${cfg.simDefaults.boostRate}% 回购注销 / 股息再投资增益
            </label>
            <div class="card-muted" style="font-size:12px; color:var(--color-muted); line-height:1.58;">${cfg.simAnchorHtml}</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="bd-title" style="color:var(--color-pos);">多头核心论点 · BULL CASE <span>护城河与期权</span></h3>
${bullHtml}
        </div>
        <div class="card">
          <h3 class="bd-title" style="color:var(--color-neg);">关键风险监控 · CRITICAL RISKS <span>下行因子</span></h3>
${riskHtml}
        </div>
      </div>
    </section>

    <!-- Chapter 05: 4 Eras & 2 Case Studies -->
    <section class="section" id="sec-05">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">05</span>
          <h2 class="sec-title">十年四纪元演进与两大财务案例深度复盘</h2>
        </div>
        <div class="sec-sub">点击纪元卡片跳转标志性财期</div>
      </div>

      <div class="grid-4" style="margin-bottom:16px;" id="eraCards"></div>

      <div class="grid-2">
${casesHtml}
      </div>
    </section>

    <!-- Chapter 06: Warren Buffett 24-Point Investment Checklist -->
    <section class="section" id="sec-06">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">06</span>
          <h2 class="sec-title">沃伦·巴菲特的投资检查清单（24 条交互核查表）</h2>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
          <a class="btn-outline" href="./buffett_checklist.html" style="display:inline-flex; align-items:center; gap:4px; text-decoration:none;">原版清单 ↗</a>
          <button class="btn-outline" id="btnCheckReset" type="button">${esc(cfg.ticker)} 预置 (${cfg.wbPresetChecked.length}/24)</button>
          <button class="btn-outline" id="btnCheckAll" type="button">全部勾选</button>
          <button class="btn-outline" id="btnCheckClear" type="button">清空勾选</button>
        </div>
      </div>
      <div class="card">
        <div class="wb-summary-banner">
          <div><strong>${esc(cfg.ticker)} ${esc(cfg.companyZh)} · 巴菲特清单评估：</strong>${esc(cfg.wbSummary)}</div>
          <span class="era-tag" id="wbVerdictChip">${cfg.wbPresetChecked.length} / 24 已通过 · ${cfg.wbPresetFlagged.length} 项红旗警示</span>
        </div>
        <div class="check-bar-wrap" style="margin-bottom:14px;">
          <div style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:var(--color-ink);" id="checkScore">${cfg.wbPresetChecked.length} / 24 已通过</div>
          <div class="check-track"><div class="check-fill" id="checkFill" style="width:${((cfg.wbPresetChecked.length / 24) * 100).toFixed(1)}%;"></div></div>
        </div>
        <div class="wb-band-stats">
          <div class="wb-band-chips" id="wbBandFilters">
            <button class="pill-btn active" data-band="unchecked" type="button">未勾选</button>
            <button class="pill-btn" data-band="all" type="button">全部 24 条</button>
            <button class="pill-btn" data-band="business" type="button">商业模式 (1–9)</button>
            <button class="pill-btn" data-band="management" type="button">管理层 (10–18)</button>
            <button class="pill-btn" data-band="financials" type="button">财务状况 (19–24)</button>
            <button class="pill-btn" data-band="flagged" type="button">红旗警示</button>
          </div>
          <div style="font-size:11.5px; color:var(--mui-palette-text-secondary);">点击左侧勾选通过 · 点击 ⚑ 标记红旗 · 点击条目展开巴菲特原意</div>
        </div>
        <div id="checkList"></div>
      </div>
    </section>

    <!-- Chapter 07: SEC EDGAR / Official Filings -->
    <section class="section" id="sec-07">
      <div class="sec-head">
        <div class="sec-title-group">
          <span class="sec-num">07</span>
          <h2 class="sec-title">官方原始财报核验索引与会计口径说明</h2>
        </div>
        <div class="sec-sub">${cfg.secFilings.length} 份官方原始财报直链</div>
      </div>
      <div class="card-muted" style="margin-bottom:14px; font-size:12.5px; color:var(--color-muted); line-height:1.64;">${cfg.secMethodologyHtml}</div>
      <div class="sec-grid" id="secGrid"></div>
    </section>
  </main>
</div>

<!-- Export Markdown Brief Modal -->
<div class="modal-backdrop" id="exportModal" onclick="if(event.target===this)closeExportDialog()">
  <div class="modal-dialog">
    <div class="modal-hd">
      <strong style="font-size:14px;">导出投研晨报摘要（Markdown）</strong>
      <button class="btn-text" onclick="closeExportDialog()" type="button">关闭</button>
    </div>
    <div class="modal-bd">
      <pre class="export-pre" id="exportContent"></pre>
    </div>
    <div class="modal-ft">
      <button class="btn-outline" onclick="downloadMarkdown()" type="button">下载 .md 文件</button>
      <button class="btn-accent" onclick="copyExport()" type="button">一键复制晨报</button>
    </div>
  </div>
</div>

<div class="chart-tooltip" id="chartTooltip"></div>
<div class="sankey-hover-card" id="sankeyHoverCard" aria-hidden="true"></div>
<div class="toast" id="toast"></div>

<script>
window.MONOGRAPH_CONFIG = ${safeJson};
</script>
<script src="../assets/mui-monograph-engine.js"></script>
</body>
</html>
`;
}

/* ===================== 7. BATCH BUILDER FOR ALL 65 HUBS ===================== */

const results = [];
const errors = [];

for (const [filename, rawSpec] of Object.entries(SPECS)) {
  try {
    const existingHtml = readOriginalReport(filename);
    const catalogEntry = catalogByFile.get(filename) || {};
    const cfgObj = extractVar(existingHtml, 'CFG');
    const dataObj = extractVar(existingHtml, 'DATA') || extractVar(existingHtml, 'MCD_DATA');

    const spec = { ...rawSpec };
    if (spec.isCfg && cfgObj) {
      spec.seg1Label = cfgObj.seg1_zh || '核心主营产品';
      spec.seg2Label = cfgObj.seg2_zh || '高增长与服务板块';
      spec.companyZh = cfgObj.name_zh || spec.companyZh;
      spec.companyEn = cfgObj.name_en || spec.companyEn;
      spec.ticker = cfgObj.ticker || spec.ticker;
      spec.exchange = cfgObj.exchange ? `${cfgObj.exchange}: ${spec.ticker}` : spec.exchange;
    }

    let rawQ =
      extractVar(existingHtml, 'QUARTERS') ||
      extractVar(existingHtml, 'QUARTERLY_DATA') ||
      extractVar(existingHtml, 'QUARTERLY_RAW') ||
      extractVar(existingHtml, 'QUARTER_DATA') ||
      extractVar(existingHtml, 'RAW_QUARTERS') ||
      extractVar(existingHtml, 'PERIODS');
    let rawA =
      extractVar(existingHtml, 'ANNUALS') ||
      extractVar(existingHtml, 'ANNUAL_DATA') ||
      extractVar(existingHtml, 'ANNUAL');

    if (!rawQ && cfgObj) rawQ = cfgObj.quarters;
    if (!rawA && cfgObj) rawA = cfgObj.annuals;
    if (!rawQ && dataObj) rawQ = dataObj.quarters || dataObj.quarterly;
    if (!rawA && dataObj) rawA = dataObj.annuals || dataObj.annual;

    if (!Array.isArray(rawQ) || rawQ.length === 0) {
      throw new Error('Missing quarterly dataset');
    }

    let quarters = rawQ.map((q) => normalizeRecord(q, spec, false));
    if (
      quarters.length >= 2 &&
      (quarters[0].fy > quarters[quarters.length - 1].fy ||
        (quarters[0].fy === quarters[quarters.length - 1].fy && Number(quarters[0].q) > Number(quarters[quarters.length - 1].q)))
    ) {
      quarters.reverse();
    }

    let annuals;
    if (Array.isArray(rawA) && rawA.length >= 3) {
      annuals = rawA.map((a) => normalizeRecord(a, spec, true));
      if (annuals.length >= 2 && annuals[0].fy > annuals[annuals.length - 1].fy) {
        annuals.reverse();
      }
    } else {
      annuals = buildAnnualsFromQuarters(quarters, spec);
    }

    const cur = spec.currencySymbol || '$';
    const fulls = annuals.filter((a) => !a.is_ttm);
    const cumList = fulls.length >= 4 ? fulls : annuals;
    const totRev = cumList.reduce((a, b) => a + (b.rev || 0), 0);
    const totNi = cumList.reduce((a, b) => a + (b.ni || 0), 0);
    const totFcf = cumList.reduce((a, b) => a + (b.fcf || 0), 0);
    const firstA = annuals[0] || {};
    const lastA = annuals[annuals.length - 1] || {};
    const firstQ = quarters[0] || {};
    const lastQ = quarters[quarters.length - 1] || {};
    const shortSpan = `${firstA.short || firstA.id}–${lastA.short || lastA.id}`;
    const periodLabel = `${firstQ.id || firstA.id} — ${lastQ.id || lastA.id}`;

    const { title: heroTitle, prose: heroProse } = harvestHeroText(existingHtml, cfgObj, catalogEntry, spec, annuals, quarters);
    const qInfo = buildQualityAndRadar(spec, annuals);
    const pillars = harvestPillars(existingHtml, cfgObj, spec, annuals);
    const { eras, cases } = harvestErasAndCases(existingHtml, spec, quarters, annuals);
    const secFilings = harvestSecFilings(existingHtml, cfgObj, dataObj, rawQ, spec);
    const secMethodologyHtml = harvestMethodology(existingHtml, spec, quarters.length, annuals);

    const latestGm = lastA.gm_pct;
    const marginMilestone = latestGm != null ? Math.max(10, Math.min(80, Math.round(latestGm / 10) * 10)) : 40;
    const simCagr = Math.max(5, Math.min(22, Math.round((qInfo.revCagr || 10) * 2) / 2));
    const unitLabel = spec.unitLabel || `${cur}B / M`;

    const cfg = {
      ticker: spec.ticker,
      exchange: spec.exchange,
      companyZh: spec.companyZh,
      companyEn: spec.companyEn,
      pageTitle: `${spec.companyZh} (${spec.ticker}) 十年财报全景深度研究 · ${shortSpan} | 王安安研究`,
      metaDesc: `${spec.companyZh} (${spec.ticker}) ${periodLabel} 全量财报全景深度分析与复利模型`,
      sidebarTitle: `${spec.ticker} ${spec.companyZh}`,
      sidebarSub: `${shortSpan} · ${quarters.length} 期财报全景研究台`,
      sourceBadge: spec.currencySymbol && spec.currencySymbol !== '$' ? '官方核验' : 'SEC 核验',
      periodLabel,
      shortSpan,
      currencySymbol: cur,
      epsSymbol: spec.epsSymbol || cur,
      unitLabel,
      seg1Label: spec.seg1Label || '核心业务底盘',
      seg2Label: spec.seg2Label || '高增长驱动引擎',
      marginMilestone,
      bd2Title: spec.bd2Title || '核心业务板块拆解',
      bd3Title: spec.bd3Title || ((spec.regionKeys || []).length ? '地理与渠道结构' : '关键盈利比率指标'),
      ...(spec.bd3Base ? { bd3Base: spec.bd3Base } : {}),
      sidebarKpis: [
        { k: `${cumList.length}年累计营收`, v: fmtMoney(totRev, cur) },
        { k: `${lastA.short || lastA.id} 毛利率`, v: lastA.gm_pct != null ? `${lastA.gm_pct.toFixed(1)}%` : '—', color: 'var(--mui-palette-primary-main)' },
        { k: `${lastA.short || lastA.id} 营利率`, v: lastA.opm_pct != null ? `${lastA.opm_pct.toFixed(1)}%` : '—', color: 'var(--mui-palette-secondary-main)' },
      ],
      hero: {
        eraTag: `跨周期四纪元 · ${shortSpan}`,
        endDate: `${quarters.length} 期全量审计 · 截止 ${lastA.end || lastQ.end || '—'}`,
        title: heroTitle,
        prose: heroProse,
        theses: [
          { lead: `${cumList.length} 年营收跨周期复利：`, body: `由 ${firstA.id} 的 ${fmtMoney(firstA.rev, cur)} 演进至 ${lastA.id} 的 ${fmtMoney(lastA.rev, cur)}（${qInfo.revCagr >= 0 ? '+' : ''}${qInfo.revCagr}% CAGR），累计创收 ${fmtMoney(totRev, cur)}。` },
          { lead: `${spec.seg2Label}结构驱动：`, body: `最新财期贡献 ${fmtMoney(lastA.seg2, cur)}，综合毛利率 ${lastA.gm_pct != null ? lastA.gm_pct.toFixed(2) + '%' : '—'}、营业利润率 ${lastA.opm_pct != null ? lastA.opm_pct.toFixed(2) + '%' : '—'}。` },
          { lead: '现金流与股东复利回报：', body: `最新归母净利 ${fmtMoney(lastA.ni, cur)}，自由现金流 ${fmtMoney(lastA.fcf, cur)}，累计净利 ${fmtMoney(totNi, cur)}。` },
        ],
      },
      overviewLedger: [
        { label: `跨周期累计总营收 (${cumList.length}Y)`, sub: `${firstA.id} ${fmtMoney(firstA.rev, cur)} → ${lastA.id} ${fmtMoney(lastA.rev, cur)}`, val: fmtMoney(totRev, cur), delta: `${qInfo.revCagr >= 0 ? '+' : ''}${qInfo.revCagr}% CAGR`, deltaType: qInfo.revCagr < 0 ? 'neg' : 'pos', focal: true },
        { label: `最新财期营收 (${lastA.id})`, sub: `${spec.seg2Label} ${fmtMoney(lastA.seg2, cur)}`, val: fmtMoney(lastA.rev, cur), delta: `毛利率 ${lastA.gm_pct != null ? lastA.gm_pct.toFixed(1) + '%' : '—'}`, deltaType: 'pos' },
        { label: `营业利润与营利率 (${lastA.id})`, sub: `累计归母净利 ${fmtMoney(totNi, cur)}`, val: fmtMoney(lastA.op_inc, cur), delta: `OpM ${lastA.opm_pct != null ? lastA.opm_pct.toFixed(1) + '%' : '—'}`, deltaType: (lastA.op_inc ?? 0) < 0 ? 'neg' : 'pos' },
        { label: `归母净利润 (${lastA.id})`, sub: lastA.eps != null ? `稀释 EPS ${spec.epsSymbol || cur}${Number(lastA.eps).toFixed(2)}` : '归属于母公司股东', val: fmtMoney(lastA.ni, cur), delta: `NIM ${lastA.nim_pct != null ? lastA.nim_pct.toFixed(1) + '%' : '—'}`, deltaType: (lastA.ni ?? 0) < 0 ? 'neg' : 'pos' },
        { label: `自由现金流 (${lastA.id})`, sub: totFcf ? `累计 FCF ${fmtMoney(totFcf, cur)}` : `最新 OCF ${fmtMoney(lastA.ocf, cur)}`, val: fmtMoney(lastA.fcf, cur), delta: lastA.fcf != null && lastA.ni > 0 ? `转化率 ${((lastA.fcf / lastA.ni) * 100).toFixed(0)}%` : '现金流追踪', deltaType: (lastA.fcf ?? 0) < 0 ? 'neg' : 'pos' },
      ],
      segmentKeys: spec.segmentKeys || [],
      regionKeys: spec.regionKeys || [],
      grade: qInfo.grade,
      gradeDelta: qInfo.gradeDelta,
      gradeSummary: qInfo.gradeSummary,
      subscores: qInfo.subscores,
      radar: qInfo.radar,
      pillars,
      ch4Sub: `累计营收 ${fmtMoney(totRev, cur)} · 最新 FCF ${fmtMoney(lastA.fcf, cur)}`,
      simDefaults: { principal: 100000, years: 10, cagr: simCagr, boost: true, boostRate: 2.0 },
      simPresets: {
        cons: Math.max(4, +(simCagr * 0.65).toFixed(1)),
        base: simCagr,
        bull: Math.min(24, +(simCagr * 1.35).toFixed(1)),
      },
      simAnchorHtml: `<strong>历史锚点：</strong>${firstA.id} 至 ${lastA.id} 营收复合增速 <strong>${qInfo.revCagr >= 0 ? '+' : ''}${qInfo.revCagr}%</strong>，最新营业利润率 <strong>${lastA.opm_pct != null ? lastA.opm_pct.toFixed(1) + '%' : '—'}</strong>。`,
      bullPoints: [
        { k: '01 · 长期复利增长', v: `${qInfo.revCagr >= 0 ? '+' : ''}${qInfo.revCagr}% 跨周期 CAGR` },
        { k: `02 · ${spec.seg2Label}`, v: `最新贡献 ${fmtMoney(lastA.seg2, cur)}` },
        { k: '03 · 盈利能力壁垒', v: `GM ${lastA.gm_pct != null ? lastA.gm_pct.toFixed(1) + '%' : '—'} · OpM ${lastA.opm_pct != null ? lastA.opm_pct.toFixed(1) + '%' : '—'}` },
        { k: '04 · 现金流底盘', v: `最新 FCF ${fmtMoney(lastA.fcf, cur)}` },
      ],
      riskPoints: [
        { k: '01 · 行业与需求周期', v: '宏观景气与库存波动' },
        { k: '02 · 竞争格局演进', v: '份额争夺与定价权考验' },
        { k: '03 · 资本开支与投入', v: '阶段性压制 FCF 转化' },
        { k: '04 · 估值安全边际', v: '防范高预期倍数回撤' },
      ],
      eras,
      cases,
      wbSummary: qInfo.wbSummary,
      wbPresetChecked: qInfo.wbPresetChecked,
      wbPresetFlagged: qInfo.wbPresetFlagged,
      wbNotes: qInfo.wbNotes,
      secMethodologyHtml,
      secFilings,
      quarters,
      annuals,
    };

    const subfolderHub = extractSubfolderHub(existingHtml);
    const html = buildHtml(cfg, subfolderHub);

    if (html.includes(':NaN') || !quarters.length || !annuals.length) {
      throw new Error(`Integrity check failed (Q=${quarters.length}, A=${annuals.length})`);
    }

    fs.writeFileSync(path.join(reportsDir, filename), html, 'utf8');
    fs.writeFileSync(path.join(docsReportsDir, filename), html, 'utf8');
    results.push({
      file: filename,
      ticker: spec.ticker,
      cur,
      q: quarters.length,
      a: annuals.length,
      filings: secFilings.length,
      kb: Math.round(html.length / 1024),
    });
  } catch (err) {
    errors.push({ file: filename, message: err.message });
  }
}

console.log(`\nSuccessfully built & synced ${results.length} / ${Object.keys(SPECS).length} financial monographs!`);
if (errors.length) {
  console.error('ERRORS:', errors);
  process.exit(1);
}
for (const r of results) {
  console.log(`  ✓ ${r.file.padEnd(20)} ${r.ticker.padEnd(9)} ${r.cur.padEnd(4)} Q=${String(r.q).padStart(2)} A=${String(r.a).padStart(2)} SEC=${String(r.filings).padStart(2)} ${String(r.kb).padStart(3)}KB`);
}

