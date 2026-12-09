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
import Chip from '@mui/material/Chip';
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
import { FONT_MONO } from '../theme';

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
        <Container maxWidth="lg" disableGutters sx={{ px: { xs: 1, sm: 2.5 } }}>
          <Toolbar disableGutters sx={{ minHeight: { xs: 56, sm: 64 }, gap: { xs: 0.75, sm: 1.5 } }}>
            {/* Mobile Menu Button */}
            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              size="small"
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary', p: 0.75 }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>

            {/* Brand Mark */}
            <Box
              component="a"
              href="./index.html"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: { xs: 0.85, sm: 1.25 },
                textDecoration: 'none',
                color: 'text.primary',
                minWidth: 0,
                flexShrink: 1,
              }}
            >
              <Box
                sx={{
                  px: { xs: 0.85, sm: 1.1 },
                  height: { xs: 28, sm: 32 },
                  borderRadius: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #0073E6 0%, #004C99 100%)',
                  color: '#FFFFFF',
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: { xs: '0.68rem', sm: '0.75rem' },
                  letterSpacing: '0.06em',
                  flexShrink: 0,
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 4px 12px rgba(0, 115, 230, 0.30)',
                }}
              >
                ANAN
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, minWidth: 0 }}>
                <Typography
                  variant="subtitle2"
                  noWrap
                  sx={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: { xs: '0.86rem', sm: '0.94rem' } }}
                >
                  {isEn ? 'Anan Research' : '王安安数据中心'}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: FONT_MONO,
                    fontSize: '0.66rem',
                    color: 'text.secondary',
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  MUI · VALUE RESEARCH HUB
                </Typography>
              </Box>
            </Box>

            {/* Desktop Nav Links */}
            <Box
              component="nav"
              aria-label="Primary navigation"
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
                    size="small"
                    sx={(theme) => ({
                      px: 1.4,
                      py: 0.75,
                      borderRadius: '8px',
                      fontSize: '0.84rem',
                      fontWeight: isActive ? 700 : 600,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      backgroundColor: isActive ? 'rgba(0, 115, 230, 0.09)' : 'transparent',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 115, 230, 0.08)',
                        color: 'primary.main',
                      },
                      ...theme.applyStyles('dark', {
                        backgroundColor: isActive ? 'rgba(51, 153, 255, 0.16)' : 'transparent',
                        '&:hover': {
                          backgroundColor: 'rgba(51, 153, 255, 0.14)',
                        },
                      }),
                    })}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Right Controls */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.6, sm: 1 }, ml: 'auto', flexShrink: 0 }}>
              {/* Mobile compact search icon */}
              <IconButton
                onClick={() => setSearchOpen(true)}
                aria-label={isEn ? 'Search reports' : '搜索研报'}
                sx={{
                  display: { xs: 'inline-flex', sm: 'none' },
                  width: 34,
                  height: 34,
                  borderRadius: '9px',
                  border: '1px solid',
                  borderColor: 'divider',
                  color: 'text.primary',
                }}
              >
                <SearchIcon fontSize="small" />
              </IconButton>

              {/* Desktop / Tablet Search Pill */}
              <Button
                onClick={() => setSearchOpen(true)}
                variant="outlined"
                size="small"
                startIcon={<SearchIcon sx={{ fontSize: 17 }} />}
                sx={(theme) => ({
                  display: { xs: 'none', sm: 'inline-flex' },
                  height: 36,
                  px: 1.5,
                  borderRadius: '10px',
                  borderColor: 'divider',
                  color: 'text.secondary',
                  backgroundColor: 'background.paper',
                  justifyContent: 'space-between',
                  minWidth: 190,
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(0, 115, 230, 0.05)',
                  },
                  ...theme.applyStyles('dark', {
                    backgroundColor: 'rgba(15, 25, 36, 0.72)',
                  }),
                })}
              >
                <Box
                  component="span"
                  sx={{
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    mr: 1.5,
                  }}
                >
                  {isEn ? 'Search reports...' : '搜索研报 / 公司…'}
                </Box>
                <Chip
                  label="⌘K"
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: '0.68rem',
                    fontFamily: FONT_MONO,
                    borderRadius: '5px',
                    '& .MuiChip-label': { px: 0.75 },
                  }}
                />
              </Button>

              {/* Language Switch */}
              <Tooltip title={isEn ? '切换中文' : 'Switch to English'}>
                <Button
                  onClick={toggleLang}
                  size="small"
                  variant="outlined"
                  sx={{
                    height: { xs: 34, sm: 36 },
                    minWidth: { xs: 36, sm: 0 },
                    px: { xs: 0.9, sm: 1.2 },
                    borderRadius: { xs: '9px', sm: '10px' },
                    borderColor: 'divider',
                    color: 'text.primary',
                    fontFamily: FONT_MONO,
                    fontSize: '0.74rem',
                    gap: 0.5,
                  }}
                >
                  <TranslateIcon sx={{ fontSize: 15, display: { xs: 'none', sm: 'inline-flex' } }} />
                  {isEn ? '中文' : 'EN'}
                </Button>
              </Tooltip>

              {/* Color Mode Toggle */}
              <Tooltip title={resolvedMode === 'dark' ? '切换浅色模式' : '切换深色模式'}>
                <IconButton
                  onClick={toggleColorMode}
                  aria-label="Toggle light and dark theme"
                  sx={{
                    width: { xs: 34, sm: 36 },
                    height: { xs: 34, sm: 36 },
                    borderRadius: { xs: '9px', sm: '10px' },
                    border: '1px solid',
                    borderColor: 'divider',
                    color: 'text.primary',
                    '&:hover': {
                      borderColor: 'primary.main',
                      color: 'primary.main',
                    },
                  }}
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

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ zIndex: (t) => t.zIndex.modal + 10 }}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              p: 2,
              backgroundImage: 'none',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            {isEn ? 'Anan Research' : '王安安数据中心'}
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 1.5 }} />
        <List disablePadding>
          {navItems.map((item) => (
            <ListItemButton
              key={item.id}
              component="a"
              href={item.href}
              selected={item.id === activePage}
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: '10px', mb: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: item.id === activePage ? 'primary.main' : 'text.secondary' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: { sx: { fontSize: '0.9rem', fontWeight: item.id === activePage ? 700 : 600 } },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
};
