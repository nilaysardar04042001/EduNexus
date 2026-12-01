import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import type { NavSectionId } from './components/Navbar'
import { Home } from './Pages/Home'
import { getEduNexusMuiTheme } from './theme'
import { readStorage, writeStorage } from './utils/common'
import { initFontManagement } from './utils/fonts'
import {
  getInitialNavSection,
  navigateToHashTarget,
  navigateToNavSection,
} from './utils/navigation'
import { cycleTheme, getActiveThemeId, subscribeActiveTheme } from './utils/theme'
import type { EduNexusThemeId } from './utils/theme'

const SplashScreen = lazy(() => import('./components/SplashScreen'))

const SPLASH_SEEN_KEY = 'edunexus_splash_seen'

const SPLASH_FALLBACK = (
  <div
    className="fixed inset-0 z-1600 bg-[radial-gradient(ellipse_at_top,#081d58_0%,#030e30_48%,#02081f_100%)]"
    aria-hidden="true"
  />
)

function shouldShowInitialSplash(): boolean {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  if (params.get('splash') === '1') return true
  return readStorage(SPLASH_SEEN_KEY, 'session') !== '1'
}

function App() {
  const [showSplash, setShowSplash] = useState<boolean>(shouldShowInitialSplash)
  const [activeSection, setActiveSection] = useState<NavSectionId>(getInitialNavSection)
  const [activeTheme, setActiveTheme] = useState<EduNexusThemeId>(getActiveThemeId)

  useEffect(() => initFontManagement(), [])
  useEffect(() => subscribeActiveTheme(setActiveTheme), [])

  // Keep Navbar active section synchronized with URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const mappedSection = navigateToHashTarget(window.location.hash)
      if (mappedSection) {
        setActiveSection(mappedSection)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleNavigate = useCallback((section: NavSectionId) => {
    setActiveSection(section)
    navigateToNavSection(section)
  }, [])

  const handleCycleTheme = useCallback(() => {
    setActiveTheme(cycleTheme())
  }, [])

  const handleSplashFinish = useCallback(() => {
    writeStorage(SPLASH_SEEN_KEY, '1', 'session')
    setShowSplash(false)
  }, [])

  const muiTheme = getEduNexusMuiTheme(activeTheme)

  return (
    <StyledEngineProvider enableCssLayer>
      <ThemeProvider theme={muiTheme}>
        <div className="edunexus-app-shell flex min-h-dvh flex-col">
          {showSplash && (
            <Suspense fallback={SPLASH_FALLBACK}>
              <SplashScreen duration={1500} onFinish={handleSplashFinish} />
            </Suspense>
          )}

          <div className="flex flex-1 flex-col" inert={showSplash}>
            <a href="#main-content" className="edunexus-skip-link">
              Skip to main content
            </a>
            <Navbar
              activeSection={activeSection}
              activeTheme={activeTheme}
              paused={showSplash}
              onNavigate={handleNavigate}
              onCycleTheme={handleCycleTheme}
            />
            <Home onNavigate={handleNavigate} />
          </div>
        </div>
      </ThemeProvider>
    </StyledEngineProvider>
  )
}

export default App
