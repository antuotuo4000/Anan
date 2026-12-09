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
      <AppBar position="sticky" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Container maxWidth="lg" disableGutters sx={{ px: { xs: 1.5, sm: 2.5 } }}>
          <Toolbar disableGutters sx={{ minHeight: { xs: 58, sm: 64 }, gap: 1.5 }}>
            {/* Mobile Menu Button */}
            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' }}
            >
              <MenuIcon />
            </IconButton>

            {/* Brand Mark */}
            <Box
              component="a"
              href="./index.html"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.25,
                textDecoration: 'none',
                color: 'text.primary',
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  px: 1.1,
                  height: 32,
                  borderRadius: '9px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #0073E6 0%, #004C99 100%)',
                  color: '#FFFFFF',
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 4px 12px rgba(0, 115, 230, 0.30)',
                }}
              >
                ANAN
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: '0.94rem' }}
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
              {/* Search Pill */}
              <Button
                onClick={() => setSearchOpen(true)}
                variant="outlined"
                size="small"
                startIcon={<SearchIcon sx={{ fontSize: 17 }} />}
                sx={(theme) => ({
                  height: 36,
                  px: { xs: 1.2, sm: 1.5 },
                  borderRadius: '10px',
                  borderColor: 'divider',
                  color: 'text.secondary',
                  backgroundColor: 'background.paper',
                  justifyContent: 'space-between',
                  minWidth: { xs: 'auto', sm: 190 },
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
                    display: { xs: 'none', sm: 'inline' },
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
                    display: { xs: 'none', sm: 'inline-flex' },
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
                  startIcon={<TranslateIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    height: 36,
                    minWidth: 0,
                    px: 1.2,
                    borderRadius: '10px',
                    borderColor: 'divider',
                    color: 'text.primary',
                    fontFamily: FONT_MONO,
                    fontSize: '0.75rem',
                  }}
                >
                  {isEn ? '中文' : 'EN'}
                </Button>
              </Tooltip>

              {/* Color Mode Toggle */}
              <Tooltip title={resolvedMode === 'dark' ? '切换浅色模式' : '切换深色模式'}>
                <IconButton
                  onClick={toggleColorMode}
                  aria-label="Toggle light and dark theme"
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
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
