import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { ananTheme } from '../theme';
import { AppStateProvider } from '../context/AppStateContext';
import { SiteAppBar, ActivePage } from './SiteAppBar';
import { CommandSearchDialog } from './CommandSearchDialog';
import { SiteFooter } from './SiteFooter';

interface PageShellProps {
  activePage: ActivePage;
  children: React.ReactNode;
}

export const PageShell: React.FC<PageShellProps> = ({ activePage, children }) => {
  return (
    <ThemeProvider theme={ananTheme} defaultMode="system" noSsr>
      <CssBaseline />
      <AppStateProvider>
        <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
          <SiteAppBar activePage={activePage} />
          <CommandSearchDialog />
          <Box component="main" sx={{ flex: 1 }}>
            {children}
          </Box>
          <SiteFooter />
        </Box>
      </AppStateProvider>
    </ThemeProvider>
  );
};
