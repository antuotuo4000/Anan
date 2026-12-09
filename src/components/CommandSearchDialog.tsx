import React, { useMemo, useState, useEffect, useRef } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { getCatalog, isTenYearFinancialHub } from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { FONT_MONO } from '../theme';

export const CommandSearchDialog: React.FC = () => {
  const { searchOpen, setSearchOpen, lang } = useAppState();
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

  const { matchedEntities, matchedReports } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ents = catalog.entities
      .filter((e) => {
        if (!q) return true;
        return `${e.id} ${e.ticker} ${e.zh} ${e.en} ${e.sub}`.toLowerCase().includes(q);
      })
      .slice(0, quickFilter === 'entity' ? 24 : 8);

    const reps = catalog.reports
      .filter((r) => {
        if (quickFilter === '10y' && !isTenYearFinancialHub(r)) return false;
        if (quickFilter === 'entity') return false;
        if (!q) return isTenYearFinancialHub(r);
        const ent = entityMap.get(r.entity);
        const hay = `${r.zhTitle} ${r.enTitle} ${r.file} ${ent?.zh ?? ''} ${ent?.en ?? ''} ${ent?.ticker ?? ''}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 24);

    return { matchedEntities: ents, matchedReports: reps };
  }, [catalog, entityMap, query, quickFilter]);

  return (
    <Dialog
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: '16px',
            overflow: 'hidden',
            mt: { xs: 2, sm: 8 },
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
          gap: 1.25,
          px: 2,
          py: 1.5,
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
            isEn
              ? 'Search 614 reports, tickers (AAPL, NVDA, TSMC), or investors...'
              : '搜索 614 篇研报、代码（AAPL / MSFT / NVDA / TSMC）或投资大师…'
          }
          fullWidth
          sx={{ fontSize: '0.95rem', fontWeight: 500 }}
        />
        <IconButton size="small" onClick={() => setSearchOpen(false)} aria-label="Close search">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ px: 2, py: 1.2, borderBottom: '1px solid', borderColor: 'divider' }}>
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
            label={isEn ? '10Y Financial Hubs' : '十年财报中枢'}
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

      <DialogContent sx={{ p: 0, maxHeight: 460 }}>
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
              {matchedEntities.map((ent) => (
                <Chip
                  key={ent.id}
                  component="a"
                  clickable
                  href={`./google-executives.html?company=${encodeURIComponent(ent.id)}`}
                  label={`${ent.ticker} · ${isEn ? ent.en : ent.zh}`}
                  size="small"
                  variant="outlined"
                  sx={{ borderRadius: '8px', fontFamily: FONT_MONO, fontSize: '0.75rem' }}
                />
              ))}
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
              const is10Y = isTenYearFinancialHub(rep);
              return (
                <ListItemButton
                  key={rep.file}
                  component="a"
                  href={`./reports/${rep.file}`}
                  sx={{ borderRadius: '10px', mb: 0.4 }}
                >
                  <Box sx={{ mr: 1.5, color: is10Y ? 'primary.main' : 'text.secondary', display: 'flex' }}>
                    {is10Y ? <AssessmentOutlinedIcon fontSize="small" /> : <ArticleOutlinedIcon fontSize="small" />}
                  </Box>
                  <ListItemText
                    primary={isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    secondary={`${ent?.ticker ?? rep.entity.toUpperCase()} · ${isEn ? ent?.en ?? '' : ent?.zh ?? ''}`}
                    slotProps={{
                      primary: { sx: { fontSize: '0.86rem', fontWeight: 600 }, noWrap: true },
                      secondary: { sx: { fontSize: '0.74rem', fontFamily: FONT_MONO } },
                    }}
                  />
                  <OpenInNewIcon sx={{ fontSize: 15, color: 'text.disabled', ml: 1 }} />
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
