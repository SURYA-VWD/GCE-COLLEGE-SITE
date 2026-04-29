import { useEffect, useRef } from 'react'
import './Contact.css'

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

const CONTACTS = [
  { role: 'Principal', phone: '92800 91825', icon: '🏛️' },
  { role: 'Help Desk', phone: '92800 91826', icon: '📞' },
  { role: 'Student Admissions', phone: '92800 91827', icon: '🎓' },
  { role: 'Accounts Office', phone: '92800 91828', icon: '💼' },
  { role: 'Exam Cell', phone: '92800 91829', icon: '📝' },
  { role: 'Placement Cell', phone: '92800 91830', icon: '🤝' },
]

const QUICKLINKS = [
  { label: 'AICTE Mandatory Disclosure', url: 'https://www.gcee.ac.in/AICTE/MandatoryDisclosure2025-26.pdf' },
  { label: 'NIRF Report 2024', url: 'https://www.gcee.ac.in/NIRF/NIRF2024.pdf' },
  { label: 'GCEE Exam Cell', url: 'https://examgcee.blogspot.com/' },
  { label: 'NPTEL Platform', url: 'https://sites.google.com/view/nptel-gce-erode/home' },
  { label: 'Anti-Ragging Portal', url: 'http://www.antiragging.in/' },
  { label: 'Grievance Portal', url: 'https://docs.google.com/forms/d/e/1FAIpQLSdDpRdNni6GdU9FOWQVnoOKR5iy0iiq-i5euBM2RA8qj2bSCw/viewform' },
]

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="sec-head reveal" ref={ref}>
          <div className="sec-head__left">
            <p className="sec-eyebrow">07 — Get In Touch</p>
            <h2 className="sec-title">Contact<br /><em>Information</em></h2>
          </div>
        </div>

        <div className="contact-layout">
          {/* Address block */}
          <div className="contact-address reveal-l" ref={ref}>
            <div className="contact-address__inner glass">
              <div className="contact-address__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect width="24" height="24" rx="4" fill="white" />
                  <path d="M4 20V11L12 5L20 11V20" stroke="#080808" strokeWidth="1.4" strokeLinejoin="round" fill="none" />
                  <rect x="9" y="13" width="6" height="7" rx="0.5" fill="#080808" />
                </svg>
              </div>
              <h3 className="contact-address__name">Government College of Engineering, Erode</h3>
              <p className="contact-address__addr">
                Erode – 638 316<br />
                Tamil Nadu, India
              </p>
              <a href="mailto:gceeprincipal@gmail.com" className="contact-address__email">
                gceeprincipal@gmail.com
              </a>
              <div className="contact-address__divider" />
              <p className="contact-address__reach">
                Located between Chithode and Bhavani on the Erode–Bhavani road.
                Nearest railway station: Erode Junction (~15 km).
                Regular TNSTC buses from Erode Bus Stand.
              </p>
              <a
                href="https://www.gcee.ac.in/Google_Map.php"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 8, alignSelf: 'flex-start' }}
              >
                Open in Maps →
              </a>
            </div>
          </div>

          {/* Contact numbers */}
          <div className="contact-right reveal-r" ref={ref}>
            <div className="contact-numbers">
              {CONTACTS.map((c, i) => (
                <a key={i} href={`tel:+91${c.phone.replace(/\s/g, '')}`} className="contact-num glass">
                  <span className="contact-num__icon">{c.icon}</span>
                  <div className="contact-num__info">
                    <span className="mono contact-num__role">{c.role}</span>
                    <span className="contact-num__phone">{c.phone}</span>
                  </div>
                  <span className="contact-num__arrow">→</span>
                </a>
              ))}
            </div>

            {/* Quick links */}
            <div className="quick-links">
              <p className="mono" style={{ fontSize: '0.5625rem', letterSpacing: '0.2em', color: 'var(--grey-700)', marginBottom: 16 }}>QUICK LINKS</p>
              <div className="quick-links__grid">
                {QUICKLINKS.map((l, i) => (
                  <a key={i} href={l.url} target="_blank" rel="noreferrer" className="quick-link glass">
                    <span className="quick-link__label">{l.label}</span>
                    <span className="quick-link__arrow">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
