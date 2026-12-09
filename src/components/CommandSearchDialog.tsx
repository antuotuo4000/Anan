import React, { useMemo, useState, useEffect, useRef } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { getCatalog } from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { MONOGRAPH_CARDS_BY_FILE } from '../monographCardsData';
import { FONT_MONO } from '../theme';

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

  return (
    <Dialog
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      fullScreen={isMobile}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: isMobile
            ? {
                borderRadius: 0,
                m: 0,
                width: '100%',
                height: ['100vh', '100dvh'],
                maxHeight: '100dvh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                backgroundImage: 'none',
              }
            : {
                borderRadius: '16px',
                overflow: 'hidden',
                mt: 8,
                verticalAlign: 'top',
                backgroundImage: 'none',
              },
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          pt: isMobile ? 'calc(env(safe-area-inset-top, 0px) + 12px)' : 1.5,
          pb: 1.5,
          flexShrink: 0,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <SearchIcon color="primary" />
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
                ? 'Search 614 reports, tickers (AAPL, NVDA, TSMC), or investors...'
                : '搜索 614 篇研报、代码（AAPL / MSFT / NVDA / TSMC）或投资大师…'
          }
          fullWidth
          inputProps={{ type: 'search', autoComplete: 'off' }}
          sx={{
            fontSize: isMobile ? '1rem' : '0.95rem',
            fontWeight: 500,
            '& input::-webkit-search-cancel-button': { display: 'none' },
          }}
        />
        {query && (
          <IconButton
            size="small"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label={isEn ? 'Clear query' : '清空搜索词'}
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
        {isMobile ? (
          <Button
            size="small"
            onClick={() => setSearchOpen(false)}
            aria-label={isEn ? 'Close search' : '关闭搜索'}
            sx={{
              minWidth: 'auto',
              px: 1.25,
              py: 0.75,
              color: 'text.primary',
              fontSize: '0.92rem',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {isEn ? 'Cancel' : '取消'}
          </Button>
        ) : (
          <IconButton
            size="small"
            onClick={() => setSearchOpen(false)}
            aria-label={isEn ? 'Close search' : '关闭搜索'}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <Box sx={{ px: 2, py: 1.2, flexShrink: 0, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip
            label={isEn ? 'All Results' : '综合匹配'}
            size="small"
            color={quickFilter === 'all' ? 'primary' : 'default'}
            variant={quickFilter === 'all' ? 'filled' : 'outlined'}
            onClick={() => setQuickFilter('all')}
          />
          <Chip
            icon={<AssessmentOutlinedIcon />}
            label={isEn ? `10Y Financial Hubs (${tenYearCount})` : `十年财报中枢 (${tenYearCount})`}
            size="small"
            color={quickFilter === '10y' ? 'primary' : 'default'}
            variant={quickFilter === '10y' ? 'filled' : 'outlined'}
            onClick={() => setQuickFilter('10y')}
          />
          <Chip
            icon={<BusinessOutlinedIcon />}
            label={isEn ? 'Companies & Investors' : '公司与人物档案'}
            size="small"
            color={quickFilter === 'entity' ? 'primary' : 'default'}
            variant={quickFilter === 'entity' ? 'filled' : 'outlined'}
            onClick={() => setQuickFilter('entity')}
          />
        </Stack>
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
          <Box sx={{ p: 1.5 }}>
            <Typography
              variant="caption"
              sx={{
                px: 1,
                fontFamily: FONT_MONO,
                fontWeight: 700,
                color: 'text.disabled',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {isEn ? 'Companies & Masters' : '公司与投资人档案'}
            </Typography>
            <Stack direction="row" spacing={0.8} useFlexGap sx={{ mt: 1, px: 0.5, flexWrap: 'wrap' }}>
              {matchedEntities.map((ent) => {
                const has10Y = entitiesWithTenYear.has(ent.id);
                return (
                  <Chip
                    key={ent.id}
                    component="a"
                    clickable
                    href={`./google-executives.html?company=${encodeURIComponent(ent.id)}`}
                    label={
                      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6 }}>
                        <span>{`${ent.ticker} · ${isEn ? ent.en : ent.zh}`}</span>
                        {has10Y && (
                          <Box
                            component="span"
                            sx={{
                              px: 0.55,
                              py: 0.05,
                              borderRadius: '4px',
                              bgcolor: 'rgba(0, 115, 230, 0.12)',
                              color: 'primary.main',
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              lineHeight: 1.35,
                            }}
                          >
                            {isEn ? '10Y' : '十年财报'}
                          </Box>
                        )}
                      </Box>
                    }
                    size="small"
                    color={has10Y ? 'primary' : 'default'}
                    variant="outlined"
                    sx={{ borderRadius: '8px', fontFamily: FONT_MONO, fontSize: '0.75rem' }}
                  />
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
                py: 0.5,
                display: 'block',
                fontFamily: FONT_MONO,
                fontWeight: 700,
                color: 'text.disabled',
                letterSpacing: '0.08em',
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
                  sx={(theme) => ({
                    borderRadius: '10px',
                    mb: 0.5,
                    ...(is10Y
                      ? {
                          bgcolor: 'rgba(0, 115, 230, 0.045)',
                          border: '1px solid rgba(0, 115, 230, 0.16)',
                          ...theme.applyStyles('dark', {
                            bgcolor: 'rgba(51, 153, 255, 0.08)',
                            borderColor: 'rgba(51, 153, 255, 0.24)',
                          }),
                        }
                      : {}),
                  })}
                >
                  <Box sx={{ mr: 1.5, color: is10Y ? 'primary.main' : 'text.secondary', display: 'flex' }}>
                    {is10Y ? <AssessmentOutlinedIcon fontSize="small" /> : <ArticleOutlinedIcon fontSize="small" />}
                  </Box>
                  <ListItemText
                    primary={isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    secondary={`${ent?.ticker ?? rep.entity.toUpperCase()} · ${isEn ? ent?.en ?? '' : ent?.zh ?? ''}${monoHub ? ` · ${monoHub.period}` : ''}`}
                    slotProps={{
                      primary: { sx: { fontSize: '0.86rem', fontWeight: is10Y ? 700 : 600 }, noWrap: true },
                      secondary: { sx: { fontSize: '0.74rem', fontFamily: FONT_MONO }, noWrap: true },
                    }}
                  />
                  {is10Y && (
                    <Chip
                      label={isEn ? '10Y Financials' : '十年财报'}
                      size="small"
                      color="primary"
                      sx={{
                        ml: 1,
                        height: 20,
                        fontSize: '0.67rem',
                        fontWeight: 700,
                        borderRadius: '6px',
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <OpenInNewIcon sx={{ fontSize: 15, color: 'text.disabled', ml: 0.75, flexShrink: 0 }} />
                </ListItemButton>
              );
            })}
          </List>
        )}

        {matchedEntities.length === 0 && matchedReports.length === 0 && (
          <Box sx={{ py: 6, textAlign: 'center', color: 'text.secondary' }}>
            <Typography variant="body2">
              {isEn ? 'No matching reports found.' : '未找到匹配的研报或公司，换个关键词试试。'}
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};
