import { memo } from 'react'
import { Header } from '../components/Header'

export interface HomePageProps {
  /** Pauses ambient slider & card animations while the initial SplashScreen overlay is active */
  paused?: boolean
}

/**
 * Primary EduNexus Home Page (`/`) — imported synchronously so Hero Banner LCP renders
 * with zero extra lazy-chunk waterfall.
 */
export const HomePage = memo(function HomePage({ paused = false }: HomePageProps) {
  return <Header paused={paused} />
})

export default HomePage
