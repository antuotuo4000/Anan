import { createTheme } from '@mui/material/styles';

/**
 * Apple HIG & Liquid Glass Design System for Anan Research
 * Built with dickwu/apple-design-skill semantic tokens (references/tokens.md):
 * - Native system font stack (zero external web fonts, typography.md › Using system fonts)
 * - WCAG AA >= 4.5:1 computed color pairs in both light and dark appearances
 * - Strict two-layer Liquid Glass discipline (materials.md › Liquid Glass):
 *   Functional layer (AppBar, Drawer, Dialog) = Liquid Glass
 *   Content layer (Grouped canvas + opaque Cards) = Never glass
 * - Respects prefers-reduced-motion, prefers-reduced-transparency, prefers-contrast: more
 */

export const FONT_SANS =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Segoe UI", Roboto, "Helvetica Neue", sans-serif';

export const FONT_MONO =
  'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, Consolas, monospace';

export const APPLE_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';

export const APPLE_TOKENS = {
  light: {
    bgGrouped: '#f2f2f7',
    bgCell: '#ffffff',
    bgElevated: '#ffffff',
    label: '#000000',
    label2: 'rgba(60, 60, 67, 0.73)',
    label3: 'rgba(60, 60, 67, 0.60)',
    separator: 'rgba(60, 60, 67, 0.29)',
    separatorSubtle: 'rgba(60, 60, 67, 0.14)',
    fill: 'rgba(120, 120, 128, 0.20)',
    fill2: 'rgba(120, 120, 128, 0.12)',
    accent: '#007aff',
    accentFill: '#0071ec',
    accentText: '#0062ce',
    posText: '#117033',
    posBg: 'rgba(52, 199, 89, 0.14)',
    negText: '#c4221a',
    negBg: 'rgba(255, 59, 48, 0.12)',
    warnText: '#944d00',
    warnBg: 'rgba(255, 149, 0, 0.15)',
    glassBg: 'rgba(255, 255, 255, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.56)',
    glassHighlight: 'rgba(255, 255, 255, 0.85)',
  },
  dark: {
    bgGrouped: '#000000',
    bgCell: '#1c1c1e',
    bgElevated: '#2c2c2e',
    label: '#ffffff',
    label2: 'rgba(235, 235, 245, 0.60)',
    label3: 'rgba(235, 235, 245, 0.54)',
    separator: 'rgba(84, 84, 88, 0.60)',
    separatorSubtle: 'rgba(84, 84, 88, 0.34)',
    fill: 'rgba(120, 120, 128, 0.36)',
    fill2: 'rgba(120, 120, 128, 0.24)',
    accent: '#0a84ff',
    accentFill: '#0974df',
    accentText: '#3f9eff',
    posText: '#32d74b',
    posBg: 'rgba(48, 209, 88, 0.18)',
    negText: '#ff6961',
    negBg: 'rgba(255, 69, 58, 0.20)',
    warnText: '#ffb340',
    warnBg: 'rgba(255, 159, 10, 0.20)',
    glassBg: 'rgba(30, 30, 32, 0.68)',
    glassBorder: 'rgba(255, 255, 255, 0.14)',
    glassHighlight: 'rgba(255, 255, 255, 0.16)',
  },
} as const;

export const ananTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: '[data-mui-color-scheme="%s"]',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: APPLE_TOKENS.light.accentText,
          dark: '#004ea8',
          light: APPLE_TOKENS.light.accent,
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: APPLE_TOKENS.light.posText,
          dark: '#0c5224',
          light: '#34c759',
          contrastText: '#FFFFFF',
        },
        error: {
          main: APPLE_TOKENS.light.negText,
        },
        warning: {
          main: APPLE_TOKENS.light.warnText,
        },
        info: {
          main: APPLE_TOKENS.light.accentText,
        },
        success: {
          main: APPLE_TOKENS.light.posText,
        },
        background: {
          default: APPLE_TOKENS.light.bgGrouped,
          paper: APPLE_TOKENS.light.bgCell,
        },
        text: {
          primary: APPLE_TOKENS.light.label,
          secondary: APPLE_TOKENS.light.label2,
          disabled: APPLE_TOKENS.light.label2,
        },
        divider: APPLE_TOKENS.light.separatorSubtle,
      },
    },
    dark: {
      palette: {
        primary: {
          main: APPLE_TOKENS.dark.accentText,
          dark: APPLE_TOKENS.dark.accentFill,
          light: '#70b7ff',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: APPLE_TOKENS.dark.posText,
          dark: '#24a83b',
          light: '#5ee372',
          contrastText: '#000000',
        },
        error: {
          main: APPLE_TOKENS.dark.negText,
        },
        warning: {
          main: APPLE_TOKENS.dark.warnText,
        },
        info: {
          main: APPLE_TOKENS.dark.accentText,
        },
        success: {
          main: APPLE_TOKENS.dark.posText,
        },
        background: {
          default: APPLE_TOKENS.dark.bgGrouped,
          paper: APPLE_TOKENS.dark.bgCell,
        },
        text: {
          primary: APPLE_TOKENS.dark.label,
          secondary: APPLE_TOKENS.dark.label2,
          disabled: APPLE_TOKENS.dark.label2,
        },
        divider: APPLE_TOKENS.dark.separatorSubtle,
      },
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: FONT_SANS,
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.15,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.24,
    },
    h3: {
      fontWeight: 600,
      letterSpacing: '-0.015em',
      lineHeight: 1.28,
    },
    h4: {
      fontWeight: 600,
      letterSpacing: '-0.012em',
    },
    subtitle1: {
      fontWeight: 600,
      lineHeight: 1.35,
    },
    subtitle2: {
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1.0625rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.9375rem',
      lineHeight: 1.48,
    },
    caption: {
      fontSize: '0.8125rem',
      lineHeight: 1.4,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        ':root': {
          colorScheme: 'light dark',
          '--apple-accent': APPLE_TOKENS.light.accent,
          '--apple-accent-fill': APPLE_TOKENS.light.accentFill,
          '--apple-accent-text': APPLE_TOKENS.light.accentText,
          '--apple-bg-grouped': APPLE_TOKENS.light.bgGrouped,
          '--apple-bg-cell': APPLE_TOKENS.light.bgCell,
          '--apple-fill-2': APPLE_TOKENS.light.fill2,
          '--apple-separator': APPLE_TOKENS.light.separator,
          '--apple-separator-subtle': APPLE_TOKENS.light.separatorSubtle,
          '--apple-glass-bg': APPLE_TOKENS.light.glassBg,
          '--apple-glass-border': APPLE_TOKENS.light.glassBorder,
          '--apple-glass-highlight': APPLE_TOKENS.light.glassHighlight,
        },
        '[data-mui-color-scheme="dark"]': {
          '--apple-accent': APPLE_TOKENS.dark.accent,
          '--apple-accent-fill': APPLE_TOKENS.dark.accentFill,
          '--apple-accent-text': APPLE_TOKENS.dark.accentText,
          '--apple-bg-grouped': APPLE_TOKENS.dark.bgGrouped,
          '--apple-bg-cell': APPLE_TOKENS.dark.bgCell,
          '--apple-fill-2': APPLE_TOKENS.dark.fill2,
          '--apple-separator': APPLE_TOKENS.dark.separator,
          '--apple-separator-subtle': APPLE_TOKENS.dark.separatorSubtle,
          '--apple-glass-bg': APPLE_TOKENS.dark.glassBg,
          '--apple-glass-border': APPLE_TOKENS.dark.glassBorder,
          '--apple-glass-highlight': APPLE_TOKENS.dark.glassHighlight,
        },
        html: {
          fontSize: '100%',
          WebkitTextSizeAdjust: '100%',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textRendering: 'optimizeLegibility',
        },
        body: {
          fontVariantNumeric: 'tabular-nums',
          backgroundColor: APPLE_TOKENS.light.bgGrouped,
          backgroundImage: 'none',
          color: APPLE_TOKENS.light.label,
          ...theme.applyStyles('dark', {
            backgroundColor: APPLE_TOKENS.dark.bgGrouped,
            color: APPLE_TOKENS.dark.label,
          }),
        },
        ':focus-visible': {
          outline: '3px solid var(--apple-accent)',
          outlineOffset: '2px',
          borderRadius: '6px',
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
        '@media (prefers-reduced-transparency: reduce)': {
          '.MuiAppBar-root, .MuiDrawer-paper, .MuiDialog-paper': {
            backdropFilter: 'none !important',
            WebkitBackdropFilter: 'none !important',
            backgroundColor: 'var(--apple-bg-cell) !important',
          },
        },
        '@media (prefers-contrast: more)': {
          body: {
            '--mui-palette-text-secondary': '#000000',
            '--mui-palette-divider': 'rgba(0, 0, 0, 0.45)',
            ...theme.applyStyles('dark', {
              '--mui-palette-text-secondary': '#ffffff',
              '--mui-palette-divider': 'rgba(255, 255, 255, 0.42)',
            }),
          },
        },
      }),
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          /* Functional Layer: Regular Liquid Glass */
          backgroundColor: APPLE_TOKENS.light.glassBg,
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderBottom: `0.5px solid ${APPLE_TOKENS.light.separator}`,
          boxShadow: `inset 0 1px 0 ${APPLE_TOKENS.light.glassHighlight}, 0 1px 2px rgba(0, 0, 0, 0.04)`,
          color: APPLE_TOKENS.light.label,
          ...theme.applyStyles('dark', {
            backgroundColor: APPLE_TOKENS.dark.glassBg,
            borderBottom: `0.5px solid ${APPLE_TOKENS.dark.separator}`,
            boxShadow: `inset 0 1px 0 ${APPLE_TOKENS.dark.glassHighlight}, 0 2px 10px rgba(0, 0, 0, 0.36)`,
            color: APPLE_TOKENS.dark.label,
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
          /* Content Layer: Opaque grouped cell, NEVER glass */
          borderRadius: 16,
          border: `0.5px solid ${APPLE_TOKENS.light.separatorSubtle}`,
          backgroundColor: APPLE_TOKENS.light.bgCell,
          backgroundImage: 'none',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)',
          transition: `border-color 180ms ${APPLE_EASE}, transform 220ms ${APPLE_EASE}, background-color 180ms ${APPLE_EASE}`,
          ...theme.applyStyles('dark', {
            border: `0.5px solid ${APPLE_TOKENS.dark.separatorSubtle}`,
            backgroundColor: APPLE_TOKENS.dark.bgCell,
            boxShadow: 'none',
          }),
        }),
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          fontWeight: 600,
          boxShadow: 'none',
          minHeight: 40,
          transition: `transform 150ms ease-out, background-color 150ms ease-out, opacity 150ms ease-out`,
          '&:active': {
            transform: 'scale(0.98)',
          },
        },
        sizeLarge: {
          minHeight: 44,
          borderRadius: 14,
          fontSize: '0.9375rem',
        },
        contained: ({ theme, ownerState }) =>
          ownerState.color === 'primary'
            ? {
                /* Prominent Apple HIG button: --accent-fill with white text (>= 4.59:1) */
                backgroundColor: APPLE_TOKENS.light.accentFill,
                color: '#FFFFFF',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#005fd1',
                  boxShadow: 'none',
                },
                ...theme.applyStyles('dark', {
                  backgroundColor: APPLE_TOKENS.dark.accentFill,
                  color: '#FFFFFF',
                  '&:hover': {
                    backgroundColor: '#0066cc',
                  },
                }),
              }
            : {},
        outlined: ({ theme }) => ({
          /* Tinted secondary button */
          borderColor: 'transparent',
          backgroundColor: APPLE_TOKENS.light.fill2,
          color: APPLE_TOKENS.light.accentText,
          '&:hover': {
            borderColor: 'transparent',
            backgroundColor: 'rgba(120, 120, 128, 0.18)',
          },
          ...theme.applyStyles('dark', {
            borderColor: 'transparent',
            backgroundColor: APPLE_TOKENS.dark.fill2,
            color: APPLE_TOKENS.dark.accentText,
            '&:hover': {
              borderColor: 'transparent',
              backgroundColor: 'rgba(120, 120, 128, 0.32)',
            },
          }),
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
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
