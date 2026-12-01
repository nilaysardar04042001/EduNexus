import { memo } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'
import { Main } from './Main'
import './Home.css'

export const Home = memo(function Home() {
  return (
    <div id="home" className="edunexus-home-page">
      <main id="main-content" className="edunexus-home-main-landmark">
        <Header />
        <Main />
      </main>
      <Footer />
    </div>
  )
})

export default Home
