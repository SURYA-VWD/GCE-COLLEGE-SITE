import './Footer.css'
import logo from "../assets/gcelogo.png"

const COLS = [
  {
    title: 'Academics',
    links: [
      { label: 'UG Programs', url: 'https://www.gcee.ac.in/admissionug.php' },
      { label: 'PG Programs', url: 'https://www.gcee.ac.in/admissionpg.php' },
      { label: 'Science & Humanities', url: 'https://www.gcee.ac.in/science&humanities.php' },
      { label: 'Exam Cell', url: 'https://examgcee.blogspot.com/' },
      { label: 'NPTEL', url: 'https://sites.google.com/view/nptel-gce-erode/home' },
    ],
  },
  {
    title: 'Campus',
    links: [
      { label: 'Library', url: 'https://www.gcee.ac.in/library.php' },
      { label: 'Sports', url: 'https://www.gcee.ac.in/sports.php' },
      { label: 'Auditorium', url: 'https://www.gcee.ac.in/irttauditorium.php' },
      { label: 'Hostels', url: 'https://www.gcee.ac.in/hostel.php' },
      { label: 'Clubs', url: 'https://www.gcee.ac.in/clubs&events.php' },
    ],
  },
  {
    title: 'Institutional',
    links: [
      { label: 'AICTE Disclosure', url: 'https://www.gcee.ac.in/AICTE/MandatoryDisclosure2025-26.pdf' },
      { label: 'NIRF 2024', url: 'https://www.gcee.ac.in/NIRF/NIRF2024.pdf' },
      { label: 'Anti-Ragging', url: 'http://www.antiragging.in/' },
      { label: 'Alumni Donations', url: 'https://www.gcee.ac.in/GCEE_Alumni_Donations.php' },
      { label: 'Placement Stats', url: 'https://www.gcee.ac.in/placementstatistics.php' },
    ],
  },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="5" fill="white" />
              <path d="M5 26V13L16 7L27 13V26" stroke="#080808" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
              <rect x="11" y="17" width="10" height="9" rx="0.5" fill="#080808" />
            </svg>
            <div className="footer__logo-text">
              <span className="footer__logo-name">GCE Erode</span>
              <span className="footer__logo-sub mono">Formerly IRTT · Est. 1984</span>
            </div>
          </div>
          <p className="footer__desc">
            Government College of Engineering, Erode — a premier government engineering institution
            affiliated to Anna University, Chennai. 200-acre campus in Erode, Tamil Nadu.
          </p>
          <div className="footer__badges">
            {['Anna University', 'AICTE Approved', 'DoTE Governed'].map(b => (
              <span key={b} className="footer__badge mono">{b}</span>
            ))}
          </div>
          <div className="footer__antiragging">
            <a href="http://www.antiragging.in/" target="_blank" rel="noreferrer" className="footer__antiragging-link">
              Anti-Ragging Portal
            </a>
            <span className="mono" style={{ fontSize: '0.5rem', letterSpacing: '0.1em', color: 'var(--grey-700)' }}>
              Toll-Free: 1800-180-5522
            </span>
          </div>
        </div>

        {/* Nav columns */}
        {COLS.map(col => (
          <div key={col.title} className="footer__col">
            <p className="footer__col-title mono">{col.title}</p>
            <ul className="footer__col-links">
              {col.links.map(l => (
                <li key={l.label}>
                  <a href={l.url} target="_blank" rel="noreferrer" className="footer__link">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Scroll shortcuts */}
        <div className="footer__col">
          <p className="footer__col-title mono">Navigate</p>
          <ul className="footer__col-links">
            {['About', 'Academics', 'Facilities', 'Placements', 'Gallery', 'Contact'].map(label => (
              <li key={label}>
                <button
                  className="footer__link footer__link--btn"
                  onClick={() => scrollTo(label.toLowerCase() === 'academics' ? 'departments' : label.toLowerCase())}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© 2025 Government College of Engineering, Erode. All Rights Reserved.</span>
          <span>Designed & Maintained by Dept. of IT, GCE Erode</span>
        </div>
      </div>
    </footer>
  )
}
