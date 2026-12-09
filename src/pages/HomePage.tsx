import React, { useMemo, useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ChecklistOutlinedIcon from '@mui/icons-material/ChecklistOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import {
  getCatalog,
  FLAGSHIP_FINANCIAL_HUBS,
  isTenYearFinancialHub,
  INVESTOR_ENTITY_IDS,
} from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { FONT_MONO } from '../theme';

const HERO_PHRASES = {
  zh: ['价格与价值', '公司与高管', '文化与护城河', '时间与复利'],
  en: ['Price & Value', 'Moat & Leaders', 'Culture & Cash', 'Time & Compounding'],
};

const PRINCIPLES = [
  {
    idx: '01',
    zhTitle: '买股票就是买公司',
    enTitle: 'Stocks Are Fractional Businesses',
    zhDesc: '拒绝把股票当作波动的代码，从十年四十季 SEC 原始财报与现金流底稿出发，理解企业真实的资本回报机制。',
    enDesc: 'Treat every ticker as a business ownership stake backed by 10-year SEC EDGAR filings and free cash flow audits.',
    icon: <AccountBalanceOutlinedIcon color="primary" />,
  },
  {
    idx: '02',
    zhTitle: '深宽护城河与高 ROIC',
    enTitle: 'Durable Moats & High ROIC',
    zhDesc: '拆解商业模式、网络效应、转换成本与规模经济，区分“短期周期暴利”与“跨周期持续复利机器”。',
    enDesc: 'Dissect network effects, switching costs, and pricing power to separate cyclical windfalls from true compounders.',
    icon: <TrendingUpIcon color="secondary" />,
  },
  {
    idx: '03',
    zhTitle: '高管与企业文化基因',
    enTitle: 'Leadership & Culture DNA',
    zhDesc: '穿透创始人传记、关键高管履历与资本配置历史，检验管理层是否真正与长期股东利益站在一起。',
    enDesc: 'Audit executive track records, organizational culture, and capital allocation discipline across decades.',
    icon: <GroupsOutlinedIcon color="primary" />,
  },
  {
    idx: '04',
    zhTitle: '安全边际与 24 条清单',
    enTitle: 'Margin of Safety & Checklist',
    zhDesc: '以沃伦·巴菲特 24 条买入核查清单为纪律防线，在价格显著低于内在价值时果断出手、长期持有。',
    enDesc: 'Apply Warren Buffett’s 24-point investment checklist systematically to enforce discipline and margin of safety.',
    icon: <ChecklistOutlinedIcon color="secondary" />,
  },
];

export const HomePage: React.FC = () => {
  const { lang, setSearchOpen } = useAppState();
  const isEn = lang === 'en';
  const catalog = useMemo(() => getCatalog(), []);
  const [activeCat, setActiveCat] = useState<string>('fin');
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % HERO_PHRASES.zh.length);
    }, 3200);
    return () => window.clearInterval(t);
  }, []);

  const entityMap = useMemo(() => {
    const m = new Map<string, (typeof catalog.entities)[number]>();
    catalog.entities.forEach((e) => m.set(e.id, e));
    return m;
  }, [catalog.entities]);

  const stats = useMemo(() => {
    const tenYearCount = catalog.reports.filter(isTenYearFinancialHub).length;
    return {
      totalReports: catalog.reports.length,
      totalEntities: catalog.entities.length,
      tenYearHubs: tenYearCount,
      categories: catalog.cats.length,
    };
  }, [catalog]);

  const activeCatReports = useMemo(() => {
    const matched = catalog.reports.filter((r) => r.cats.includes(activeCat));
    // Prioritize 10Y hubs when viewing fin
    if (activeCat === 'fin') {
      const hubs = matched.filter(isTenYearFinancialHub);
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
      {/* 1. Blueprint Grid MUI Hero */}
      <Card
        sx={(theme) => ({
          position: 'relative',
          overflow: 'hidden',
          mb: 5,
          p: { xs: 3, sm: 5, md: 6 },
          backgroundImage:
            'linear-gradient(rgba(0, 115, 230, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 115, 230, 0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          '&::after': {
            content: '""',
            position: 'absolute',
            top: -110,
            right: -110,
            width: 360,
            height: 360,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 115, 230, 0.20) 0%, transparent 70%)',
            pointerEvents: 'none',
          },
          ...theme.applyStyles('dark', {
            backgroundImage:
              'linear-gradient(rgba(51, 153, 255, 0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(51, 153, 255, 0.065) 1px, transparent 1px)',
          }),
        })}
      >
        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 820 }}>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2.5 }}>
            <Chip
              icon={<VerifiedOutlinedIcon sx={{ fontSize: 16 }} />}
              label={isEn ? 'SEC EDGAR Verified · Material UI v9' : 'SEC EDGAR 全量核验 · Material UI 研究台'}
              size="small"
              color="primary"
              variant="outlined"
              sx={{
                fontFamily: FONT_MONO,
                fontSize: '0.72rem',
                borderRadius: '999px',
                backgroundColor: 'rgba(0, 115, 230, 0.08)',
              }}
            />
            <Chip
              label={`${stats.totalReports} ${isEn ? 'Reports' : '篇研报'} · ${stats.tenYearHubs} ${isEn ? '10Y Hubs' : '家十年财报中枢'}`}
              size="small"
              sx={{ fontFamily: FONT_MONO, fontSize: '0.72rem', borderRadius: '999px' }}
            />
          </Stack>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2rem', sm: '2.85rem', md: '3.35rem' },
              mb: 2,
            }}
          >
            <Box
              component="span"
              sx={(theme) => ({
                background: 'linear-gradient(90deg, #0059B2 0%, #0073E6 55%, #15803D 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                ...theme.applyStyles('dark', {
                  background: 'linear-gradient(90deg, #3399FF 0%, #66B2FF 55%, #66BB6A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }),
              })}
            >
              {phrase}
            </Box>
            <br />
            {isEn ? 'Aligned Through Long-Term Research' : '终将精准对齐'}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: '0.96rem', md: '1.08rem' }, lineHeight: 1.75, mb: 3.5, maxWidth: 680 }}
          >
            {isEn
              ? 'Deep 10-year 40-quarter SEC financial monographs, business model dissections, executive dossiers, corporate culture DNA, and Warren Buffett’s 24-point investment checklist — open and free.'
              : '深度公司商业拆解、十年四十季 SEC 财报全景专论、高管权力图谱、企业文化基因与巴菲特 24 条核查清单。专注长期基本面，坚守安全边际，全站免费开源。'}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 4 }}>
            <Button
              component="a"
              href="./reports/drv_aapl_08.html"
              variant="contained"
              size="large"
              startIcon={<AssessmentOutlinedIcon />}
              endIcon={<ArrowForwardIcon />}
              sx={{ px: 2.75, py: 1.25 }}
            >
              {isEn ? 'Explore AAPL 10Y Monograph' : '体验新版 AAPL 十年财报专论'}
            </Button>
            <Button
              component="a"
              href="./blocks.html"
              variant="outlined"
              size="large"
              startIcon={<LibraryBooksOutlinedIcon />}
              sx={{ px: 2.5, py: 1.25 }}
            >
              {isEn ? `Browse All ${stats.totalReports} Reports` : `浏览全部 ${stats.totalReports} 篇研报`}
            </Button>
            <Button
              onClick={() => setSearchOpen(true)}
              variant="text"
              size="large"
              startIcon={<SearchIcon />}
              sx={{ px: 2 }}
            >
              {isEn ? 'Quick Search (⌘K)' : '快捷检索 (⌘K)'}
            </Button>
          </Stack>

          {/* Audited KPI Strip */}
          <Grid container spacing={2}>
            {[
              { val: String(stats.totalReports), label: isEn ? 'Interactive Reports' : '交互式深度研报' },
              { val: `${stats.tenYearHubs}+`, label: isEn ? '10-Year Financial Hubs' : '十年财报全景中枢' },
              { val: String(stats.totalEntities), label: isEn ? 'Companies & Masters' : '覆盖公司与大师' },
              { val: '24', label: isEn ? 'Buffett Checklist Items' : '巴菲特核查条款' },
            ].map((item) => (
              <Grid key={item.label} size={{ xs: 6, sm: 3 }}>
                <Paper
                  variant="outlined"
                  sx={(theme) => ({
                    p: 1.75,
                    borderRadius: '10px',
                    backgroundColor: 'rgba(248, 250, 252, 0.85)',
                    ...theme.applyStyles('dark', {
                      backgroundColor: 'rgba(19, 35, 55, 0.55)',
                    }),
                  })}
                >
                  <Typography
                    sx={{
                      fontFamily: FONT_MONO,
                      fontWeight: 800,
                      fontSize: '1.45rem',
                      color: 'primary.main',
                      lineHeight: 1.2,
                    }}
                  >
                    {item.val}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Card>

      {/* 2. Flagship Refactored 10Y Financial Monographs (AAPL + 5 Representative Companies) */}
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
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.75 }}>
              <Chip
                icon={<AutoAwesomeOutlinedIcon sx={{ fontSize: 14 }} />}
                label="MUI MONOGRAPH EDITION"
                size="small"
                color="primary"
                sx={{ fontFamily: FONT_MONO, fontSize: '0.68rem', height: 22, borderRadius: '6px' }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO }}>
                6 FLAGSHIP SAMPLES READY
              </Typography>
            </Stack>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.45rem', md: '1.8rem' } }}>
              {isEn
                ? 'Flagship 10-Year Financial Monographs'
                : '旗舰十年财报全景专论（全新 MUI 期刊双栏排版）'}
            </Typography>
          </Box>
          <Button
            component="a"
            href="./blocks.html?cat=fin"
            endIcon={<ArrowForwardIcon />}
            size="small"
          >
            {isEn ? 'All 70+ Financial Hubs' : '查看全部财报分析'}
          </Button>
        </Box>

        <Grid container spacing={2.5}>
          {FLAGSHIP_FINANCIAL_HUBS.map((hub) => (
            <Grid key={hub.file} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 28px rgba(0, 115, 230, 0.14)',
                  },
                }}
              >
                <CardActionArea
                  component="a"
                  href={`./reports/${hub.file}`}
                  sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', p: 0 }}
                >
                  <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                        <Box
                          sx={{
                            px: 1,
                            py: 0.35,
                            borderRadius: '7px',
                            background: 'linear-gradient(135deg, #0073E6 0%, #0059B2 100%)',
                            color: '#fff',
                            fontFamily: FONT_MONO,
                            fontWeight: 700,
                            fontSize: '0.75rem',
                          }}
                        >
                          {hub.ticker}
                        </Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                          {isEn ? hub.enName : hub.zhName}
                        </Typography>
                      </Stack>
                      <Chip
                        label={`评级 ${hub.grade}`}
                        size="small"
                        color="secondary"
                        sx={{
                          fontFamily: FONT_MONO,
                          fontSize: '0.7rem',
                          height: 22,
                          borderRadius: '6px',
                        }}
                      />
                    </Box>

                    <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO }}>
                      {hub.period} · {hub.quartersLabel}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.62, flex: 1 }}>
                      {isEn ? hub.thesisEn : hub.thesisZh}
                    </Typography>

                    <Divider />

                    <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
                      <Chip
                        label={hub.rev10Y}
                        size="small"
                        variant="outlined"
                        sx={{ fontFamily: FONT_MONO, fontSize: '0.7rem', height: 22, borderRadius: '6px' }}
                      />
                      <Chip
                        label={hub.marginLabel}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ fontFamily: FONT_MONO, fontSize: '0.7rem', height: 22, borderRadius: '6px' }}
                      />
                      <Chip
                        label={hub.fcfLabel}
                        size="small"
                        color="secondary"
                        variant="outlined"
                        sx={{ fontFamily: FONT_MONO, fontSize: '0.7rem', height: 22, borderRadius: '6px' }}
                      />
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 3. Interactive 6-Dimension Research Coverage Tabs */}
      <Card sx={{ mb: 6, overflow: 'hidden' }}>
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            pt: 2.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.35rem', md: '1.6rem' }, mb: 0.5 }}>
              {isEn ? 'Six Research Dimensions' : '六大研究维度精选'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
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
            sx={{ mb: 1.5 }}
          >
            {isEn ? 'View All in Dimension' : '查看该维度全部研报'}
          </Button>
        </Box>

        <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', px: { xs: 1, sm: 2 } }}>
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
                      <Chip
                        label={cnt}
                        size="small"
                        sx={{ height: 18, fontSize: '0.68rem', fontFamily: FONT_MONO }}
                      />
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
              const ent = entityMap.get(rep.entity);
              return (
                <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Paper
                    component="a"
                    href={`./reports/${rep.file}`}
                    variant="outlined"
                    sx={(theme) => ({
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      p: 2,
                      borderRadius: '12px',
                      textDecoration: 'none',
                      color: 'inherit',
                      transition: 'all 160ms ease',
                      '&:hover': {
                        borderColor: 'primary.main',
                        backgroundColor: 'rgba(0, 115, 230, 0.04)',
                        transform: 'translateY(-2px)',
                      },
                      ...theme.applyStyles('dark', {
                        '&:hover': {
                          backgroundColor: 'rgba(51, 153, 255, 0.08)',
                        },
                      }),
                    })}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                      <Chip
                        label={ent?.ticker ?? rep.entity.toUpperCase()}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ fontFamily: FONT_MONO, fontSize: '0.68rem', height: 21, borderRadius: '6px' }}
                      />
                      <Typography variant="caption" color="text.disabled" sx={{ fontFamily: FONT_MONO }}>
                        {isEn ? ent?.en : ent?.zh}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 700,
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
            <Typography variant="h2" sx={{ fontSize: { xs: '1.35rem', md: '1.65rem' }, mb: 0.5 }}>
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
                  sx={{
                    height: '100%',
                    '&:hover': {
                      borderColor: 'primary.main',
                      transform: 'translateY(-2px)',
                    },
                  }}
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
                          color: isMaster ? 'secondary.main' : 'primary.main',
                        }}
                      >
                        {ent.ticker}
                      </Typography>
                      <Chip
                        label={`${ent.count}`}
                        size="small"
                        sx={{ height: 19, fontSize: '0.68rem', fontFamily: FONT_MONO }}
                      />
                    </Stack>
                    <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700, width: '100%' }}>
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

      {/* 5. Four Investment Principles */}
      <Box>
        <Typography variant="h2" sx={{ fontSize: { xs: '1.35rem', md: '1.65rem' }, mb: 2.5 }}>
          {isEn ? 'Value Investing Research Framework' : '价值投资研究原则与核查纪律'}
        </Typography>
        <Grid container spacing={2.5}>
          {PRINCIPLES.map((p) => (
            <Grid key={p.idx} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card sx={{ height: '100%', p: 2.5 }}>
                <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                  {p.icon}
                  <Typography variant="caption" sx={{ fontFamily: FONT_MONO, fontWeight: 700, color: 'text.disabled' }}>
                    PRINCIPLE {p.idx}
                  </Typography>
                </Stack>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                  {isEn ? p.enTitle : p.zhTitle}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.68 }}>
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
