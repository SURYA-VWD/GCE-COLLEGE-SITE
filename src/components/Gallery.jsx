import { useState, useEffect, useRef } from 'react'
import { GALLERY } from '../assets/data.js'
import './Gallery.css'

function useReveal() {
  const refs = useRef([])
  useEffect(() => {
    const obs = new IntersectionObserver(
      e => e.forEach(x => { if (x.isIntersecting) x.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    refs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return el => { if (el && !refs.current.includes(el)) refs.current.push(el) }
}

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const ref = useReveal()

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const prev = () => setSelected(i => (i - 1 + GALLERY.length) % GALLERY.length)
  const next = () => setSelected(i => (i + 1) % GALLERY.length)

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="sec-head reveal" ref={ref}>
          <div className="sec-head__left">
            <p className="sec-eyebrow">06 — Visual Tour</p>
            <h2 className="sec-title">Campus<br /><em>Gallery</em></h2>
          </div>
          <a href="https://www.gcee.ac.in/irttmedia.php" target="_blank" rel="noreferrer" className="sec-link">
            Full Gallery
          </a>
        </div>

        {/* Masonry grid */}
        <div className="gallery-grid">
          {GALLERY.map((img, i) => (
            <div
              key={i}
              className={`gallery-item reveal ${i < 1 ? 'gallery-item--hero' : i < 3 ? 'gallery-item--tall' : ''}`}
              ref={ref}
              style={{ transitionDelay: `${(i % 5) * 0.06}s` }}
              onClick={() => setSelected(i)}
            >
              <img src={img.src} alt={img.caption} loading="lazy" />
              <div className="gallery-item__overlay">
                <span className="gallery-item__cap mono">{img.caption}</span>
                <span className="gallery-item__icon">⊕</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="lightbox__close" onClick={() => setSelected(null)}>✕</button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={e => { e.stopPropagation(); prev() }}>‹</button>
          <div className="lightbox__content" onClick={e => e.stopPropagation()}>
            <img src={GALLERY[selected].src} alt={GALLERY[selected].caption} />
            <p className="mono lightbox__cap">{GALLERY[selected].caption}</p>
            <p className="mono lightbox__counter">{selected + 1} / {GALLERY.length}</p>
          </div>
          <button className="lightbox__nav lightbox__nav--next" onClick={e => { e.stopPropagation(); next() }}>›</button>
        </div>
      )}
    </section>
  )
}
