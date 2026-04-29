import { useEffect, useRef } from 'react'
import { FACILITIES, IMG } from '../assets/data.js'
import './Facilities.css'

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

const INFRA = [
  { v: '1.2L sq.ft', l: 'Built-up Area' },
  { v: '10+',        l: 'Computing Labs' },
  { v: '5',          l: 'Research Centres' },
  { v: '60K+',       l: 'Library Books' },
  { v: '30+',        l: 'Bus Routes' },
  { v: '3',          l: 'Hostels' },
]

export default function Facilities() {
  const ref = useReveal()

  return (
    <section id="facilities" className="section section--alt">
      <div className="container">
        <div className="sec-head reveal" ref={ref}>
          <div className="sec-head__left">
            <p className="sec-eyebrow">03 — Campus Infrastructure</p>
            <h2 className="sec-title">World-Class<br /><em>Facilities</em></h2>
          </div>
        </div>

        <div className="fac-grid">
          {FACILITIES.map((f, i) => (
            <div
              key={i}
              className="fac-card glass reveal"
              ref={ref}
              style={{ transitionDelay: `${(i % 3) * 0.07}s` }}
            >
              <div className="fac-card__img">
                <img src={f.img} alt={f.title} loading="lazy" />
                <div className="fac-card__img-overlay" />
              </div>
              <div className="fac-card__body">
                <h3 className="fac-card__title">{f.title}</h3>
                <p className="fac-card__desc">{f.desc}</p>
                <div className="fac-card__tags">
                  {f.tags.map(t => <span key={t} className="badge">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Infrastructure numbers */}
        <div className="infra-panel reveal" ref={ref}>
          <div className="infra-panel__label">
            <p className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.2em', color: 'var(--grey-700)' }}>INFRASTRUCTURE AT A GLANCE</p>
            <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.375rem', color: 'var(--white)', marginTop: 8, fontStyle: 'italic' }}>
              Built for Excellence
            </h3>
          </div>
          <div className="infra-panel__stats">
            {INFRA.map((x, i) => (
              <div key={i} className="infra-stat">
                <span className="infra-stat__v">{x.v}</span>
                <span className="mono" style={{ fontSize: '0.5rem', letterSpacing: '0.14em', color: 'var(--grey-700)', textTransform: 'uppercase' }}>{x.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Campus life banner */}
        <div className="campus-life reveal" ref={ref}>
          <div className="campus-life__imgs">
            {[IMG.creative1, IMG.vidiyal1, IMG.topPerformers, IMG.nss].map((src, i) => (
              <div key={i} className="campus-life__img">
                <img src={src} alt="Campus life" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="campus-life__text">
            <p className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.2em', color: 'var(--grey-700)' }}>STUDENT LIFE</p>
            <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: 'var(--white)', margin: '12px 0 16px', lineHeight: 1.2 }}>
              Where Learning<br /><em>Meets Life</em>
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--grey-500)', lineHeight: 1.75, marginBottom: 24 }}>
              GCEE fosters holistic development through NSS community service, active technical and cultural clubs,
              sports championships, and entrepreneurship development programs.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="https://www.gcee.ac.in/clubs&events.php" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">Clubs & Events</a>
              <a href="https://www.gcee.ac.in/nssteam.php" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">NSS Unit</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
