import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import SearchIcon from '@mui/icons-material/Search';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import ChecklistOutlinedIcon from '@mui/icons-material/ChecklistOutlined';
import TranslateIcon from '@mui/icons-material/Translate';
import { useAppState } from '../context/AppStateContext';
import { APPLE_TOKENS, FONT_MONO } from '../theme';

export type ActivePage = 'home' | 'blocks' | 'company' | 'fin';

interface SiteAppBarProps {
  activePage: ActivePage;
}

export const SiteAppBar: React.FC<SiteAppBarProps> = ({ activePage }) => {
  const { lang, toggleLang, setSearchOpen, resolvedMode, toggleColorMode } = useAppState();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isEn = lang === 'en';

  const navItems = [
    {
      id: 'home' as const,
      label: isEn ? 'Home' : '首页',
      href: './index.html',
      icon: <HomeOutlinedIcon fontSize="small" />,
    },
    {
      id: 'fin' as const,
      label: isEn ? '10Y Financials' : '十年财报中枢',
      href: './blocks.html?cat=fin',
      icon: <AssessmentOutlinedIcon fontSize="small" />,
    },
    {
      id: 'blocks' as const,
      label: isEn ? 'Library' : '全部研报',
      href: './blocks.html',
      icon: <LibraryBooksOutlinedIcon fontSize="small" />,
    },
    {
      id: 'company' as const,
      label: isEn ? 'Companies' : '公司与人物',
      href: './google-executives.html?company=apple',
      icon: <BusinessOutlinedIcon fontSize="small" />,
    },
    {
      id: 'checklist' as const,
      label: isEn ? 'Buffett 24' : '巴菲特 24 条',
      href: './reports/buffett_checklist.html',
      icon: <ChecklistOutlinedIcon fontSize="small" />,
    },
  ];

  return (
    <>
      <AppBar position="sticky" sx={{ zIndex: (t) => t.zIndex.appBar }}>
        <Container maxWidth="lg" disableGutters sx={{ px: { xs: 1.25, sm: 2.5 } }}>
          <Toolbar disableGutters sx={{ minHeight: { xs: 56, sm: 58 }, gap: { xs: 0.5, sm: 1.5 } }}>
            {/* Mobile Menu Button — 44x44pt hit target per accessibility.md › Mobility */}
            <IconButton
              aria-label={isEn ? 'Open navigation menu' : '打开导航菜单'}
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                width: 44,
                height: 44,
                color: 'text.primary',
                borderRadius: '10px',
              }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>

            {/* Restrained Brand Mark (branding.md › Best practices: branding defers to content) */}
            <Box
              component="a"
              href="./index.html"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: { xs: 1, sm: 1.25 },
                textDecoration: 'none',
                color: 'text.primary',
                minWidth: 0,
                flexShrink: 1,
                borderRadius: '10px',
                py: 0.5,
              }}
            >
              <Box
                sx={(theme) => ({
                  px: { xs: 0.9, sm: 1.05 },
                  height: { xs: 28, sm: 30 },
                  borderRadius: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: APPLE_TOKENS.light.label,
                  color: '#FFFFFF',
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: { xs: '0.68rem', sm: '0.72rem' },
                  letterSpacing: '0.06em',
                  flexShrink: 0,
                  ...theme.applyStyles('dark', {
                    backgroundColor: '#FFFFFF',
                    color: '#000000',
                  }),
                })}
              >
                ANAN
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.18, minWidth: 0 }}>
                <Typography
                  variant="subtitle2"
                  noWrap
                  sx={{ fontWeight: 700, letterSpacing: '-0.02em', fontSize: { xs: '0.9rem', sm: '0.95rem' } }}
                >
                  {isEn ? 'Anan Research' : '王安安数据中心'}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: FONT_MONO,
                    fontSize: '0.66rem',
                    letterSpacing: '0.04em',
                    color: 'text.secondary',
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  INDEPENDENT VALUE RESEARCH
                </Typography>
              </Box>
            </Box>

            {/* Desktop Nav Links — monochrome on Liquid Glass, accent reserved for active location */}
            <Box
              component="nav"
              aria-label={isEn ? 'Primary navigation' : '主导航'}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 0.5,
                ml: 2,
                flex: 1,
              }}
            >
              {navItems.map((item) => {
                const isActive = item.id === activePage;
                return (
                  <Button
                    key={item.id}
                    component="a"
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    size="small"
                    sx={(theme) => ({
                      minHeight: 36,
                      px: 1.5,
                      py: 0.6,
                      borderRadius: '10px',
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? APPLE_TOKENS.light.accentText : 'text.primary',
                      backgroundColor: isActive ? APPLE_TOKENS.light.fill2 : 'transparent',
                      '&:hover': {
                        backgroundColor: APPLE_TOKENS.light.fill2,
                        color: 'text.primary',
                      },
                      ...theme.applyStyles('dark', {
                        color: isActive ? APPLE_TOKENS.dark.accentText : 'text.primary',
                        backgroundColor: isActive ? APPLE_TOKENS.dark.fill2 : 'transparent',
                        '&:hover': {
                          backgroundColor: APPLE_TOKENS.dark.fill2,
                        },
                      }),
                    })}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Right Controls — Monochrome on Liquid Glass, 44x44 mobile targets */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.25, sm: 0.75 }, ml: 'auto', flexShrink: 0 }}>
              {/* Mobile Search Icon Button (44x44pt) */}
              <IconButton
                onClick={() => setSearchOpen(true)}
                aria-label={isEn ? 'Search reports' : '搜索研报'}
                sx={{
                  display: { xs: 'inline-flex', sm: 'none' },
                  width: 44,
                  height: 44,
                  borderRadius: '10px',
                  color: 'text.primary',
                }}
              >
                <SearchIcon fontSize="small" />
              </IconButton>

              {/* Desktop / Tablet Search Field Pill */}
              <Button
                onClick={() => setSearchOpen(true)}
                variant="text"
                size="small"
                startIcon={<SearchIcon sx={{ fontSize: 17 }} />}
                sx={(theme) => ({
                  display: { xs: 'none', sm: 'inline-flex' },
                  minHeight: 36,
                  height: 36,
                  px: 1.5,
                  borderRadius: '10px',
                  color: 'text.secondary',
                  backgroundColor: APPLE_TOKENS.light.fill2,
                  justifyContent: 'space-between',
                  minWidth: 204,
                  fontWeight: 500,
                  '&:hover': {
                    backgroundColor: APPLE_TOKENS.light.fill,
                    color: 'text.primary',
                  },
                  ...theme.applyStyles('dark', {
                    backgroundColor: APPLE_TOKENS.dark.fill2,
                    '&:hover': {
                      backgroundColor: APPLE_TOKENS.dark.fill,
                      color: 'text.primary',
                    },
                  }),
                })}
              >
                <Box
                  component="span"
                  sx={{
                    fontSize: '0.84rem',
                    fontWeight: 400,
                    mr: 1.5,
                  }}
                >
                  {isEn ? 'Search reports…' : '搜索研报 / 公司…'}
                </Box>
                <Box
                  component="kbd"
                  sx={(theme) => ({
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 20,
                    px: 0.75,
                    borderRadius: '6px',
                    fontSize: '0.7rem',
                    fontFamily: FONT_MONO,
                    fontWeight: 600,
                    color: 'text.secondary',
                    backgroundColor: APPLE_TOKENS.light.bgCell,
                    border: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
                    ...theme.applyStyles('dark', {
                      backgroundColor: APPLE_TOKENS.dark.bgCell,
                      borderColor: APPLE_TOKENS.dark.separatorSubtle,
                    }),
                  })}
                >
                  ⌘K
                </Box>
              </Button>

              {/* Language Switch — 44x44 mobile / 36x36 desktop */}
              <Tooltip title={isEn ? '切换中文' : 'Switch to English'}>
                <IconButton
                  onClick={toggleLang}
                  aria-label={isEn ? '切换中文' : 'Switch to English'}
                  sx={(theme) => ({
                    width: { xs: 44, sm: 36 },
                    height: { xs: 44, sm: 36 },
                    borderRadius: '10px',
                    color: 'text.primary',
                    '&:hover': {
                      backgroundColor: APPLE_TOKENS.light.fill2,
                    },
                    ...theme.applyStyles('dark', {
                      '&:hover': {
                        backgroundColor: APPLE_TOKENS.dark.fill2,
                      },
                    }),
                  })}
                >
                  <TranslateIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              {/* Appearance Sync Toggle — follows system by default, allows quick cross-page preview */}
              <Tooltip
                title={
                  resolvedMode === 'dark'
                    ? isEn
                      ? 'Switch to Light Appearance'
                      : '切换浅色外观'
                    : isEn
                      ? 'Switch to Dark Appearance'
                      : '切换深色外观'
                }
              >
                <IconButton
                  onClick={toggleColorMode}
                  aria-label={isEn ? 'Toggle light and dark appearance' : '切换浅色与深色外观'}
                  sx={(theme) => ({
                    width: { xs: 44, sm: 36 },
                    height: { xs: 44, sm: 36 },
                    borderRadius: '10px',
                    color: 'text.primary',
                    '&:hover': {
                      backgroundColor: APPLE_TOKENS.light.fill2,
                    },
                    ...theme.applyStyles('dark', {
                      '&:hover': {
                        backgroundColor: APPLE_TOKENS.dark.fill2,
                      },
                    }),
                  })}
                >
                  {resolvedMode === 'dark' ? (
                    <LightModeOutlinedIcon fontSize="small" />
                  ) : (
                    <DarkModeOutlinedIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer — Functional Layer Liquid Glass */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ zIndex: (t) => t.zIndex.modal + 10 }}
        slotProps={{
          paper: {
            sx: (theme) => ({
              width: 288,
              p: 2,
              pt: 'calc(env(safe-area-inset-top, 0px) + 16px)',
              pb: 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
              backgroundColor: 'rgba(255, 255, 255, 0.84)',
              backdropFilter: 'blur(28px) saturate(180%)',
              WebkitBackdropFilter: 'blur(28px) saturate(180%)',
              borderRight: `0.5px solid ${APPLE_TOKENS.light.separator}`,
              ...theme.applyStyles('dark', {
                backgroundColor: 'rgba(28, 28, 30, 0.86)',
                borderRight: `0.5px solid ${APPLE_TOKENS.dark.separator}`,
              }),
            }),
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5, pl: 0.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, letterSpacing: '-0.015em' }}>
            {isEn ? 'Anan Research' : '王安安数据中心'}
          </Typography>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            aria-label={isEn ? 'Close navigation menu' : '关闭导航菜单'}
            sx={{ width: 44, height: 44, borderRadius: '10px' }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 1.5 }} />
        <List disablePadding>
          {navItems.map((item) => {
            const isActive = item.id === activePage;
            return (
              <ListItemButton
                key={item.id}
                component="a"
                href={item.href}
                selected={isActive}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setDrawerOpen(false)}
                sx={(theme) => ({
                  minHeight: 44,
                  borderRadius: '10px',
                  mb: 0.5,
                  '&.Mui-selected': {
                    backgroundColor: APPLE_TOKENS.light.fill2,
                    color: APPLE_TOKENS.light.accentText,
                    '&:hover': { backgroundColor: APPLE_TOKENS.light.fill },
                  },
                  ...theme.applyStyles('dark', {
                    '&.Mui-selected': {
                      backgroundColor: APPLE_TOKENS.dark.fill2,
                      color: APPLE_TOKENS.dark.accentText,
                      '&:hover': { backgroundColor: APPLE_TOKENS.dark.fill },
                    },
                  }),
                })}
              >
                <ListItemIcon sx={{ minWidth: 36, color: isActive ? 'primary.main' : 'text.secondary' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: { sx: { fontSize: '0.95rem', fontWeight: isActive ? 600 : 500 } },
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>
    </>
  );
};
