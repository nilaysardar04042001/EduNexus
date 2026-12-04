import { createTheme } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import type {} from '@mui/material/themeCssVarsAugmentation'
import type { EduNexusThemeId } from '../utils/theme'

const SKIPPED_TOP_LEVEL_VAR_KEYS = new Set([
  'motion',
  'focusVisible',
  'unstable_focusVisibleInsetOverrides',
  'cssVarPrefix',
  'colorSchemeSelector',
  'modularCssLayers',
  'rootSelector',
  'typography',
  'mixins',
  'breakpoints',
  'direction',
  'transitions',
])

const SKIPPED_PALETTE_VAR_KEYS = new Set([
  'mode',
  'contrastThreshold',
  'tonalOffset',
  'Alert',
  'Avatar',
  'FilledInput',
  'Input',
  'LinearProgress',
  'Skeleton',
  'Slider',
  'SnackbarContent',
  'SpeedDialAction',
  'StepConnector',
  'StepContent',
  'Switch',
  'TableCell',
])

function shouldSkipEduNexusMuiVar(keys: string[]): boolean {
  const rootKey = keys[0]
  if (SKIPPED_TOP_LEVEL_VAR_KEYS.has(rootKey) || rootKey.endsWith('sxConfig')) {
    return true
  }
  if (rootKey === 'palette' && keys[1] && SKIPPED_PALETTE_VAR_KEYS.has(keys[1])) {
    return true
  }
  return false
}

/**
 * Single static Material UI theme powered by CSS custom properties (`cssVariables`).
 *
 * - Light (Aurora) & Dark (Obsidian) base palettes are emitted once via `[data-color-scheme="%s"]`
 *   into `@layer mui`, filtered via `shouldSkipGeneratingVar` to emit only the palette vars used.
 * - Lagoon (`ocean`), Botanical (`forest`), Ember (`sunset`), and OS `prefers-color-scheme: dark`
 *   fallback override only the delta `--mui-palette-*` custom properties in `src/index.css`.
 * - Disables MUI TouchRipple globally to eliminate synchronous `getBoundingClientRect()` forced
 *   reflows on `pointerdown` across Navbar & Hero controls.
 */
export const EDUNEXUS_MUI_THEME: Theme = createTheme({
  cssVariables: {
    colorSchemeSelector: '[data-color-scheme="%s"]',
    disableCssColorScheme: true,
    shouldSkipGeneratingVar: shouldSkipEduNexusMuiVar,
  },
  colorSchemes: {
    light: {
      palette: {
        mode: 'light',
        primary: {
          main: '#1d4ed8',
          light: '#3b82f6',
          dark: '#1e40af',
          contrastText: '#ffffff',
        },
        secondary: {
          main: '#6d28d9',
          light: '#8b5cf6',
          dark: '#5b21b6',
          contrastText: '#ffffff',
        },
        background: {
          default: '#f5f8ff',
          paper: '#ffffff',
        },
        text: {
          primary: '#0f172a',
          secondary: '#475569',
        },
        divider: 'rgba(37, 99, 235, 0.16)',
      },
    },
    dark: {
      palette: {
        mode: 'dark',
        primary: {
          main: '#38bdf8',
          light: '#7dd3fc',
          dark: '#0284c7',
          contrastText: '#060914',
        },
        secondary: {
          main: '#a78bfa',
          light: '#c4b5fd',
          dark: '#7c3aed',
          contrastText: '#ffffff',
        },
        background: {
          default: '#060914',
          paper: '#0f1629',
        },
        text: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
        },
        divider: 'rgba(148, 163, 184, 0.22)',
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: 'var(--edunexus-font-body, "Plus Jakarta Sans", system-ui, sans-serif)',
    h1: { fontFamily: 'var(--edunexus-font-display, "Space Grotesk", system-ui, sans-serif)' },
    h2: { fontFamily: 'var(--edunexus-font-heading, "Sora", system-ui, sans-serif)' },
    h3: { fontFamily: 'var(--edunexus-font-heading, "Sora", system-ui, sans-serif)' },
    button: {
      fontFamily: 'var(--edunexus-font-ui, "Inter", system-ui, sans-serif)',
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 9999,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
})

/**
 * Returns the referentially stable CSS-variable-driven Material UI theme shared across all 5 themes.
 */
export function getEduNexusMuiTheme(_themeId?: EduNexusThemeId): Theme {
  return EDUNEXUS_MUI_THEME
}
