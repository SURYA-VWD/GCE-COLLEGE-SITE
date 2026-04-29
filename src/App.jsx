import { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Departments from './components/Departments.jsx'
import Facilities from './components/Facilities.jsx'
import Placements from './components/Placements.jsx'
import Achievements from './components/Achievements.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const scrolled = doc.scrollTop || document.body.scrollTop
      const total = doc.scrollHeight - doc.clientHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Navbar progress={progress} />
      <main>
        <Hero />
        <About />
        <Departments />
        <Facilities />
        <Placements />
        <Achievements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
