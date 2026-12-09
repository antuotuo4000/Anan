import { createTheme } from '@mui/material/styles';

export const FONT_SANS =
  '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';

export const FONT_MONO =
  '"IBM Plex Mono", "SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const ananTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: '[data-mui-color-scheme="%s"]',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#0073E6',
          dark: '#0059B2',
          light: '#3399FF',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#15803D',
          dark: '#166534',
          light: '#22C55E',
          contrastText: '#FFFFFF',
        },
        error: {
          main: '#C62828',
        },
        warning: {
          main: '#B45309',
        },
        info: {
          main: '#0284C7',
        },
        success: {
          main: '#15803D',
        },
        background: {
          default: '#F8FAFC',
          paper: '#FFFFFF',
        },
        text: {
          primary: '#0F1924',
          secondary: '#334155',
          disabled: '#5B6B7C',
        },
        divider: '#E2E8F0',
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#3399FF',
          dark: '#0073E6',
          light: '#66B2FF',
          contrastText: '#090D16',
        },
        secondary: {
          main: '#66BB6A',
          dark: '#22C55E',
          light: '#81C784',
          contrastText: '#090D16',
        },
        error: {
          main: '#FF6B6B',
        },
        warning: {
          main: '#FFB74D',
        },
        info: {
          main: '#38BDF8',
        },
        success: {
          main: '#66BB6A',
        },
        background: {
          default: '#090D16',
          paper: '#0F1924',
        },
        text: {
          primary: '#F3F6F9',
          secondary: '#B2BAC2',
          disabled: '#7E8C9A',
        },
        divider: 'rgba(51, 153, 255, 0.16)',
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: FONT_SANS,
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.16,
    },
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.022em',
      lineHeight: 1.24,
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.012em',
    },
    subtitle1: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        body: {
          fontVariantNumeric: 'tabular-nums',
          backgroundImage:
            'radial-gradient(ellipse 86% 44% at 50% -8%, rgba(0, 115, 230, 0.10), rgba(248, 250, 252, 0) 70%)',
          backgroundAttachment: 'fixed',
          ...theme.applyStyles('dark', {
            backgroundImage:
              'radial-gradient(ellipse 86% 44% at 50% -8%, rgba(0, 115, 230, 0.24), rgba(9, 13, 22, 0) 70%)',
          }),
        },
      }),
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: 'rgba(255, 255, 255, 0.86)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid #E2E8F0',
          color: '#0F1924',
          ...theme.applyStyles('dark', {
            backgroundColor: 'rgba(9, 13, 22, 0.82)',
            borderBottom: '1px solid rgba(51, 153, 255, 0.16)',
            color: '#F3F6F9',
          }),
        }),
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 14,
          border: '1px solid #E2E8F0',
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          boxShadow: '0 1px 3px rgba(15, 25, 36, 0.04), 0 6px 20px rgba(15, 25, 36, 0.04)',
          transition: 'border-color 180ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1), transform 200ms cubic-bezier(0.4, 0, 0.2, 1)',
          ...theme.applyStyles('dark', {
            border: '1px solid rgba(51, 153, 255, 0.16)',
            backgroundColor: 'rgba(15, 25, 36, 0.86)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 8px 26px rgba(0, 0, 0, 0.32)',
          }),
        }),
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9,
          fontWeight: 600,
          boxShadow: 'none',
        },
        contained: ({ ownerState }) =>
          ownerState.color === 'primary'
            ? {
                boxShadow: '0 4px 12px rgba(0, 115, 230, 0.26)',
                '&:hover': {
                  boxShadow: '0 6px 18px rgba(0, 115, 230, 0.34)',
                },
              }
            : {},
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          minHeight: 44,
        },
      },
    },
  },
});
