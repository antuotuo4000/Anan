import React, { useMemo, useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { getCatalog, isTenYearFinancialHub, FLAGSHIP_FINANCIAL_HUBS } from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { FONT_MONO } from '../theme';

const REFACTORED_FILES = new Set(FLAGSHIP_FINANCIAL_HUBS.map((h) => h.file));

export const CompanyArchivePage: React.FC = () => {
  const { lang } = useAppState();
  const isEn = lang === 'en';
  const catalog = useMemo(() => getCatalog(), []);

  const initialCompany = useMemo(() => {
    const p = new URLSearchParams(window.location.search).get('company');
    return p || 'apple';
  }, []);

  const [companyId, setCompanyId] = useState<string>(initialCompany);
  const [entityQuery, setEntityQuery] = useState<string>('');
  const [catFilter, setCatFilter] = useState<string>('all');

  useEffect(() => {
    setCatFilter('all');
    const url = new URL(window.location.href);
    url.searchParams.set('company', companyId);
    window.history.replaceState({}, '', url.toString());
  }, [companyId]);

  const entityCounts = useMemo(() => {
    const m = new Map<string, number>();
    catalog.reports.forEach((r) => m.set(r.entity, (m.get(r.entity) ?? 0) + 1));
    return m;
  }, [catalog.reports]);

  const visibleEntities = useMemo(() => {
    const q = entityQuery.trim().toLowerCase();
    return catalog.entities
      .filter((e) => (entityCounts.get(e.id) ?? 0) > 0)
      .filter((e) => {
        if (!q) return true;
        return `${e.id} ${e.ticker} ${e.zh} ${e.en} ${e.sub}`.toLowerCase().includes(q);
      });
  }, [catalog.entities, entityCounts, entityQuery]);

  const currentEntity = useMemo(
    () => catalog.entities.find((e) => e.id === companyId) ?? catalog.entities[0],
    [catalog.entities, companyId]
  );

  const entityReports = useMemo(() => {
    if (!currentEntity) return [];
    return catalog.reports.filter((r) => r.entity === currentEntity.id);
  }, [catalog.reports, currentEntity]);

  const tenYearHub = useMemo(
    () => entityReports.find(isTenYearFinancialHub),
    [entityReports]
  );

  const filteredReports = useMemo(() => {
    if (catFilter === 'all') return entityReports;
    return entityReports.filter((r) => r.cats.includes(catFilter));
  }, [entityReports, catFilter]);

  const catMap = useMemo(() => {
    const m = new Map<string, (typeof catalog.cats)[number]>();
    catalog.cats.forEach((c) => m.set(c.id, c));
    return m;
  }, [catalog.cats]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      {/* Company Masthead */}
      <Card
        sx={(theme) => ({
          mb: 3.5,
          p: { xs: 3, sm: 4 },
          backgroundImage:
            'linear-gradient(rgba(0, 115, 230, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 115, 230, 0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          ...theme.applyStyles('dark', {
            backgroundImage:
              'linear-gradient(rgba(51, 153, 255, 0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(51, 153, 255, 0.065) 1px, transparent 1px)',
          }),
        })}
      >
        <Breadcrumbs sx={{ mb: 1.5, fontSize: '0.8rem', fontFamily: FONT_MONO }}>
          <Link href="./index.html" underline="hover" color="text.secondary">
            {isEn ? 'Home' : '首页'}
          </Link>
          <Link href="./blocks.html" underline="hover" color="text.secondary">
            {isEn ? 'Library' : '研报库'}
          </Link>
          <Typography color="primary.main" sx={{ fontSize: '0.8rem', fontFamily: FONT_MONO, fontWeight: 700 }}>
            {currentEntity?.ticker ?? companyId.toUpperCase()}
          </Typography>
        </Breadcrumbs>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{ alignItems: { xs: 'flex-start', md: 'center' }, justifyContent: 'space-between' }}
        >
          <Box>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1 }}>
              <Box
                sx={{
                  px: 1.25,
                  py: 0.4,
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #0073E6 0%, #0059B2 100%)',
                  color: '#fff',
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: '0.85rem',
                }}
              >
                {currentEntity?.ticker}
              </Box>
              <Typography variant="h1" sx={{ fontSize: { xs: '1.7rem', md: '2.35rem' } }}>
                {isEn ? currentEntity?.en : currentEntity?.zh}
              </Typography>
            </Stack>
            <Typography variant="body1" color="text.secondary">
              {currentEntity?.sub} · {entityReports.length} {isEn ? 'curated reports' : '篇深度研报与档案'}
            </Typography>
          </Box>

          {tenYearHub && (
            <Button
              component="a"
              href={`./reports/${tenYearHub.file}`}
              variant="contained"
              size="large"
              startIcon={<AssessmentOutlinedIcon />}
              endIcon={<ArrowForwardIcon />}
              sx={{ flexShrink: 0 }}
            >
              {isEn ? 'Open 10Y Financial Monograph' : '打开十年财报全景中枢'}
            </Button>
          )}
        </Stack>
      </Card>

      {/* Entity Switcher */}
      <Card sx={{ mb: 3.5, p: 2.25 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ alignItems: { xs: 'stretch', sm: 'center' }, justifyContent: 'space-between', mb: 1.75 }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700, fontFamily: FONT_MONO, color: 'text.secondary' }}>
            {isEn
              ? `ALL COMPANIES & INVESTORS (${visibleEntities.length})`
              : `切换公司与投资大师档案（${visibleEntities.length}）`}
          </Typography>
          <TextField
            size="small"
            value={entityQuery}
            onChange={(e) => setEntityQuery(e.target.value)}
            placeholder={isEn ? 'Filter company...' : '快速筛选公司或大师…'}
            sx={{ minWidth: { sm: 240 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
                sx: { borderRadius: '9px' },
              },
            }}
          />
        </Stack>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.85,
            maxHeight: 168,
            overflowY: 'auto',
            pr: 0.5,
          }}
        >
          {visibleEntities.map((ent) => {
            const active = ent.id === currentEntity?.id;
            return (
              <Chip
                key={ent.id}
                label={`${ent.ticker} · ${isEn ? ent.en : ent.zh} (${entityCounts.get(ent.id) ?? 0})`}
                size="small"
                color={active ? 'primary' : 'default'}
                variant={active ? 'filled' : 'outlined'}
                onClick={() => setCompanyId(ent.id)}
                sx={{ borderRadius: '8px', fontSize: '0.76rem' }}
              />
            );
          })}
        </Box>
      </Card>

      {/* Dimension Filter for Current Entity */}
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2.5 }}>
        <Chip
          label={`${isEn ? 'All Reports' : '全部研报'} (${entityReports.length})`}
          size="small"
          color={catFilter === 'all' ? 'primary' : 'default'}
          variant={catFilter === 'all' ? 'filled' : 'outlined'}
          onClick={() => setCatFilter('all')}
        />
        {catalog.cats.map((c) => {
          const cnt = entityReports.filter((r) => r.cats.includes(c.id)).length;
          if (cnt === 0) return null;
          return (
            <Chip
              key={c.id}
              label={`${isEn ? c.en : c.zh} (${cnt})`}
              size="small"
              color={catFilter === c.id ? 'primary' : 'default'}
              variant={catFilter === c.id ? 'filled' : 'outlined'}
              onClick={() => setCatFilter(c.id)}
            />
          );
        })}
      </Stack>

      {/* Reports Grid */}
      <Grid container spacing={2.25}>
        {filteredReports.map((rep, idx) => {
          const is10Y = isTenYearFinancialHub(rep);
          const isRefactored = REFACTORED_FILES.has(rep.file);
          return (
            <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: isRefactored ? 'primary.main' : undefined,
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 24px rgba(0, 115, 230, 0.12)',
                  },
                }}
              >
                <CardActionArea
                  component="a"
                  href={`./reports/${rep.file}`}
                  sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
                >
                  <CardContent sx={{ p: 2.25, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ fontFamily: FONT_MONO, fontWeight: 700, color: 'text.disabled' }}>
                        #{String(idx + 1).padStart(2, '0')}
                      </Typography>
                      <Stack direction="row" spacing={0.5}>
                        {isRefactored && (
                          <Chip
                            icon={<AutoAwesomeOutlinedIcon sx={{ fontSize: 13 }} />}
                            label="MUI 新版"
                            size="small"
                            color="primary"
                            sx={{ height: 20, fontSize: '0.66rem', fontFamily: FONT_MONO }}
                          />
                        )}
                        {is10Y && !isRefactored && (
                          <Chip
                            label="10Y 财报"
                            size="small"
                            color="secondary"
                            variant="outlined"
                            sx={{ height: 20, fontSize: '0.66rem', fontFamily: FONT_MONO }}
                          />
                        )}
                      </Stack>
                    </Stack>

                    <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.5, flex: 1 }}>
                      {isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    </Typography>

                    <Stack direction="row" spacing={0.6} useFlexGap sx={{ flexWrap: 'wrap' }}>
                      {rep.cats.map((cid) => {
                        const cObj = catMap.get(cid);
                        return (
                          <Chip
                            key={cid}
                            label={cObj ? (isEn ? cObj.en : cObj.zh) : cid}
                            size="small"
                            variant="outlined"
                            sx={{ height: 20, fontSize: '0.67rem', borderRadius: '6px' }}
                          />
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
    </Container>
  );
};
