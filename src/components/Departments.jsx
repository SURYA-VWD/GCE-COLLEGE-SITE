import { useState } from 'react'
import { DEPARTMENTS } from '../assets/data.js'
import './Departments.css'

export default function Departments() {
  const [tab, setTab] = useState('ug')

  const ug = DEPARTMENTS
  const pg = [
    { code: 'M.E CSE', name: 'Master of Computer Science & Engineering', intake: 18 },
    { code: 'M.E Civil', name: 'Master of Structural Engineering', intake: 18 },
  ]

  return (
    <section id="departments" className="section" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
      <div className="container">
        <div className="sec-head">
          <div className="sec-head__left">
            <p className="sec-eyebrow">02 — Academic Programmes</p>
            <h2 className="sec-title">Departments &amp;<br /><em>Courses</em></h2>
          </div>
          <a href="https://www.gcee.ac.in/admissionug.php" target="_blank" rel="noreferrer" className="sec-link">
            Admission Info
          </a>
        </div>

        {/* Tabs */}
        <div className="dept-tabs">
          {[['ug', 'UG Programs', '8 Departments'], ['pg', 'PG Programs', '2 Departments']].map(([key, label, sub]) => (
            <button
              key={key}
              className={`dept-tab ${tab === key ? 'dept-tab--active' : ''}`}
              onClick={() => setTab(key)}
            >
              <span className="dept-tab__label">{label}</span>
              <span className="dept-tab__sub mono">{sub}</span>
            </button>
          ))}
        </div>

        {/* UG grid */}
        {tab === 'ug' && (
          <div className="dept-grid">
            {ug.map((d) => (
              <a
                key={d.code}
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="dept-card"
              >
                <div className="dept-card__icon">{d.icon}</div>
                <div className="dept-card__head">
                  <span className="dept-card__code mono">{d.code}</span>
                  {d.pg && <span className="badge">PG ✓</span>}
                </div>
                <h3 className="dept-card__name">{d.name}</h3>
                <div className="dept-card__foot">
                  <span className="mono" style={{ fontSize: '0.5625rem', color: 'var(--grey-700)', letterSpacing: '0.1em' }}>
                    INTAKE: {d.intake}
                  </span>
                  <span className="dept-card__arrow">→</span>
                </div>
                <div className="dept-card__bar" />
              </a>
            ))}
          </div>
        )}

        {/* PG list */}
        {tab === 'pg' && (
          <div className="pg-list">
            {pg.map((p, i) => (
              <div key={i} className="pg-item">
                <div className="pg-item__left">
                  <span className="mono" style={{ fontSize: '0.625rem', color: 'var(--grey-700)', letterSpacing: '0.12em' }}>{p.code}</span>
                  <h3 className="pg-item__name">{p.name}</h3>
                  <span className="mono" style={{ fontSize: '0.5625rem', color: 'var(--grey-700)', letterSpacing: '0.1em' }}>
                    2 YEARS · M.E · INTAKE {p.intake}
                  </span>
                </div>
                <a href="https://www.gcee.ac.in/admissionpg.php" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  Apply Now →
                </a>
              </div>
            ))}
            <div className="pg-note">
              <p style={{ fontSize: '0.875rem', color: 'var(--grey-500)', lineHeight: 1.75 }}>
                All PG programs are affiliated to Anna University, Chennai. Admission is based on TANCET score.
                Both programmes offer excellent research opportunities, active industry collaboration, and access
                to the GCEE innovation ecosystem including the Startup TN Pre-Incubation Centre.
              </p>
            </div>
          </div>
        )}

        {/* Bottom strip */}
        <div className="dept-strip">
          <div className="dept-strip__info">
            <span className="mono" style={{ fontSize: '0.625rem', color: 'var(--grey-700)', letterSpacing: '0.14em' }}>ALSO OFFERED</span>
            <span style={{ fontSize: '0.875rem', color: '#000000', fontWeight: 600 }}>Department of Science & Humanities — Mathematics, Physics, Chemistry, English</span>
          </div>
          <div className="dept-strip__btns">
            <a href="https://www.gcee.ac.in/admissionug.php" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">UG Admission</a>
            <a href="https://www.gcee.ac.in/admissionpg.php" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">PG Admission</a>
          </div>
        </div>
      </div>
    </section>
  )
}
