import { memo } from 'react'
import type { NavSectionId } from '../../components/Navbar/types'
import { Footer } from './Footer'
import { Header } from './Header'
import { Main } from './Main'
import './Home.css'

export interface HomeProps {
  onNavigate?: (section: NavSectionId) => void
}

export const Home = memo(function Home({ onNavigate }: HomeProps) {
  return (
    <div id="home" className="edunexus-home-page">
      <main id="main-content" className="edunexus-home-main-landmark">
        <Header onNavigate={onNavigate} />
        <Main />
      </main>
      <Footer />
    </div>
  )
})

export default Home
