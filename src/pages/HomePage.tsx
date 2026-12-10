import React, { useMemo, useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Paper from '@mui/material/Paper';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ChecklistOutlinedIcon from '@mui/icons-material/ChecklistOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import {
  getCatalog,
  FLAGSHIP_FINANCIAL_HUBS,
  isTenYearFinancialHub,
  INVESTOR_ENTITY_IDS,
} from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { TenYearFinancialCard } from '../components/TenYearFinancialCard';
import { MONOGRAPH_CARDS_BY_FILE } from '../monographCardsData';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

const HERO_PHRASES = {
  zh: ['价格与价值', '公司与高管', '文化与护城河', '时间与复利'],
  en: ['Price & Value', 'Moat & Leaders', 'Culture & Cash', 'Time & Compounding'],
};

const PRINCIPLES = [
  {
    key: 'ownership',
    zhTitle: '买股票就是买公司',
    enTitle: 'Stocks Are Fractional Businesses',
    zhDesc: '拒绝把股票当作波动的代码，从十年四十季 SEC 原始财报与现金流底稿出发，理解企业真实的资本回报机制。',
    enDesc: 'Treat every ticker as a business ownership stake backed by 10-year SEC EDGAR filings and free cash flow audits.',
    icon: <AccountBalanceOutlinedIcon sx={{ fontSize: 22 }} />,
  },
  {
    key: 'moat',
    zhTitle: '深宽护城河与高 ROIC',
    enTitle: 'Durable Moats & High ROIC',
    zhDesc: '拆解商业模式、网络效应、转换成本与规模经济，区分“短期周期暴利”与“跨周期持续复利机器”。',
    enDesc: 'Dissect network effects, switching costs, and pricing power to separate cyclical windfalls from true compounders.',
    icon: <TrendingUpIcon sx={{ fontSize: 22 }} />,
  },
  {
    key: 'culture',
    zhTitle: '高管与企业文化基因',
    enTitle: 'Leadership & Culture DNA',
    zhDesc: '穿透创始人传记、关键高管履历与资本配置历史，检验管理层是否真正与长期股东利益站在一起。',
    enDesc: 'Audit executive track records, organizational culture, and capital allocation discipline across decades.',
    icon: <GroupsOutlinedIcon sx={{ fontSize: 22 }} />,
  },
  {
    key: 'discipline',
    zhTitle: '安全边际与 24 条清单',
    enTitle: 'Margin of Safety & Checklist',
    zhDesc: '以沃伦·巴菲特 24 条买入核查清单为纪律防线，在价格显著低于内在价值时果断出手、长期持有。',
    enDesc: 'Apply Warren Buffett’s 24-point investment checklist systematically to enforce discipline and margin of safety.',
    icon: <ChecklistOutlinedIcon sx={{ fontSize: 22 }} />,
  },
];

export const HomePage: React.FC = () => {
  const { lang, setSearchOpen } = useAppState();
  const isEn = lang === 'en';
  const catalog = useMemo(() => getCatalog(), []);
  const [activeCat, setActiveCat] = useState<string>('fin');
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;
    const t = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % HERO_PHRASES.zh.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, []);

  const entityMap = useMemo(() => {
    const m = new Map<string, (typeof catalog.entities)[number]>();
    catalog.entities.forEach((e) => m.set(e.id, e));
    return m;
  }, [catalog.entities]);

  const stats = useMemo(() => {
    const tenYearCount = catalog.reports.filter(
      (r) => Boolean(MONOGRAPH_CARDS_BY_FILE[r.file]) || isTenYearFinancialHub(r)
    ).length;
    return {
      totalReports: catalog.reports.length,
      totalEntities: catalog.entities.length,
      tenYearHubs: tenYearCount,
      categories: catalog.cats.length,
    };
  }, [catalog]);

  const activeCatReports = useMemo(() => {
    const matched = catalog.reports.filter((r) => r.cats.includes(activeCat));
    if (activeCat === 'fin') {
      const hubs = matched.filter(
        (r) => Boolean(MONOGRAPH_CARDS_BY_FILE[r.file]) || isTenYearFinancialHub(r)
      );
      return hubs.slice(0, 9);
    }
    return matched.slice(0, 9);
  }, [catalog.reports, activeCat]);

  const topEntities = useMemo(() => {
    const counts = new Map<string, number>();
    catalog.reports.forEach((r) => counts.set(r.entity, (counts.get(r.entity) ?? 0) + 1));
    return [...catalog.entities]
      .map((e) => ({ ...e, count: counts.get(e.id) ?? 0 }))
      .filter((e) => e.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 18);
  }, [catalog]);

  const phrase = isEn ? HERO_PHRASES.en[phraseIdx] : HERO_PHRASES.zh[phraseIdx];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      {/* 1. Calm Apple Editorial Hero (Opaque Content Cell — Zero Blueprint Grid / Zero Gradients) */}
      <Card
        sx={{
          mb: 5,
          p: { xs: 3, sm: 5, md: 6 },
          borderRadius: '22px',
        }}
      >
        <Box sx={{ maxWidth: 820 }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: 'inline-block',
              fontFamily: FONT_MONO,
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              mb: 1.75,
            }}
          >
            {isEn
              ? `SEC EDGAR Audited · ${stats.totalReports} Reports · ${stats.tenYearHubs} 10Y Monographs`
              : `SEC EDGAR 全量核验 · ${stats.totalReports} 篇研报 · ${stats.tenYearHubs} 家十年财报中枢`}
          </Typography>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.125rem', sm: '2.85rem', md: '3.25rem' },
              mb: 2,
              letterSpacing: '-0.025em',
            }}
          >
            <Box component="span" sx={{ color: 'primary.main' }}>
              {phrase}
            </Box>
            <br />
            {isEn ? 'Aligned Through Long-Term Research' : '终将精准对齐'}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: '1rem', md: '1.0625rem' }, lineHeight: 1.65, mb: 3.5, maxWidth: 660 }}
          >
            {isEn
              ? 'Deep 10-year 40-quarter SEC financial monographs, business model dissections, executive dossiers, corporate culture DNA, and Warren Buffett’s 24-point investment checklist — open and free.'
              : '深度公司商业拆解、十年四十季 SEC 财报全景专论、高管权力图谱、企业文化基因与巴菲特 24 条核查清单。专注长期基本面，坚守安全边际，全站免费开源。'}
          </Typography>

          {/* Action hierarchy (buttons.md): 1 Prominent, 1 Tinted, 1 Plain */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 4 }}>
            <Button
              component="a"
              href="./reports/drv_aapl_08.html"
              variant="contained"
              size="large"
              startIcon={<AssessmentOutlinedIcon />}
              endIcon={<ArrowForwardIcon />}
              sx={{ px: 2.75 }}
            >
              {isEn ? 'Open AAPL 10Y Monograph' : '阅读 AAPL 十年财报专论'}
            </Button>
            <Button
              component="a"
              href="./blocks.html"
              variant="outlined"
              size="large"
              startIcon={<LibraryBooksOutlinedIcon />}
              sx={{ px: 2.5 }}
            >
              {isEn ? `Browse All ${stats.totalReports} Reports` : `浏览全部 ${stats.totalReports} 篇研报`}
            </Button>
            <Button
              onClick={() => setSearchOpen(true)}
              variant="text"
              size="large"
              startIcon={<SearchIcon />}
              sx={{ px: 2, color: 'primary.main' }}
            >
              {isEn ? 'Quick Search (⌘K)' : '快捷检索 (⌘K)'}
            </Button>
          </Stack>

          {/* Inset Grouped KPI Ledger */}
          <Grid container spacing={1.5}>
            {[
              { val: String(stats.totalReports), label: isEn ? 'Interactive Reports' : '交互式深度研报' },
              { val: `${stats.tenYearHubs}`, label: isEn ? '10-Year Financial Hubs' : '十年财报全景中枢' },
              { val: String(stats.totalEntities), label: isEn ? 'Companies & Masters' : '覆盖公司与大师' },
              { val: '24', label: isEn ? 'Buffett Checklist Items' : '巴菲特核查条款' },
            ].map((item) => (
              <Grid key={item.label} size={{ xs: 6, sm: 3 }}>
                <Paper
                  sx={(theme) => ({
                    p: 2,
                    borderRadius: '14px',
                    backgroundColor: APPLE_TOKENS.light.bgGrouped,
                    border: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
                    ...theme.applyStyles('dark', {
                      backgroundColor: APPLE_TOKENS.dark.bgGrouped,
                      borderColor: APPLE_TOKENS.dark.separatorSubtle,
                    }),
                  })}
                >
                  <Typography
                    sx={{
                      fontFamily: FONT_MONO,
                      fontWeight: 700,
                      fontSize: '1.5rem',
                      color: 'text.primary',
                      lineHeight: 1.2,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {item.val}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, display: 'block', mt: 0.4 }}>
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Card>

      {/* 2. Flagship 10-Year Financial Monographs */}
      <Box sx={{ mb: 6 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 2,
            mb: 2.5,
          }}
        >
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontFamily: FONT_MONO, fontWeight: 600, letterSpacing: '0.06em', display: 'block', mb: 0.5 }}
            >
              {isEn ? '71 TEN-YEAR MONOGRAPHS · SEC EDGAR' : '71 家十年四十季财报中枢 · SEC EDGAR'}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.375rem', md: '1.75rem' } }}>
              {isEn ? 'Flagship 10-Year Financial Monographs' : '旗舰十年财报全景专论'}
            </Typography>
          </Box>
          <Button
            component="a"
            href="./blocks.html?cat=fin"
            endIcon={<ArrowForwardIcon />}
            size="small"
            sx={{ color: 'primary.main' }}
          >
            {isEn ? 'All 71 Financial Hubs' : '查看全部 71 家财报分析'}
          </Button>
        </Box>

        <Grid container spacing={2}>
          {FLAGSHIP_FINANCIAL_HUBS.map((hub) => (
            <Grid key={hub.file} size={{ xs: 12, sm: 6, md: 4 }}>
              <TenYearFinancialCard hub={MONOGRAPH_CARDS_BY_FILE[hub.file] ?? hub} isEn={isEn} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 3. Six Research Dimensions */}
      <Card sx={{ mb: 6, overflow: 'hidden', borderRadius: '22px' }}>
        <Box
          sx={{
            px: { xs: 2.5, sm: 3.5 },
            pt: 3,
            pb: 2,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.375rem', md: '1.65rem' }, mb: 0.5 }}>
              {isEn ? 'Six Research Dimensions' : '六大研究维度精选'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {isEn
                ? 'Switch dimensions to explore curated monographs across financials, business models, and masters.'
                : '按研究维度切换浏览代表性深度研报与全景中枢。'}
            </Typography>
          </Box>
          <Button
            component="a"
            href={`./blocks.html?cat=${encodeURIComponent(activeCat)}`}
            variant="outlined"
            size="small"
            endIcon={<ArrowForwardIcon />}
          >
            {isEn ? 'View All in Dimension' : '查看该维度全部研报'}
          </Button>
        </Box>

        <Box sx={{ borderTop: '0.5px solid', borderBottom: '0.5px solid', borderColor: 'divider', px: { xs: 1.5, sm: 2.5 } }}>
          <Tabs
            value={activeCat}
            onChange={(_, v) => setActiveCat(v)}
            variant="scrollable"
            scrollButtons="auto"
          >
            {catalog.cats.map((c) => {
              const cnt = catalog.reports.filter((r) => r.cats.includes(c.id)).length;
              return (
                <Tab
                  key={c.id}
                  value={c.id}
                  label={
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                      <span>{isEn ? c.en : c.zh}</span>
                      <Box
                        component="span"
                        sx={(theme) => ({
                          px: 0.75,
                          py: 0.1,
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontFamily: FONT_MONO,
                          backgroundColor: APPLE_TOKENS.light.fill2,
                          color: 'text.secondary',
                          ...theme.applyStyles('dark', {
                            backgroundColor: APPLE_TOKENS.dark.fill2,
                          }),
                        })}
                      >
                        {cnt}
                      </Box>
                    </Stack>
                  }
                />
              );
            })}
          </Tabs>
        </Box>

        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Grid container spacing={2}>
            {activeCatReports.map((rep) => {
              const monoHub = MONOGRAPH_CARDS_BY_FILE[rep.file];
              if (monoHub) {
                return (
                  <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
                    <TenYearFinancialCard hub={monoHub} isEn={isEn} />
                  </Grid>
                );
              }
              const ent = entityMap.get(rep.entity);
              return (
                <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Paper
                    component="a"
                    href={`./reports/${rep.file}`}
                    sx={(theme) => ({
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      p: 2.25,
                      borderRadius: '14px',
                      textDecoration: 'none',
                      color: 'inherit',
                      backgroundColor: APPLE_TOKENS.light.bgGrouped,
                      border: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
                      transition: 'border-color 160ms ease, transform 180ms cubic-bezier(0.32, 0.72, 0, 1)',
                      '&:hover': {
                        borderColor: APPLE_TOKENS.light.separator,
                        transform: 'translateY(-1px)',
                      },
                      ...theme.applyStyles('dark', {
                        backgroundColor: APPLE_TOKENS.dark.bgGrouped,
                        borderColor: APPLE_TOKENS.dark.separatorSubtle,
                        '&:hover': {
                          borderColor: APPLE_TOKENS.dark.separator,
                        },
                      }),
                    })}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                      <Box
                        component="span"
                        sx={{
                          fontFamily: FONT_MONO,
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'primary.main',
                        }}
                      >
                        {ent?.ticker ?? rep.entity.toUpperCase()}
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO }}>
                        {isEn ? ent?.en : ent?.zh}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        lineHeight: 1.48,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Card>

      {/* 4. Top Companies & Investors Directory */}
      <Box sx={{ mb: 6 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: 2.5,
          }}
        >
          <Box>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.375rem', md: '1.65rem' }, mb: 0.5 }}>
              {isEn ? 'Companies & Value Investing Masters' : '核心覆盖公司与投资大师档案'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {isEn
                ? `${stats.totalEntities} curated dossiers covering tech compounders, semiconductors, consumer moats, and legendary investors.`
                : `共收录 ${stats.totalEntities} 个独立主体档案，涵盖科技复利巨头、半导体产业链与价值投资宗师。`}
            </Typography>
          </Box>
          <Button
            component="a"
            href="./google-executives.html?company=apple"
            endIcon={<ArrowForwardIcon />}
            size="small"
            sx={{ color: 'primary.main' }}
          >
            {isEn ? 'Explore All Dossiers' : '进入全部公司与人物档案'}
          </Button>
        </Box>

        <Grid container spacing={1.5}>
          {topEntities.map((ent) => {
            const isMaster = INVESTOR_ENTITY_IDS.has(ent.id);
            return (
              <Grid key={ent.id} size={{ xs: 6, sm: 4, md: 2 }}>
                <Card
                  sx={(theme) => ({
                    height: '100%',
                    borderRadius: '14px',
                    '&:hover': {
                      borderColor: APPLE_TOKENS.light.separator,
                      transform: 'translateY(-1px)',
                    },
                    ...theme.applyStyles('dark', {
                      '&:hover': {
                        borderColor: APPLE_TOKENS.dark.separator,
                      },
                    }),
                  })}
                >
                  <CardActionArea
                    component="a"
                    href={`./google-executives.html?company=${encodeURIComponent(ent.id)}`}
                    sx={{ p: 1.75, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                  >
                    <Stack direction="row" sx={{ justifyContent: 'space-between', width: '100%', alignItems: 'center', mb: 0.75 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: FONT_MONO,
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          color: isMaster ? 'secondary.main' : 'primary.main',
                        }}
                      >
                        {ent.ticker}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontFamily: FONT_MONO, fontSize: '0.75rem', fontWeight: 600 }}
                      >
                        {ent.count}
                      </Typography>
                    </Stack>
                    <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600, width: '100%' }}>
                      {isEn ? ent.en : ent.zh}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" noWrap sx={{ width: '100%' }}>
                      {ent.sub}
                    </Typography>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* 5. Four Investment Principles (No decorative 01/02/03/04 markers per SKILL.md › Lens 3) */}
      <Box>
        <Typography variant="h2" sx={{ fontSize: { xs: '1.375rem', md: '1.65rem' }, mb: 2.5 }}>
          {isEn ? 'Value Investing Research Framework' : '价值投资研究原则与核查纪律'}
        </Typography>
        <Grid container spacing={2}>
          {PRINCIPLES.map((p) => (
            <Grid key={p.key} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card sx={{ height: '100%', p: 2.5, borderRadius: '16px' }}>
                <Box
                  sx={(theme) => ({
                    width: 40,
                    height: 40,
                    borderRadius: '10px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: APPLE_TOKENS.light.fill2,
                    color: 'primary.main',
                    mb: 1.75,
                    ...theme.applyStyles('dark', {
                      backgroundColor: APPLE_TOKENS.dark.fill2,
                    }),
                  })}
                >
                  {p.icon}
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.75 }}>
                  {isEn ? p.enTitle : p.zhTitle}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {isEn ? p.enDesc : p.zhDesc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};
