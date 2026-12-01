import { createTheme } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import type { EduNexusThemeId, ExplicitColorScheme } from '../utils/theme'

interface ThemePaletteSpec {
  readonly mode: ExplicitColorScheme
  readonly primaryMain: string
  readonly primaryLight: string
  readonly primaryDark: string
  readonly primaryContrast: string
  readonly secondaryMain: string
  readonly secondaryLight: string
  readonly secondaryDark: string
  readonly bgDefault: string
  readonly bgPaper: string
  readonly textPrimary: string
  readonly textSecondary: string
  readonly divider: string
}

const THEME_SPECS: Readonly<Record<EduNexusThemeId, ThemePaletteSpec>> = {
  light: {
    mode: 'light',
    primaryMain: '#1d4ed8',
    primaryLight: '#3b82f6',
    primaryDark: '#1e40af',
    primaryContrast: '#ffffff',
    secondaryMain: '#6d28d9',
    secondaryLight: '#8b5cf6',
    secondaryDark: '#5b21b6',
    bgDefault: '#f5f8ff',
    bgPaper: '#ffffff',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    divider: 'rgba(37, 99, 235, 0.16)',
  },
  dark: {
    mode: 'dark',
    primaryMain: '#38bdf8',
    primaryLight: '#7dd3fc',
    primaryDark: '#0284c7',
    primaryContrast: '#060914',
    secondaryMain: '#a78bfa',
    secondaryLight: '#c4b5fd',
    secondaryDark: '#7c3aed',
    bgDefault: '#060914',
    bgPaper: '#0f1629',
    textPrimary: '#f1f5f9',
    textSecondary: '#94a3b8',
    divider: 'rgba(148, 163, 184, 0.22)',
  },
  ocean: {
    mode: 'dark',
    primaryMain: '#2dd4bf',
    primaryLight: '#5eead4',
    primaryDark: '#0d9488',
    primaryContrast: '#031722',
    secondaryMain: '#38bdf8',
    secondaryLight: '#7dd3fc',
    secondaryDark: '#0284c7',
    bgDefault: '#031722',
    bgPaper: '#072738',
    textPrimary: '#e6f9ff',
    textSecondary: '#8ecae6',
    divider: 'rgba(45, 212, 191, 0.24)',
  },
  forest: {
    mode: 'light',
    primaryMain: '#047857',
    primaryLight: '#10b981',
    primaryDark: '#065f46',
    primaryContrast: '#ffffff',
    secondaryMain: '#0f766e',
    secondaryLight: '#14b8a6',
    secondaryDark: '#115e59',
    bgDefault: '#eff8f3',
    bgPaper: '#ffffff',
    textPrimary: '#0b281d',
    textSecondary: '#355c4d',
    divider: 'rgba(4, 120, 87, 0.16)',
  },
  sunset: {
    mode: 'dark',
    primaryMain: '#fb923c',
    primaryLight: '#fdba74',
    primaryDark: '#ea580c',
    primaryContrast: '#14091f',
    secondaryMain: '#f472b6',
    secondaryLight: '#f9a8d4',
    secondaryDark: '#db2777',
    bgDefault: '#14091f',
    bgPaper: '#211134',
    textPrimary: '#fdf4ff',
    textSecondary: '#d1b8e8',
    divider: 'rgba(244, 114, 182, 0.24)',
  },
}

function buildEduNexusTheme(spec: ThemePaletteSpec): Theme {
  return createTheme({
    palette: {
      mode: spec.mode,
      primary: {
        main: spec.primaryMain,
        light: spec.primaryLight,
        dark: spec.primaryDark,
        contrastText: spec.primaryContrast,
      },
      secondary: {
        main: spec.secondaryMain,
        light: spec.secondaryLight,
        dark: spec.secondaryDark,
        contrastText: '#ffffff',
      },
      background: {
        default: spec.bgDefault,
        paper: spec.bgPaper,
      },
      text: {
        primary: spec.textPrimary,
        secondary: spec.textSecondary,
      },
      divider: spec.divider,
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
}

const CACHED_THEMES: Readonly<Record<EduNexusThemeId, Theme>> = {
  light: buildEduNexusTheme(THEME_SPECS.light),
  dark: buildEduNexusTheme(THEME_SPECS.dark),
  ocean: buildEduNexusTheme(THEME_SPECS.ocean),
  forest: buildEduNexusTheme(THEME_SPECS.forest),
  sunset: buildEduNexusTheme(THEME_SPECS.sunset),
}

/** Returns a cached, referentially stable Material UI theme for any of the 5 modern EduNexus themes. */
export function getEduNexusMuiTheme(themeId: EduNexusThemeId): Theme {
  return CACHED_THEMES[themeId]
}
