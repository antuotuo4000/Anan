import React, { useMemo, useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { getCatalog, isTenYearFinancialHub, FLAGSHIP_FINANCIAL_HUBS } from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { TenYearFinancialCard } from '../components/TenYearFinancialCard';
import { MONOGRAPH_CARDS_BY_FILE } from '../monographCardsData';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

const FLAGSHIP_ORDER = new Map(FLAGSHIP_FINANCIAL_HUBS.map((h, i) => [h.file, i]));

export const BlocksPage: React.FC = () => {
  const { lang } = useAppState();
  const isEn = lang === 'en';
  const catalog = useMemo(() => getCatalog(), []);

  const initialCat = useMemo(() => {
    const p = new URLSearchParams(window.location.search).get('cat');
    return p || 'all';
  }, []);

  const [selectedCat, setSelectedCat] = useState<string>(initialCat);
  const [onlyTenYear, setOnlyTenYear] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(initialCat === 'fin' ? 72 : 48);

  useEffect(() => {
    setVisibleCount(selectedCat === 'fin' || onlyTenYear ? 72 : 48);
    const url = new URL(window.location.href);
    if (selectedCat === 'all') {
      url.searchParams.delete('cat');
    } else {
      url.searchParams.set('cat', selectedCat);
    }
    window.history.replaceState({}, '', url.toString());
  }, [selectedCat, onlyTenYear]);

  const entityMap = useMemo(() => {
    const m = new Map<string, (typeof catalog.entities)[number]>();
    catalog.entities.forEach((e) => m.set(e.id, e));
    return m;
  }, [catalog.entities]);

  const catMap = useMemo(() => {
    const m = new Map<string, (typeof catalog.cats)[number]>();
    catalog.cats.forEach((c) => m.set(c.id, c));
    return m;
  }, [catalog.cats]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = catalog.reports.filter((r) => {
      const is10Y = Boolean(MONOGRAPH_CARDS_BY_FILE[r.file]);
      if (selectedCat !== 'all' && !r.cats.includes(selectedCat)) return false;
      if (onlyTenYear && !is10Y) return false;
      if (!q) return true;
      const ent = entityMap.get(r.entity);
      const tagKw = is10Y ? ' 十年财报 10年财报 10y financials monograph' : '';
      const hay = `${r.zhTitle} ${r.enTitle} ${r.file} ${ent?.zh ?? ''} ${ent?.en ?? ''} ${ent?.ticker ?? ''}${tagKw}`.toLowerCase();
      return hay.includes(q);
    });
    return list.sort((a, b) => {
      const aF = FLAGSHIP_ORDER.has(a.file) ? FLAGSHIP_ORDER.get(a.file)! : 999;
      const bF = FLAGSHIP_ORDER.has(b.file) ? FLAGSHIP_ORDER.get(b.file)! : 999;
      if (aF !== bF) return aF - bF;
      const aMono = MONOGRAPH_CARDS_BY_FILE[a.file] ? 1 : 0;
      const bMono = MONOGRAPH_CARDS_BY_FILE[b.file] ? 1 : 0;
      if (aMono !== bMono) return bMono - aMono;
      const a10 = isTenYearFinancialHub(a) ? 1 : 0;
      const b10 = isTenYearFinancialHub(b) ? 1 : 0;
      return b10 - a10;
    });
  }, [catalog.reports, selectedCat, onlyTenYear, query, entityMap]);

  const tenYearTotal = useMemo(
    () => catalog.reports.filter((r) => Boolean(MONOGRAPH_CARDS_BY_FILE[r.file])).length,
    [catalog.reports]
  );

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      {/* Editorial Library Masthead */}
      <Card sx={{ mb: 3, p: { xs: 3, sm: 4 }, borderRadius: '22px' }}>
        <Stack spacing={2} sx={{ alignItems: { xs: 'flex-start', md: 'center' }, textAlign: { xs: 'left', md: 'center' } }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontFamily: FONT_MONO, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em' }}
          >
            {`ANAN RESEARCH LIBRARY · ${catalog.reports.length} REPORTS`}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '1.85rem', md: '2.5rem' } }}>
            {isEn ? 'Research Reports & Financial Hubs' : '研报与十年财报模块库'}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 660 }}>
            {isEn
              ? 'Filter across 6 research dimensions, 71 ten-year quarterly SEC financial hubs, and 90+ companies & investors.'
              : '按 6 大研究维度与十年财报全景中枢即时检索全站研报，支持代码、公司与专题关键词筛选。'}
          </Typography>

          <TextField
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search ticker (AAPL, NVDA, TSMC), company, or topic…'
                : '搜索代码（AAPL / NVDA / TSMC）、公司名或关键词…'
            }
            sx={(theme) => ({
              width: '100%',
              maxWidth: 560,
              '& .MuiOutlinedInput-root': {
                minHeight: 46,
                borderRadius: '12px',
                backgroundColor: APPLE_TOKENS.light.fill2,
                '& fieldset': { borderColor: 'transparent' },
                '&:hover fieldset': { borderColor: APPLE_TOKENS.light.separatorSubtle },
                '&.Mui-focused fieldset': { borderColor: APPLE_TOKENS.light.accent, borderWidth: '1.5px' },
                ...theme.applyStyles('dark', {
                  backgroundColor: APPLE_TOKENS.dark.fill2,
                  '&:hover fieldset': { borderColor: APPLE_TOKENS.dark.separatorSubtle },
                  '&.Mui-focused fieldset': { borderColor: APPLE_TOKENS.dark.accent },
                }),
              },
            })}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
                endAdornment: query ? (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setQuery('')}
                      aria-label={isEn ? 'Clear search' : '清空搜索'}
                      sx={{ width: 36, height: 36 }}
                    >
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : (
                  <InputAdornment position="end">
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: FONT_MONO,
                        fontWeight: 600,
                        color: 'text.secondary',
                        px: 1,
                      }}
                    >
                      {filtered.length}
                    </Typography>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Stack>
      </Card>

      {/* Filter Bar — High-contrast Apple HIG filter pills with >= 38px/44px touch targets */}
      <Card sx={{ mb: 3.5, p: 2, borderRadius: '16px' }}>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Box
            component="button"
            type="button"
            aria-pressed={selectedCat === 'all' && !onlyTenYear}
            onClick={() => {
              setSelectedCat('all');
              setOnlyTenYear(false);
            }}
            sx={(theme) => {
              const active = selectedCat === 'all' && !onlyTenYear;
              return {
                minHeight: 38,
                px: 1.75,
                border: 0,
                borderRadius: '10px',
                fontFamily: 'inherit',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: active ? APPLE_TOKENS.light.accentFill : APPLE_TOKENS.light.fill2,
                color: active ? '#FFFFFF' : APPLE_TOKENS.light.label,
                transition: 'background-color 140ms ease',
                ...theme.applyStyles('dark', {
                  backgroundColor: active ? APPLE_TOKENS.dark.accentFill : APPLE_TOKENS.dark.fill2,
                  color: active ? '#FFFFFF' : APPLE_TOKENS.dark.label,
                }),
              };
            }}
          >
            {`${isEn ? 'All' : '全部'} (${catalog.reports.length})`}
          </Box>

          <Box
            component="button"
            type="button"
            aria-pressed={onlyTenYear}
            onClick={() => setOnlyTenYear((prev) => !prev)}
            sx={(theme) => ({
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              minHeight: 38,
              px: 1.75,
              border: 0,
              borderRadius: '10px',
              fontFamily: 'inherit',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: onlyTenYear ? APPLE_TOKENS.light.posText : APPLE_TOKENS.light.posBg,
              color: onlyTenYear ? '#FFFFFF' : APPLE_TOKENS.light.posText,
              transition: 'background-color 140ms ease',
              ...theme.applyStyles('dark', {
                backgroundColor: onlyTenYear ? APPLE_TOKENS.dark.posText : APPLE_TOKENS.dark.posBg,
                color: onlyTenYear ? '#000000' : APPLE_TOKENS.dark.posText,
              }),
            })}
          >
            <AssessmentOutlinedIcon sx={{ fontSize: 16 }} />
            <span>{`${isEn ? '10Y Hubs' : '十年财报中枢'} (${tenYearTotal})`}</span>
          </Box>

          {catalog.cats.map((c) => {
            const cnt = catalog.reports.filter((r) => r.cats.includes(c.id)).length;
            const active = selectedCat === c.id;
            return (
              <Box
                key={c.id}
                component="button"
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCat(active ? 'all' : c.id)}
                sx={(theme) => ({
                  minHeight: 38,
                  px: 1.75,
                  border: 0,
                  borderRadius: '10px',
                  fontFamily: 'inherit',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  backgroundColor: active ? APPLE_TOKENS.light.accentFill : APPLE_TOKENS.light.fill2,
                  color: active ? '#FFFFFF' : APPLE_TOKENS.light.label,
                  transition: 'background-color 140ms ease',
                  ...theme.applyStyles('dark', {
                    backgroundColor: active ? APPLE_TOKENS.dark.accentFill : APPLE_TOKENS.dark.fill2,
                    color: active ? '#FFFFFF' : APPLE_TOKENS.dark.label,
                  }),
                })}
              >
                {`${isEn ? c.en : c.zh} (${cnt})`}
              </Box>
            );
          })}
        </Stack>
      </Card>

      {/* Results Grid */}
      <Grid container spacing={2}>
        {filtered.slice(0, visibleCount).map((rep) => {
          const monoHub = MONOGRAPH_CARDS_BY_FILE[rep.file];
          if (monoHub) {
            return (
              <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
                <TenYearFinancialCard hub={monoHub} isEn={isEn} />
              </Grid>
            );
          }

          const ent = entityMap.get(rep.entity);
          const is10Y = isTenYearFinancialHub(rep);
          return (
            <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={(theme) => ({
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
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
                  href={`./reports/${rep.file}`}
                  sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
                >
                  <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                    <Stack direction="row" spacing={0.85} sx={{ alignItems: 'center' }}>
                      <Box sx={{ color: is10Y ? 'primary.main' : 'text.secondary', display: 'flex' }}>
                        {is10Y ? <AssessmentOutlinedIcon fontSize="small" /> : <ArticleOutlinedIcon fontSize="small" />}
                      </Box>
                      <Typography variant="caption" sx={{ fontFamily: FONT_MONO, fontWeight: 700, color: 'primary.main' }}>
                        {ent?.ticker ?? rep.entity.toUpperCase()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {isEn ? ent?.en : ent?.zh}
                      </Typography>
                    </Stack>

                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        lineHeight: 1.5,
                        flex: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    </Typography>

                    <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
                      {rep.cats.slice(0, 3).map((cid) => {
                        const cObj = catMap.get(cid);
                        return (
                          <Box
                            key={cid}
                            component="span"
                            sx={(theme) => ({
                              px: 0.9,
                              py: 0.2,
                              borderRadius: '6px',
                              fontSize: '0.72rem',
                              fontWeight: 500,
                              color: 'text.secondary',
                              backgroundColor: APPLE_TOKENS.light.fill2,
                              ...theme.applyStyles('dark', {
                                backgroundColor: APPLE_TOKENS.dark.fill2,
                              }),
                            })}
                          >
                            {cObj ? (isEn ? cObj.en : cObj.zh) : cid}
                          </Box>
                        );
                      })}
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {filtered.length === 0 && (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: '22px' }}>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            {isEn ? 'No reports matched your current filter.' : '未找到匹配的研报，可尝试清空关键词或切换分类。'}
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setQuery('');
              setSelectedCat('all');
              setOnlyTenYear(false);
            }}
          >
            {isEn ? 'Reset Filters' : '重置全部筛选条件'}
          </Button>
        </Card>
      )}

      {visibleCount < filtered.length && (
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => setVisibleCount((c) => c + 48)}
            sx={{ px: 4 }}
          >
            {isEn
              ? `Load More (${filtered.length - visibleCount} remaining)`
              : `加载更多（剩余 ${filtered.length - visibleCount} 篇）`}
          </Button>
        </Box>
      )}
    </Container>
  );
};
