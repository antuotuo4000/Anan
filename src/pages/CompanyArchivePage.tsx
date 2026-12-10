import React, { useMemo, useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { getCatalog, isTenYearFinancialHub, type CatalogEntity } from '../catalog';
import { useAppState } from '../context/AppStateContext';
import { TenYearFinancialCard } from '../components/TenYearFinancialCard';
import { MONOGRAPH_CARDS_BY_FILE } from '../monographCardsData';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

interface EntityOption extends CatalogEntity {
  reportCount: number;
  hasTenYear: boolean;
}

function readCompanyFromUrl(): string {
  return new URLSearchParams(window.location.search).get('company') || 'apple';
}

export const CompanyArchivePage: React.FC = () => {
  const { lang } = useAppState();
  const isEn = lang === 'en';
  const catalog = useMemo(() => getCatalog(), []);

  const [companyId, setCompanyId] = useState<string>(readCompanyFromUrl);
  const [searchInput, setSearchInput] = useState<string>('');

  useEffect(() => {
    const onPop = () => setCompanyId(readCompanyFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const entityOptions = useMemo<EntityOption[]>(() => {
    const counts = new Map<string, number>();
    const has10Y = new Set<string>();
    catalog.reports.forEach((r) => {
      counts.set(r.entity, (counts.get(r.entity) ?? 0) + 1);
      if (MONOGRAPH_CARDS_BY_FILE[r.file]) has10Y.add(r.entity);
    });
    return catalog.entities
      .map((e) => ({
        ...e,
        reportCount: counts.get(e.id) ?? 0,
        hasTenYear: has10Y.has(e.id),
      }))
      .filter((e) => e.reportCount > 0)
      .sort((a, b) => Number(b.hasTenYear) - Number(a.hasTenYear));
  }, [catalog]);

  const currentEntity = useMemo(
    () => entityOptions.find((e) => e.id === companyId) ?? entityOptions[0] ?? catalog.entities[0],
    [entityOptions, catalog.entities, companyId]
  );

  useEffect(() => {
    if (!currentEntity) return;
    document.title = isEn
      ? `${currentEntity.en} (${currentEntity.ticker}) Archive · Anan Research`
      : `${currentEntity.zh} (${currentEntity.ticker}) 公司档案 · 王安安数据中心`;
  }, [currentEntity, isEn]);

  const handleSelectCompany = (entity: EntityOption | null) => {
    if (!entity) return;
    setCompanyId(entity.id);
    setSearchInput('');
    const url = new URL(window.location.href);
    url.searchParams.set('company', entity.id);
    window.history.pushState(null, '', `${url.pathname}?${url.searchParams.toString()}`);
  };

  const entityReports = useMemo(() => {
    if (!currentEntity) return [];
    return catalog.reports.filter((r) => r.entity === currentEntity.id);
  }, [catalog.reports, currentEntity]);

  const tenYearHub = useMemo(
    () => entityReports.find((r) => Boolean(MONOGRAPH_CARDS_BY_FILE[r.file]) || isTenYearFinancialHub(r)),
    [entityReports]
  );

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      {/* Company Dossier Masthead (Opaque Content Card, Zero Blueprint Grid) */}
      <Card sx={{ mb: 3.5, p: { xs: 2.5, sm: 4 }, borderRadius: '22px' }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            mb: 2.5,
          }}
        >
          <Breadcrumbs sx={{ fontSize: '0.82rem', fontFamily: FONT_MONO }}>
            <Link href="./index.html" underline="hover" color="text.secondary">
              {isEn ? 'Home' : '首页'}
            </Link>
            <Link href="./blocks.html" underline="hover" color="text.secondary">
              {isEn ? 'Library' : '研报库'}
            </Link>
            <Typography color="primary.main" sx={{ fontSize: '0.82rem', fontFamily: FONT_MONO, fontWeight: 700 }}>
              {currentEntity?.ticker ?? companyId.toUpperCase()}
            </Typography>
          </Breadcrumbs>

          <Autocomplete<EntityOption>
            id="company-archive-search"
            options={entityOptions}
            value={null}
            inputValue={searchInput}
            onInputChange={(_, newInputValue, reason) => {
              if (reason !== 'reset') setSearchInput(newInputValue);
            }}
            onChange={(_, selected) => handleSelectCompany(selected)}
            blurOnSelect
            clearOnBlur
            openOnFocus
            size="small"
            noOptionsText={isEn ? 'No matching company found' : '未找到匹配的公司或人物'}
            getOptionKey={(opt) => opt.id}
            isOptionEqualToValue={(a, b) => a.id === b.id}
            getOptionLabel={(opt) => `${opt.ticker} ${isEn ? opt.en : opt.zh}`}
            filterOptions={(options, state) => {
              const q = state.inputValue.trim().toLowerCase();
              if (!q) return options;
              return options.filter((o) => {
                const tagKw = o.hasTenYear ? ' 十年财报 10年财报 10y financials' : '';
                return `${o.ticker} ${o.zh} ${o.en} ${o.sub} ${o.id}${tagKw}`.toLowerCase().includes(q);
              });
            }}
            renderOption={(props, option) => {
              const { key, ...rest } = props;
              return (
                <Box
                  component="li"
                  key={key}
                  {...rest}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    minHeight: 44,
                    py: 1,
                  }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', minWidth: 0, flex: 1 }}>
                    <Box
                      component="span"
                      sx={(theme) => ({
                        px: 0.75,
                        py: 0.25,
                        borderRadius: '6px',
                        backgroundColor: APPLE_TOKENS.light.fill2,
                        color: 'primary.main',
                        fontFamily: FONT_MONO,
                        fontWeight: 700,
                        fontSize: '0.72rem',
                        flexShrink: 0,
                        ...theme.applyStyles('dark', {
                          backgroundColor: APPLE_TOKENS.dark.fill2,
                        }),
                      })}
                    >
                      {option.ticker}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" noWrap sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                        {isEn ? option.en : option.zh}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', lineHeight: 1.25 }}>
                        {option.sub}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', flexShrink: 0 }}>
                    {option.hasTenYear && (
                      <Box
                        component="span"
                        sx={(theme) => ({
                          px: 0.75,
                          py: 0.15,
                          borderRadius: '6px',
                          backgroundColor: APPLE_TOKENS.light.posBg,
                          color: APPLE_TOKENS.light.posText,
                          fontFamily: FONT_MONO,
                          fontWeight: 600,
                          fontSize: '0.68rem',
                          ...theme.applyStyles('dark', {
                            backgroundColor: APPLE_TOKENS.dark.posBg,
                            color: APPLE_TOKENS.dark.posText,
                          }),
                        })}
                      >
                        {isEn ? '10Y Fin' : '十年财报'}
                      </Box>
                    )}
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontFamily: FONT_MONO, fontWeight: 600 }}
                    >
                      {option.reportCount} {isEn ? 'docs' : '篇'}
                    </Typography>
                  </Stack>
                </Box>
              );
            }}
            sx={{ width: { xs: '100%', sm: 320, md: 360 }, flexShrink: 0 }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={
                  isEn
                    ? `Switch company (${entityOptions.length} dossiers)…`
                    : `搜索切换公司 / 代码（共 ${entityOptions.length} 家）…`
                }
                slotProps={{
                  ...params.slotProps,
                  input: {
                    ...params.slotProps.input,
                    startAdornment: (
                      <InputAdornment position="start" sx={{ pl: 0.5 }}>
                        <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={(theme) => ({
                  '& .MuiOutlinedInput-root': {
                    minHeight: 42,
                    borderRadius: '10px',
                    backgroundColor: APPLE_TOKENS.light.fill2,
                    fontSize: '0.88rem',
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
              />
            )}
          />
        </Stack>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{ alignItems: { xs: 'flex-start', md: 'center' }, justifyContent: 'space-between' }}
        >
          <Box>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1 }}>
              <Box
                sx={(theme) => ({
                  px: 1.25,
                  py: 0.45,
                  borderRadius: '8px',
                  backgroundColor: APPLE_TOKENS.light.fill2,
                  color: 'text.primary',
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  ...theme.applyStyles('dark', {
                    backgroundColor: APPLE_TOKENS.dark.fill2,
                  }),
                })}
              >
                {currentEntity?.ticker}
              </Box>
              <Typography variant="h1" sx={{ fontSize: { xs: '1.7rem', md: '2.25rem' } }}>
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
              {isEn ? 'Open 10Y Monograph' : '打开十年财报全景中枢'}
            </Button>
          )}
        </Stack>
      </Card>

      {/* Reports Grid */}
      <Grid container spacing={2}>
        {entityReports.map((rep, idx) => {
          const monoHub = MONOGRAPH_CARDS_BY_FILE[rep.file];
          if (monoHub) {
            return (
              <Grid key={rep.file} size={{ xs: 12, sm: 6, md: 4 }}>
                <TenYearFinancialCard hub={monoHub} isEn={isEn} />
              </Grid>
            );
          }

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
                  <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontFamily: FONT_MONO, fontWeight: 600 }}>
                      {`#${String(idx + 1).padStart(2, '0')}`}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        lineHeight: 1.5,
                        flex: 1,
                        overflowWrap: 'anywhere',
                        wordBreak: 'break-word',
                      }}
                    >
                      {isEn && rep.enTitle ? rep.enTitle : rep.zhTitle}
                    </Typography>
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
