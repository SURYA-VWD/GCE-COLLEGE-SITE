import { useState, useEffect, useCallback } from 'react'
import './Navbar.css'
import logo from "../assets/gcelogo.png"

const NAV = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Academics', id: 'departments' },
  { label: 'Facilities', id: 'facilities' },
  { label: 'Placements', id: 'placements' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
]

function scroll(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar({ progress }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id) }),
      { rootMargin: '-35% 0px -60% 0px' }
    )
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const nav = useCallback((id) => { scroll(id); setMenuOpen(false) }, [])

  return (
    <>
      {/* Scroll progress */}
      <div className="progress-bar">
        <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
      </div>

      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        {/* Top announce strip */}
        {!scrolled && (
          <div className="navbar__strip">
            <div className="container navbar__strip-inner">
              <span className="mono" style={{ fontSize: '0.625rem', letterSpacing: '0.12em', color: 'var(--grey-700)' }}>
                Anna University Affiliated · AICTE Approved · DoTE Governed · Zone-XI HQ
              </span>
              <span className="mono" style={{ fontSize: '0.625rem', letterSpacing: '0.12em', color: 'var(--grey-700)' }}>
                Helpdesk: 92800 91826
              </span>
            </div>
          </div>
        )}

        <div className="navbar__main">
          <div className="container navbar__inner">
            {/* Logo */}
            <button className="navbar__logo" onClick={() => nav('hero')}>

              <div className="navbar__logo">
                <img src={logo} alt="GCE Erode Logo" className="navbar__logo-img" />

                <div className="navbar__logo-text">
                  <span className="navbar__logo-name">GCE Erode</span>
                  <span className="navbar__logo-sub">Govt. College of Engineering</span>
                </div>
              </div>

            </button>

            {/* Nav links */}
            <nav className="navbar__nav">
              {NAV.map(({ label, id }) => (
                <button
                  key={id}
                  className={`navbar__link ${activeId === id ? 'navbar__link--active' : ''}`}
                  onClick={() => nav(id)}
                >
                  {label}
                  {activeId === id && <span className="navbar__link-dot" />}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <button className="btn btn-primary btn-sm navbar__cta" onClick={() => nav('contact')}>
              Apply Now →
            </button>

            {/* Hamburger */}
            <button
              className={`navbar__burger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="navbar__mobile">
            {NAV.map(({ label, id }) => (
              <button key={id} className="navbar__mobile-link" onClick={() => nav(id)}>
                <span className="mono" style={{ fontSize: '0.625rem', color: 'var(--grey-700)', letterSpacing: '0.1em' }}>{id.toUpperCase()}</span>
                {label}
              </button>
            ))}
            <div className="navbar__mobile-cta">
              <button className="btn btn-primary" onClick={() => nav('contact')} style={{ width: '100%', justifyContent: 'center' }}>
                Apply Now
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
