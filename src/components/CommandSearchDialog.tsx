import React, { useMemo, useState, useEffect, useRef } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { getCatalog } from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { MONOGRAPH_CARDS_BY_FILE } from '../monographCardsData';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

export const CommandSearchDialog: React.FC = () => {
  const { searchOpen, setSearchOpen, lang } = useAppState();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [query, setQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<'all' | '10y' | 'entity'>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const isEn = lang === 'en';
  const catalog = useMemo(() => getCatalog(), []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
      setQuickFilter('all');
    }
  }, [searchOpen]);

  const entityMap = useMemo(() => {
    const m = new Map<string, (typeof catalog.entities)[number]>();
    catalog.entities.forEach((e) => m.set(e.id, e));
    return m;
  }, [catalog.entities]);

  const entitiesWithTenYear = useMemo(() => {
    const s = new Set<string>();
    catalog.reports.forEach((r) => {
      if (MONOGRAPH_CARDS_BY_FILE[r.file]) s.add(r.entity);
    });
    return s;
  }, [catalog.reports]);

  const tenYearCount = useMemo(
    () => catalog.reports.filter((r) => Boolean(MONOGRAPH_CARDS_BY_FILE[r.file])).length,
    [catalog.reports]
  );

  const { matchedEntities, matchedReports } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ents = catalog.entities
      .filter((e) => {
        if (!q) return true;
        const tagKw = entitiesWithTenYear.has(e.id) ? ' 十年财报 10年财报 10y financials' : '';
        return `${e.id} ${e.ticker} ${e.zh} ${e.en} ${e.sub}${tagKw}`.toLowerCase().includes(q);
      })
      .sort((a, b) => Number(entitiesWithTenYear.has(b.id)) - Number(entitiesWithTenYear.has(a.id)))
      .slice(0, quickFilter === 'entity' ? 24 : 8);

    const reps = catalog.reports
      .filter((r) => {
        const is10Y = Boolean(MONOGRAPH_CARDS_BY_FILE[r.file]);
        if (quickFilter === '10y' && !is10Y) return false;
        if (quickFilter === 'entity') return false;
        if (!q) return is10Y;
        const ent = entityMap.get(r.entity);
        const tagKw = is10Y ? ' 十年财报 10年财报 10y financials monograph' : '';
        const hay = `${r.zhTitle} ${r.enTitle} ${r.file} ${ent?.zh ?? ''} ${ent?.en ?? ''} ${ent?.ticker ?? ''}${tagKw}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => Number(Boolean(MONOGRAPH_CARDS_BY_FILE[b.file])) - Number(Boolean(MONOGRAPH_CARDS_BY_FILE[a.file])))
      .slice(0, 24);

    return { matchedEntities: ents, matchedReports: reps };
  }, [catalog, entityMap, entitiesWithTenYear, query, quickFilter]);

  const filterTabs: Array<{ id: 'all' | '10y' | 'entity'; label: string }> = [
    { id: 'all', label: isEn ? 'All' : '综合匹配' },
    { id: '10y', label: isEn ? `10Y Hubs (${tenYearCount})` : `十年财报 (${tenYearCount})` },
    { id: 'entity', label: isEn ? 'Companies' : '公司与人物' },
  ];

  return (
    <Dialog
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      fullScreen={isMobile}
      maxWidth="sm"
      fullWidth
      aria-label={isEn ? 'Search research library' : '检索全站研报'}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0.38)',
          },
        },
        paper: {
          sx: (t) =>
            isMobile
              ? {
                  borderRadius: 0,
                  m: 0,
                  width: '100%',
                  height: ['100vh', '100dvh'],
                  maxHeight: '100dvh',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  backgroundColor: APPLE_TOKENS.light.bgGrouped,
                  ...t.applyStyles('dark', {
                    backgroundColor: APPLE_TOKENS.dark.bgGrouped,
                  }),
                }
              : {
                  borderRadius: '22px',
                  overflow: 'hidden',
                  mt: 8,
                  verticalAlign: 'top',
                  backgroundColor: 'rgba(255, 255, 255, 0.86)',
                  backdropFilter: 'blur(28px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                  border: `0.5px solid ${APPLE_TOKENS.light.separator}`,
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.16)',
                  ...t.applyStyles('dark', {
                    backgroundColor: 'rgba(28, 28, 30, 0.88)',
                    borderColor: APPLE_TOKENS.dark.separator,
                    boxShadow: '0 28px 68px rgba(0, 0, 0, 0.56)',
                  }),
                },
        },
      }}
    >
      {/* Search Field Header */}
      <Box
        sx={(t) => ({
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          pt: isMobile ? 'calc(env(safe-area-inset-top, 0px) + 12px)' : 1.75,
          pb: 1.5,
          flexShrink: 0,
          borderBottom: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
          ...t.applyStyles('dark', {
            borderBottomColor: APPLE_TOKENS.dark.separatorSubtle,
          }),
        })}
      >
        <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
        <InputBase
          inputRef={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isMobile
              ? isEn
                ? 'Search reports, tickers, masters…'
                : '搜索研报、代码或投资大师…'
              : isEn
                ? 'Search 614 reports, tickers (AAPL, NVDA, TSMC), or masters…'
                : '搜索 614 篇研报、代码（AAPL / MSFT / NVDA / TSMC）或投资大师…'
          }
          fullWidth
          inputProps={{ type: 'search', autoComplete: 'off', 'aria-label': isEn ? 'Search query' : '搜索关键词' }}
          sx={{
            fontSize: '1rem',
            fontWeight: 400,
            '& input::-webkit-search-cancel-button': { display: 'none' },
          }}
        />
        {query && (
          <IconButton
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label={isEn ? 'Clear search' : '清空搜索词'}
            sx={{ width: 36, height: 36, color: 'text.secondary' }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
        {isMobile ? (
          <Button
            onClick={() => setSearchOpen(false)}
            aria-label={isEn ? 'Close search' : '关闭搜索'}
            sx={{
              minHeight: 44,
              minWidth: 44,
              px: 1.25,
              color: 'primary.main',
              fontSize: '1rem',
              fontWeight: 500,
              flexShrink: 0,
            }}
          >
            {isEn ? 'Cancel' : '取消'}
          </Button>
        ) : (
          <IconButton
            onClick={() => setSearchOpen(false)}
            aria-label={isEn ? 'Close search' : '关闭搜索'}
            sx={{ width: 36, height: 36, color: 'text.secondary' }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      {/* Segmented Control Filter Bar (segmented-controls.md) */}
      <Box
        sx={(t) => ({
          px: 2,
          py: 1.25,
          flexShrink: 0,
          borderBottom: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
          ...t.applyStyles('dark', {
            borderBottomColor: APPLE_TOKENS.dark.separatorSubtle,
          }),
        })}
      >
        <Box
          role="group"
          aria-label={isEn ? 'Filter search results' : '筛选搜索范围'}
          sx={(t) => ({
            display: 'inline-flex',
            width: { xs: '100%', sm: 'auto' },
            p: '2px',
            borderRadius: '10px',
            backgroundColor: APPLE_TOKENS.light.fill2,
            gap: '2px',
            ...t.applyStyles('dark', {
              backgroundColor: APPLE_TOKENS.dark.fill2,
            }),
          })}
        >
          {filterTabs.map((tab) => {
            const active = quickFilter === tab.id;
            return (
              <Box
                key={tab.id}
                component="button"
                type="button"
                aria-pressed={active}
                onClick={() => setQuickFilter(tab.id)}
                sx={(t) => ({
                  flex: { xs: 1, sm: 'none' },
                  minHeight: 34,
                  px: 1.75,
                  border: 0,
                  borderRadius: '8px',
                  fontFamily: 'inherit',
                  fontSize: '0.84rem',
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  backgroundColor: active ? '#FFFFFF' : 'transparent',
                  color: 'text.primary',
                  boxShadow: active ? '0 1px 3px rgba(0, 0, 0, 0.12)' : 'none',
                  transition: 'background-color 150ms ease, box-shadow 150ms ease',
                  ...t.applyStyles('dark', {
                    backgroundColor: active ? '#636366' : 'transparent',
                  }),
                })}
              >
                {tab.label}
              </Box>
            );
          })}
        </Box>
      </Box>

      <DialogContent
        sx={{
          p: 0,
          pb: isMobile ? 'calc(env(safe-area-inset-bottom, 0px) + 20px)' : 0,
          maxHeight: isMobile ? 'none' : 460,
          flex: isMobile ? 1 : undefined,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {matchedEntities.length > 0 && quickFilter !== '10y' && (
          <Box sx={{ p: 1.75 }}>
            <Typography
              variant="caption"
              sx={{
                px: 0.75,
                fontFamily: FONT_MONO,
                fontWeight: 600,
                color: 'text.secondary',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {isEn ? 'Companies & Masters' : '公司与投资人档案'}
            </Typography>
            <Stack direction="row" spacing={0.85} useFlexGap sx={{ mt: 1.25, px: 0.5, flexWrap: 'wrap' }}>
              {matchedEntities.map((ent) => {
                const has10Y = entitiesWithTenYear.has(ent.id);
                return (
                  <Box
                    key={ent.id}
                    component="a"
                    href={`./google-executives.html?company=${encodeURIComponent(ent.id)}`}
                    sx={(t) => ({
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      minHeight: 36,
                      px: 1.25,
                      borderRadius: '10px',
                      textDecoration: 'none',
                      fontFamily: FONT_MONO,
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'text.primary',
                      backgroundColor: APPLE_TOKENS.light.fill2,
                      transition: 'background-color 140ms ease',
                      '&:hover': {
                        backgroundColor: APPLE_TOKENS.light.fill,
                      },
                      ...t.applyStyles('dark', {
                        backgroundColor: APPLE_TOKENS.dark.fill2,
                        '&:hover': {
                          backgroundColor: APPLE_TOKENS.dark.fill,
                        },
                      }),
                    })}
                  >
                    <span>{`${ent.ticker} · ${isEn ? ent.en : ent.zh}`}</span>
                    {has10Y && (
                      <Box
                        component="span"
                        sx={{
                          color: 'primary.main',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                        }}
                      >
                        {isEn ? '10Y' : '10年'}
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Stack>
          </Box>
        )}

        {matchedEntities.length > 0 && matchedReports.length > 0 && quickFilter !== '10y' && <Divider />}

        {matchedReports.length > 0 && (
          <List dense sx={{ p: 1 }}>
            <Typography
              variant="caption"
              sx={{
                px: 1.5,
                py: 0.75,
                display: 'block',
                fontFamily: FONT_MONO,
                fontWeight: 600,
                color: 'text.secondary',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {query.trim()
                ? isEn
                  ? `Matching Reports (${matchedReports.length})`
                  : `匹配研报（${matchedReports.length}）`
                : isEn
                  ? 'Featured 10-Year Financial Monographs'
                  : '精选十年财报全景中枢'}
            </Typography>
            {matchedReports.map((rep) => {
              const ent = entityMap.get(rep.entity);
              const monoHub = MONOGRAPH_CARDS_BY_FILE[rep.file];
              const is10Y = Boolean(monoHub);
              return (
                <ListItemButton
                  key={rep.file}
                  component="a"
                  href={`./reports/${rep.file}`}
                  sx={{
                    minHeight: 48,
                    borderRadius: '12px',
                    mb: 0.5,
                    px: 1.5,
                  }}
                >
                  <Box sx={{ mr: 1.5, color: is10Y ? 'primary.main' : 'text.secondary', display: 'flex' }}>
                    {is10Y ? <AssessmentOutlinedIcon fontSize="small" /> : <ArticleOutlinedIcon fontSize="small" />}
                  </Box>
                  <ListItemText
                    primary={isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    secondary={`${ent?.ticker ?? rep.entity.toUpperCase()} · ${isEn ? ent?.en ?? '' : ent?.zh ?? ''}${monoHub ? ` · ${monoHub.period}` : ''}`}
                    slotProps={{
                      primary: { sx: { fontSize: '0.9rem', fontWeight: is10Y ? 600 : 500 }, noWrap: true },
                      secondary: { sx: { fontSize: '0.76rem', fontFamily: FONT_MONO, color: 'text.secondary' }, noWrap: true },
                    }}
                  />
                  {is10Y && (
                    <Box
                      component="span"
                      sx={(t) => ({
                        ml: 1,
                        px: 0.9,
                        py: 0.2,
                        borderRadius: '6px',
                        backgroundColor: APPLE_TOKENS.light.fill2,
                        color: 'primary.main',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        flexShrink: 0,
                        ...t.applyStyles('dark', {
                          backgroundColor: APPLE_TOKENS.dark.fill2,
                        }),
                      })}
                    >
                      {isEn ? '10Y Fin' : '十年财报'}
                    </Box>
                  )}
                  <ChevronRightIcon sx={{ fontSize: 18, color: 'text.secondary', ml: 0.5, flexShrink: 0 }} />
                </ListItemButton>
              );
            })}
          </List>
        )}

        {matchedEntities.length === 0 && matchedReports.length === 0 && (
          <Box sx={{ py: 6, px: 3, textAlign: 'center', color: 'text.secondary' }}>
            <Typography variant="body2">
              {isEn
                ? 'No matching reports found. Try searching a ticker such as AAPL, NVDA, or TSMC.'
                : '未找到匹配的研报或公司，可尝试搜索 AAPL、NVDA、TSMC 或巴菲特。'}
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};
