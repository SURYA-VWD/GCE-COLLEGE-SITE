import { useState, useEffect, useRef } from 'react'
import { ACHIEVEMENTS, RECRUITERS, IMG } from '../assets/data.js'
import './Placements.css'

function useCounter(target, active) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    const end = parseInt(target.replace(/[^0-9]/g, '')) || 0
    const dur = 1800
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.floor(eased * end))
      if (p < 1) requestAnimationFrame(step)
      else setVal(end)
    }
    requestAnimationFrame(step)
  }, [active, target])
  const prefix = target.startsWith('₹') ? '₹' : ''
  const suffix = target.replace(/[0-9₹]/g, '')
  return `${prefix}${val}${suffix}`
}

function Stat({ value, label }) {
  const ref = useRef()
  const [active, setActive] = useState(false)
  const count = useCounter(value, active)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true) }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <div className="place-stat" ref={ref}>
      <span className="place-stat__v">{count}</span>
      <span className="mono place-stat__l">{label}</span>
    </div>
  )
}

function useReveal() {
  const refs = useRef([])
  useEffect(() => {
    const obs = new IntersectionObserver(
      e => e.forEach(x => { if (x.isIntersecting) x.target.classList.add('visible') }),
      { threshold: 0.07 }
    )
    refs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return el => { if (el && !refs.current.includes(el)) refs.current.push(el) }
}

const PLACE_STATS = [
  { value: '92%', label: 'Overall Placement' },
  { value: '₹38.5L', label: 'Highest Package' },
  { value: '₹5.2L', label: 'Average Package' },
  { value: '150+', label: 'Companies' },
]

export default function Placements() {
  const ref = useReveal()

  return (
    <section id="placements" className="section">
      <div className="container">
        <div className="sec-head reveal" ref={ref}>
          <div className="sec-head__left">
            <p className="sec-eyebrow">04 — Career Success</p>
            <h2 className="sec-title">Placements &amp;<br /><em>Industry Connect</em></h2>
          </div>
          <a href="https://www.gcee.ac.in/placementstatistics.php" target="_blank" rel="noreferrer" className="sec-link">
            Placement Statistics
          </a>
        </div>

        {/* Stats row */}
        <div className="place-stats-row reveal" ref={ref}>
          {PLACE_STATS.map((s, i) => <Stat key={i} value={s.value} label={s.label} />)}
        </div>

        {/* Main content */}
        <div className="place-body">
          {/* TP Cell image */}
          <div className="place-img reveal-l" ref={ref}>
            <img src={IMG.tpCell} alt="Training & Placement Cell" loading="lazy" />
            <div className="place-img__label">
              <span className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.16em', color: 'rgba(255,255,255,0.45)' }}>
                TRAINING & PLACEMENT CELL
              </span>
            </div>
          </div>

          {/* Top achievers */}
          <div className="place-achievers reveal-r" ref={ref}>
            <p className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.2em', color: 'var(--grey-700)', marginBottom: 20 }}>
              TOP PLACEMENTS · CLASS OF 2025
            </p>
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} className="achiever-card glass">
                <div className="achiever-card__avatar">
                  {a.student.split(' ').map(w => w[0]).slice(0, 2).join('')}
                </div>
                <div className="achiever-card__info">
                  <h4 className="achiever-card__name">{a.student}</h4>
                  <p className="achiever-card__company">{a.company}</p>
                  <p className="mono achiever-card__meta">{a.dept} · {a.city}</p>
                </div>
                <div className="achiever-card__pkg">
                  <span className="achiever-card__pkg-val">{a.pkg}</span>
                  <span className="mono achiever-card__pkg-label">per annum</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recruiters */}
        <div className="recruiters reveal" ref={ref}>
          <p className="mono" style={{ fontSize: '1rem', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--grey-700)', marginBottom: 24, textAlign: 'center' }}>
            OUR CAMPUS RECRUITERS
          </p>
          <div className="recruiters__track-wrap">
            <div
              className="recruiters__track"
              onMouseEnter={e => e.currentTarget.style.animationPlayState = 'paused'}
              onMouseLeave={e => e.currentTarget.style.animationPlayState = 'running'}
            >
              {[...RECRUITERS, ...RECRUITERS].map((r, i) => (
                <div key={i} className="recruiter-chip">
                  <img src={r.logo} alt={r.name} loading="lazy" className="recruiter-chip__img" />
                  <span className="recruiter-chip__name">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
