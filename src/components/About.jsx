import { useEffect, useRef } from 'react'
import { IMG } from '../assets/data.js'
import './About.css'

const PILLARS = [
  { n: '01', title: 'Government Governed', body: 'Under the Directorate of Technical Education (DoTE), Tamil Nadu — ensuring public accountability, transparency, and high quality education.' },
  { n: '02', title: 'Anna University Affiliated', body: 'Academic excellence guaranteed by Anna University, one of India\'s premier technical universities with rigorous curriculum standards.' },
  { n: '03', title: 'Zone-XI Headquarters', body: 'GCEE serves as zonal headquarters for Zone-XI of Anna University, overseeing 60+ colleges across Erode, Namakkal, Tiruppur and Salem.' },
  { n: '04', title: 'Innovation Ecosystem', body: 'Startup TN Pre-Incubation Centre, active R&D cell, EDC, Industry-Institution cell and NPTEL integration for a holistic innovation environment.' },
]

function useReveal() {
  const refs = useRef([])
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    refs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  const add = el => { if (el && !refs.current.includes(el)) refs.current.push(el) }
  return add
}

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        {/* Section header */}
        <div className="sec-head reveal" ref={ref}>
          <div className="sec-head__left">
            <p className="sec-eyebrow">01 — About the Institution</p>
            <h2 className="sec-title">A Legacy of<br /><em>Technical Excellence</em></h2>
          </div>
          <a href="https://www.gcee.ac.in/aboutus.php" target="_blank" rel="noreferrer" className="sec-link">
            Full Overview
          </a>
        </div>

        {/* Two-column layout */}
        <div className="about-grid">
          {/* Visuals */}
          <div className="about-visuals">
            <div className="about-main-img reveal-l" ref={ref}>
              <img src={IMG.birdView} alt="GCE Erode aerial campus view" loading="lazy" />
              <div className="about-main-img__caption">
                <span className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.45)' }}>
                  200-ACRE CAMPUS · ERODE, TAMIL NADU
                </span>
              </div>
            </div>
            <div className="about-secondary-imgs reveal" ref={ref}>
              <img src={IMG.nammaGCEE} alt="Campus front" loading="lazy" />
              <img src={IMG.campusEvent} alt="Campus events" loading="lazy" />
            </div>
          </div>

          {/* Text content */}
          <div className="about-content reveal-r" ref={ref}>
            <p className="about-body">
              The college was established in <strong>1984</strong> under the Institute of Road and Transport
              (IRTT) by the Tamil Nadu State Transport Corporation. In 2021, the college was transferred to
              the Directorate of Technical Education (DoTE) and renamed as Government College of Engineering, Erode.
            </p>
            <p className="about-body" style={{ marginTop: 16 }}>
              Located on a sprawling <strong>200-acre lush green campus</strong> between Chithode and Bhavani
              in Erode district, GCEE provides a congenial atmosphere for technical education with excellent
              infrastructure, well-equipped laboratories, rich library resources, and highly qualified faculty.
            </p>

            {/* Principal quote */}
            <div className="about-quote">
              <div className="about-quote__bar" />
              <div className="about-quote__body">
                <p className="about-quote__text">
                  "Committed to producing technically competent, ethically strong, and socially responsible
                  engineers — contributing meaningfully to industry and the nation."
                </p>
                <p className="about-quote__attr">Dr. A. Saradha, Ph.D. — Principal, GCE Erode</p>
              </div>
            </div>

            {/* Pillars */}
            <div className="about-pillars">
              {PILLARS.map((p, i) => (
                <div key={i} className="about-pillar glass reveal" ref={ref} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <span className="about-pillar__n mono">{p.n}</span>
                  <h3 className="about-pillar__title">{p.title}</h3>
                  <p className="about-pillar__body">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
