import { useEffect, useRef } from 'react'
import { NEWS } from '../assets/data.js'
import './Achievements.css'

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

const CAT_STYLE = {
  Placement:    { bg: 'rgba(255,255,255,0.06)', color: 'var(--grey-300)' },
  Announcement: { bg: 'rgba(255,255,255,0.04)', color: 'var(--grey-500)' },
  Event:        { bg: 'rgba(255,255,255,0.03)', color: 'var(--grey-700)' },
}

const MILESTONES = [
  { year: '2025', title: 'Highest Package — ₹38.5 LPA',          body: 'V. Krishnamoorthy (CSE) placed at Sierra Support Centre — a record-breaking achievement.' },
  { year: '2024', title: 'Startup TN Pre-Incubation Centre',       body: 'GCEE became a Pre-Incubation Centre under Startup Tamil Nadu, boosting student entrepreneurship.' },
  { year: '2023', title: '1998 & 1997 Batch Silver Jubilee Meets', body: 'Grand alumni reunions celebrating 25 years of graduation with hundreds of GCEE alumni.' },
  { year: '2021', title: 'Renamed Government College of Engineering', body: 'Transferred to DoTE and renamed as GCE Erode — a new chapter in institutional excellence.' },
]

export default function Achievements() {
  const ref = useReveal()

  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <div className="sec-head reveal" ref={ref}>
          <div className="sec-head__left">
            <p className="sec-eyebrow">05 — Highlights</p>
            <h2 className="sec-title">News &amp;<br /><em>Achievements</em></h2>
          </div>
        </div>

        {/* Two-column: news + timeline */}
        <div className="ach-grid">
          {/* News cards */}
          <div className="ach-news">
            {NEWS.map((n, i) => (
              <div key={i} className="news-card glass reveal" ref={ref} style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className="news-card__top">
                  <span
                    className="badge"
                    style={{ background: CAT_STYLE[n.cat]?.bg, color: CAT_STYLE[n.cat]?.color, borderColor: 'transparent' }}
                  >
                    {n.cat}
                  </span>
                  <span className="mono" style={{ fontSize: '0.5625rem', color: 'var(--grey-700)', letterSpacing: '0.1em' }}>{n.date}</span>
                </div>
                <h3 className="news-card__title">{n.title}</h3>
                <p className="news-card__body">{n.body}</p>
                <span className="news-card__read mono">Read more →</span>
              </div>
            ))}
          </div>

          {/* Timeline milestones */}
          <div className="ach-timeline reveal-r" ref={ref}>
            <p className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.2em', color: 'var(--grey-700)', marginBottom: 32 }}>INSTITUTIONAL MILESTONES</p>
            {MILESTONES.map((m, i) => (
              <div key={i} className="milestone">
                <div className="milestone__left">
                  <span className="milestone__year mono">{m.year}</span>
                  <div className="milestone__dot" />
                  {i < MILESTONES.length - 1 && <div className="milestone__line" />}
                </div>
                <div className="milestone__right">
                  <h4 className="milestone__title">{m.title}</h4>
                  <p className="milestone__body">{m.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
