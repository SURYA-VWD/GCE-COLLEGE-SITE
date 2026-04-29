import { useState, useEffect, useRef } from 'react'
import { HERO_SLIDES, STATS } from '../assets/data.js'
import './Hero.css'

export default function Hero() {
  const [idx,     setIdx]     = useState(0)
  const [fading,  setFading]  = useState(false)
  const [loaded,  setLoaded]  = useState(false)
  const timerRef = useRef(null)

  // Entry animation
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  // Auto slide
  const nextSlide = (to) => {
    setFading(true)
    setTimeout(() => {
      setIdx(to !== undefined ? to : i => (i + 1) % HERO_SLIDES.length)
      setFading(false)
    }, 450)
  }

  useEffect(() => {
    timerRef.current = setInterval(() => nextSlide(), 6500)
    return () => clearInterval(timerRef.current)
  }, [])

  const goTo = (i) => {
    if (i === idx) return
    clearInterval(timerRef.current)
    nextSlide(i)
    timerRef.current = setInterval(() => nextSlide(), 6500)
  }

  const s = HERO_SLIDES[idx]

  return (
    <section id="hero" className="hero">
      {/* Background */}
      <div className={`hero-bg ${fading ? 'hero-bg--out' : ''}`}>
        <img src={s.img} alt="" className="hero-bg__img" />
        <div className="hero-bg__grad" />
        <div className="hero-bg__grain" />
        <div className="hero-bg__scanline" />
      </div>

      {/* Left edge decoration */}
      <div className="hero-edge">
        <div className="hero-edge__line" />
        <span className="hero-edge__label mono">{String(idx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}</span>
        <div className="hero-edge__line" />
      </div>

      {/* Main content */}
      <div className="container hero-content">
        <div className={`hero-text ${loaded ? 'hero-text--in' : ''} ${fading ? 'hero-text--out' : ''}`}>
          <p className="hero-eyebrow mono">{s.eyebrow}</p>
          <h1 className="hero-h1 display">
            {s.headline[0]}<br />
            <em>{s.headline[1]}</em>
          </h1>
          <p className="hero-sub">{s.sub}</p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById('departments')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Programs
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Discover GCEE
            </button>
          </div>
        </div>

        {/* Floating info card */}
        <div className="hero-card glass">
          <div className="hero-card__header">
            <span className="hero-card__live-dot" />
            <span className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.18em', color: 'var(--grey-700)' }}>
              LIVE — CLASS OF 2025
            </span>
          </div>
          <div className="hero-card__placement">
            <span className="hero-card__pkg">₹38.5 LPA</span>
            <span className="hero-card__label">Highest Package</span>
          </div>
          <div className="hero-card__divider" />
          <div className="hero-card__row">
            <span style={{ color: 'var(--grey-500)', fontSize: '0.8125rem' }}>Student</span>
            <span style={{ color: 'var(--white)', fontSize: '0.8125rem', fontWeight: 600 }}>V. Krishnamoorthy</span>
          </div>
          <div className="hero-card__row">
            <span style={{ color: 'var(--grey-500)', fontSize: '0.8125rem' }}>Company</span>
            <span style={{ color: 'var(--white)', fontSize: '0.8125rem', fontWeight: 600 }}>Sierra Support Centre</span>
          </div>
          <div className="hero-card__row">
            <span style={{ color: 'var(--grey-500)', fontSize: '0.8125rem' }}>Department</span>
            <span style={{ color: 'var(--white)', fontSize: '0.8125rem', fontWeight: 600 }}>CSE</span>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero-stats">
        <div className="container hero-stats__grid">
          {STATS.map((s, i) => (
            <div key={i} className="hero-stat">
              <span className="hero-stat__num display">{s.num}</span>
              <span className="hero-stat__label mono">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Slide dots */}
      <div className="hero-dots">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === idx ? 'hero-dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* News ticker */}
      <div className="hero-ticker">
        <span className="hero-ticker__badge mono">UPDATES</span>
        <div className="hero-ticker__track">
          <span className="hero-ticker__text">
            🎓 V. Krishnamoorthy — Sierra Support Centre — ₹38.5 LPA &nbsp;·&nbsp;
            R. Gowtham & C. Sahana Priya — Cadence Design Systems — ₹20.49 LPA &nbsp;·&nbsp;
            Startup TN Pre-Incubation Centre Applications Open &nbsp;·&nbsp;
            2000 Batch Silver Jubilee Meet — July 12, 2025 &nbsp;·&nbsp;
            Naan Mudhalvan Skill Development Programme Ongoing &nbsp;·&nbsp;
          </span>
        </div>
      </div>
    </section>
  )
}
