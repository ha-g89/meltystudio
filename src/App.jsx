import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import kawaiiBeár from './assets/kawaii_bear_face_oval.svg'
import logoMelty from './assets/logoMelty.png'
import meltyStudio1  from './assets/meltystudio1.jpeg'
import meltyStudio2  from './assets/meltystudio2.jpeg'
import meltyStudio3  from './assets/meltystudio3.jpeg'
import meltyStudio4  from './assets/meltystudio4.jpeg'
import meltyStudio6  from './assets/meltystudio6.jpeg'
import meltyStudio7  from './assets/meltystudio7.jpeg'
import meltyStudio8  from './assets/meltystudio8.jpeg'
import meltyStudio9  from './assets/meltystudio9.jpeg'
import meltyStudio10 from './assets/meltystudio10.jpeg'
import meltyStudio11 from './assets/meltystudio11.jpeg'
import meltyStudio14 from './assets/meltystudio14.jpeg'
import meltyStudio15 from './assets/meltystudio15.jpeg'
import meltyStudio16 from './assets/meltystudio16.jpeg'
import meltyStudio17 from './assets/meltystudio17.jpeg'
import meltyStudio18 from './assets/meltystudio18.jpeg'
import meltyStudio19 from './assets/meltystudio19.jpeg'
import meltyStudio20 from './assets/meltystudio20.jpeg'
import studioGif from './assets/meltystudio2video.gif'
import './App.css'

const galleryPhotos = [
  meltyStudio1, meltyStudio4, meltyStudio7, meltyStudio8,
  meltyStudio9, meltyStudio10, meltyStudio11,
  meltyStudio14, meltyStudio15, meltyStudio16,
  meltyStudio17, meltyStudio18, meltyStudio19,
  meltyStudio6, meltyStudio3,
]

/* ── Scroll-reveal ──
   Elk element met data-reveal (of elk kind van een data-reveal-group) komt
   in beeld zodra het de viewport binnenscrolt. Elementen die tegelijk
   verschijnen krijgen een oplopende vertraging, zodat ze na elkaar landen. */
function useScrollReveal() {
  useLayoutEffect(() => {
    document.querySelectorAll('[data-reveal-group]').forEach(group => {
      Array.from(group.children).forEach(child => {
        if (!child.hasAttribute('data-reveal')) {
          child.setAttribute('data-reveal', group.dataset.revealGroup || 'up')
        }
      })
    })

    const observer = new IntersectionObserver((entries) => {
      let order = 0
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.style.setProperty('--d', `${Math.min(order++, 8) * 70}ms`)
        entry.target.setAttribute('data-in', '')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -10% 0px' })

    document.querySelectorAll('[data-reveal]:not([data-in])').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/* ── Getekende iconen in één lijnstijl ── */
const ICONS = {
  sparkle:  <path d="M12 4c.6 4 2 7 8 8-6 1-7.4 4-8 8-.6-4-2-7-8-8 6-1 7.4-4 8-8z" />,
  leaf:     <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7" />,
  bear:     <><circle cx="6.5" cy="7" r="2.5" /><circle cx="17.5" cy="7" r="2.5" /><circle cx="12" cy="13" r="7" /><path d="M9.5 12h.01M14.5 12h.01M10.5 15.5c1 .8 2 .8 3 0" /></>,
  gift:     <><rect x="4" y="11" width="16" height="9" rx="2" /><path d="M3 7.5h18V11H3zM12 7.5V20M12 7.5c-1.5-3.5-5-3.5-5-1.5s3 1.5 5 1.5c2 0 5 .5 5-1.5s-3.5-2-5 1.5z" /></>,
  flame:    <path d="M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z" />,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M8 3v4M16 3v4" /></>,
  clock:    <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  tag:      <><path d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8z" /><circle cx="8.5" cy="8.5" r="1" /></>,
  instagram:<><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M16.5 7.5h.01" /></>,
  heart:    <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  mail:     <><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M4 8l8 6 8-6" /></>,
}

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}


/* ── Scroll Bear ── */
function ScrollBear() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? scrolled / total : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Bear walks from 5% to 90% down the screen */
  const top = 5 + progress * 85

  return (
    <div className="scroll-bear" style={{ top: `${top}vh` }} aria-hidden="true">
      <div className="bear-body">
        <img src={kawaiiBeár} alt="" className="bear-icon" />
      </div>
      <div className="bear-trail" style={{ height: `${top}vh` }} />
    </div>
  )
}

/* ── Gallery lightbox: morphs from the clicked photo's own position to fullscreen ── */
function GalleryLightbox({ src, alt, originRect, onClose }) {
  const [phase, setPhase] = useState('start') // start -> open -> closing
  const closeTimer = useRef(null)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setPhase('open'))
    const onKey = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      clearTimeout(closeTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleClose() {
    setPhase('closing')
    closeTimer.current = setTimeout(onClose, 380)
  }

  let targetH = Math.min(window.innerHeight * 0.85, 700)
  let targetW = targetH * 0.75
  if (targetW > window.innerWidth * 0.9) {
    targetW = window.innerWidth * 0.9
    targetH = targetW / 0.75
  }
  const targetTop = (window.innerHeight - targetH) / 2
  const targetLeft = (window.innerWidth - targetW) / 2

  const frameStyle = phase === 'start'
    ? {
        top: originRect.top,
        left: originRect.left,
        width: originRect.width,
        height: originRect.height,
        borderRadius: '50%',
        opacity: 1,
      }
    : {
        top: targetTop,
        left: targetLeft,
        width: targetW,
        height: targetH,
        borderRadius: '20px',
        opacity: phase === 'closing' ? 0 : 1,
        transform: phase === 'closing' ? 'scale(0.9)' : 'scale(1)',
      }

  return createPortal(
    <div className={`gallery-lightbox-backdrop${phase === 'open' ? ' visible' : ''}`} onClick={handleClose}>
      <div className="gallery-lightbox-frame" style={frameStyle} onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} />
      </div>
      <button className="lightbox-close" onClick={handleClose} aria-label="Sluiten">✕</button>
    </div>,
    document.body
  )
}

/* ── Round photo gallery ── */
const INITIAL_COUNT = 8

function PhotoGrid({ photos }) {
  const [showAll, setShowAll] = useState(false)
  const [lightbox, setLightbox] = useState(null)

  function openPhoto(e, src, alt) {
    setLightbox({ src, alt, originRect: e.currentTarget.getBoundingClientRect() })
  }

  return (
    <div className="pol-gallery">
      <div className="pol-grid" data-reveal-group="pop">
        {photos.map((src, i) => {
          const isExtra = i >= INITIAL_COUNT
          return (
            <div
              key={i}
              className={`pol-card${isExtra && !showAll ? ' pol-hidden' : ''}`}
              onClick={(e) => openPhoto(e, src, `Melty Studio foto ${i + 1}`)}
            >
              <img src={src} alt={`Melty Studio foto ${i + 1}`} />
            </div>
          )
        })}
      </div>

      {!showAll && photos.length > INITIAL_COUNT && (
        <div className="pol-loadmore" data-reveal="up">
          <button className="btn btn-outline" onClick={() => setShowAll(true)}>
            Meer foto's laden
          </button>
        </div>
      )}

      {lightbox && (
        <GalleryLightbox
          src={lightbox.src}
          alt={lightbox.alt}
          originRect={lightbox.originRect}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}

/* ── FAQ item ── */
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item${open ? ' faq-open' : ''}`}>
      <button
        className="faq-question"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <span className="faq-icon" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div className="faq-answer" aria-hidden={!open}>
        <div className="faq-answer-inner">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  )
}

/* ── Workshop card ── */
function WorkshopCard({ title, date, duration, price, description, spots, accentColor }) {
  return (
    <article className="workshop-card" style={{ '--card-accent': accentColor }}>
      <div className="workshop-top">
        <span className="workshop-emoji"><Icon name="flame" /></span>
        <span className="workshop-badge">{spots} plekken vrij</span>
      </div>
      <div className="workshop-body">
        <h3>{title}</h3>
        <p className="workshop-desc">{description}</p>
        <ul className="workshop-meta">
          <li><Icon name="calendar" /> {date}</li>
          <li><Icon name="clock" /> {duration}</li>
          <li><Icon name="tag" /> vanaf €{price}</li>
        </ul>
        <button className="btn btn-workshop">Inschrijven</button>
      </div>
    </article>
  )
}

/* ── Product card ── */
function ProductCard({ name, price, scent, photo, pos, alt }) {
  const [liked, setLiked] = useState(false)
  return (
    <article className="product-card">
      <div className="product-img">
        <img src={photo} alt={alt} style={{ objectPosition: pos }} loading="lazy" />
        <button
          className={`like-btn${liked ? ' liked' : ''}`}
          onClick={() => setLiked(v => !v)}
          aria-label={liked ? 'Verwijder uit favorieten' : 'Voeg toe aan favorieten'}
          aria-pressed={liked}
        >
          <Icon name="heart" />
        </button>
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="scent">{scent}</p>
        <div className="product-footer">
          <span className="price">€{price}</span>
          <button className="btn btn-cart">In winkelwagen</button>
        </div>
      </div>
    </article>
  )
}

/* ── Foto's bij de Instagram-sectie ── */
const instaPhotos = [
  { src: meltyStudio2,  pos: 'center 50%', alt: 'Bak vol pastelkleurige kaarsdecoraties' },
  { src: meltyStudio7,  pos: 'center 70%', alt: 'Taartjeskaars met beertje op roze achtergrond' },
  { src: meltyStudio6,  pos: 'center 45%', alt: 'Cijferkaarsen versierd met roze bloemen en strikjes' },
  { src: meltyStudio11, pos: 'center 69%', alt: 'Taartkaars met beertje en ballonnen in mint' },
  { src: meltyStudio4,  pos: 'center 89%', alt: 'Drie wafelkaarsen met diertjes en bloemen' },
]

/* ════════════════════════════
   Main App
   ════════════════════════════ */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  useScrollReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const workshops = [
    {
      title: 'Soja Kaarsen Basis',
      date: '3 mei 2026',
      duration: '2,5 uur',
      price: '55',
      description: 'Maak je eigen soja kaarsen met de geur van jouw keuze. Perfect voor beginners!',
      spots: 6,
      accentColor: 'var(--butter)',
    },
    {
      title: 'Botanische Kaarsen',
      date: '17 mei 2026',
      duration: '3 uur',
      price: '65',
      description: 'Leer bloemen en kruiden in kaarsen verwerken voor een magisch, sfeervol resultaat.',
      spots: 4,
      accentColor: 'var(--lilac)',
    },
    {
      title: 'Seizoenskaarsen',
      date: '7 juni 2026',
      duration: '3 uur',
      price: '70',
      description: 'Maak kaarsen geïnspireerd op de seizoenen, met unieke kleuren en geuren.',
      spots: 8,
      accentColor: 'var(--mint)',
    },
  ]

  const products = [
    { name: 'Zomerbries',     price: '18,50', scent: 'Citroen & Lavendel',   photo: meltyStudio4,  pos: 'center 89%', alt: 'Wafelkaarsen met diertjes op blauwe achtergrond' },
    { name: 'Vanilla Dream',  price: '18,50', scent: 'Vanille & Amber',      photo: meltyStudio9,  pos: 'center 56%', alt: 'Crèmekleurige kaars met beertje en koekje' },
    { name: 'Roze Pioen',     price: '22,00', scent: 'Roos & Witte Musk',    photo: meltyStudio10, pos: 'center 66%', alt: 'Taartjeskaars met beertje tussen roze rozen' },
    { name: 'Wilde Honing',   price: '20,00', scent: 'Honing & Eucalyptus',  photo: meltyStudio1,  pos: 'center 90%', alt: 'Taartkaars met kuikentje op gele achtergrond' },
    { name: 'Oceaan Rust',    price: '18,50', scent: 'Zeezout & Munt',       photo: meltyStudio11, pos: 'center 69%', alt: 'Taartkaars met beertje en ballonnen in mint' },
    { name: 'Gezellig Thuis', price: '24,00', scent: 'Kaneel & Sinaasappel', photo: meltyStudio8,  pos: 'center 60%', alt: 'Sneeuwpopkaars naast een glazen kerstboompje' },
  ]

  const faqs = [
    {
      question: 'Zijn jullie kaarsen geschikt voor mensen met gevoeligheid voor geuren?',
      answer: 'Onze kaarsen zijn gemaakt van 100% soja was en bevatten geen synthetische parfums. We gebruiken uitsluitend zuivere etherische oliën. Bij ernstige geurovergevoeligheid raden we aan om eerst een kleine kaars te proberen of contact met ons op te nemen.',
    },
    {
      question: 'Hoe lang brandt een Melty Studio kaars gemiddeld?',
      answer: 'Onze standaard kaarsen (200 ml) branden gemiddeld 40–50 uur bij correct gebruik. Tip: laat de was de eerste keer volledig vloeibaar worden om een gelijkmatig oppervlak te behouden.',
    },
    {
      question: 'Kan ik mijn eigen geur kiezen bij een workshop?',
      answer: 'Ja! Tijdens onze workshops kun je kiezen uit meer dan 30 etherische oliën en geurblendes. Onze workshopleider helpt je de perfecte combinatie te maken voor jouw kaars.',
    },
    {
      question: 'Verzenden jullie ook naar buiten Nederland?',
      answer: 'We verzenden momenteel naar heel Nederland en België. Voor andere landen — stuur ons een berichtje via het contactformulier en we kijken wat er mogelijk is.',
    },
    {
      question: 'Hoe snel ontvang ik mijn bestelling?',
      answer: 'Bestellingen geplaatst vóór 14:00 op werkdagen worden dezelfde dag verzonden en zijn doorgaans binnen 1–3 werkdagen bij jou thuis.',
    },
    {
      question: 'Zijn de workshops geschikt voor kinderen?',
      answer: 'Onze workshops zijn bedoeld voor deelnemers van 16 jaar en ouder vanwege het werken met hete was. Voor verjaardagsfeestjes of speciale gelegenheden met jongeren kunnen we een aangepast programma aanbieden — neem contact op voor meer informatie.',
    },
  ]

  function handleNewsletterSubmit(e) {
    e.preventDefault()
    setEmailSent(true)
  }

  return (
    <div className="app">
      <ScrollBear />

      {/* ── Navbar ── */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Hoofdnavigatie">
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={logoMelty} alt="Melty Studio" className="nav-logo" />
        </div>

        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          <a href="#about"     onClick={() => setMenuOpen(false)}>Over ons</a>
          <a href="#gallery"   onClick={() => setMenuOpen(false)}>Galerij</a>
          <a href="#workshops" onClick={() => setMenuOpen(false)}>Workshops</a>
          <a href="#shop"      onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#faq"       onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#contact"   onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="#shop" className="btn btn-nav" onClick={() => setMenuOpen(false)}>Winkel</a>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-photo-side hero-photo-left">
            <div className="hero-photo-frame">
              <img src={meltyStudio1} alt="Melty Studio kaars — verjaardagstaart met kawaii kuiken" />
            </div>
          </div>

          <div className="hero-text-center">
            <span className="hero-badge"><Icon name="sparkle" /> Handgemaakt met liefde</span>
            <h1>
              Verlicht jouw wereld met{' '}
              <em>Melty Studio</em>
            </h1>
            <p>
              Ambachtelijke soja kaarsen en inspirerende workshops —
              voor een gezellig thuis en een creatieve middag vol warmte.
            </p>
            <div className="hero-cta">
              <a href="#shop"      className="btn btn-primary">Ontdek de shop</a>
              <a href="#workshops" className="btn btn-secondary">Workshops bekijken</a>
            </div>

            <ul className="hero-features">
              <li className="hero-feature"><Icon name="leaf" /> 100% soja was</li>
              <li className="hero-feature"><Icon name="bear" /> Kawaii ontwerp</li>
              <li className="hero-feature"><Icon name="gift" /> Cadeau-klaar</li>
              <li className="hero-feature"><Icon name="flame" /> Handgemaakt</li>
            </ul>
          </div>

          <div className="hero-photo-side hero-photo-right">
            <div className="hero-photo-frame">
              <img src={meltyStudio20} alt="Melty Studio beertjes-kaarsjes in glazen potjes" />
            </div>
          </div>
        </div>

      </section>

      <div className="drip drip-blush on-cream" aria-hidden="true" />

      {/* ── About ── */}
      <section className="about" id="about">
        <div className="about-content">
          <div className="about-text" data-reveal-group="up">
            <span className="section-badge">Over ons</span>
            <h2>Gemaakt met passie, gebrand voor jou</h2>
            <p>
              Bij Melty Studio geloven we dat een goed brandende kaars een kamer
              kan transformeren. Elk kaarsje wordt met de hand gegoten van 100%
              soja was.
              <br /><br />
              Ons atelier bruist van creativiteit — en die creativiteit delen we
              graag met jou tijdens onze gezellige, kleine workshops.
            </p>
            <div className="about-highlight">
              <span className="about-highlight-icon"><Icon name="leaf" /></span>
              <div className="about-highlight-text">
                <span className="about-highlight-num">100%</span>
                <span className="about-highlight-label">Soja was</span>
              </div>
            </div>
          </div>

          <div className="about-visual" data-reveal="pop">
            {/* Decoratieve achtergrond blob */}
            <div className="about-blob" />

            {/* Verste achterste foto */}
            <div className="about-photo about-photo-far-back">
              <img src={meltyStudio4} alt="Melty Studio atelier" />
              <span className="about-photo-label">Ambachtelijk</span>
            </div>

            {/* Middelste foto */}
            <div className="about-photo about-photo-mid">
              <img src={meltyStudio9} alt="Melty Studio kaars" />
              <span className="about-photo-label">Handgemaakt</span>
            </div>

            {/* Voorste foto — gekanteld rechts */}
            <div className="about-photo about-photo-front">
              <img src={studioGif} alt="Melty Studio in actie" />
              <span className="about-photo-label">Made with love by Nga Nguyen</span>
            </div>

            <div className="about-bubble bubble-1" aria-hidden="true"><Icon name="heart" /></div>
            <div className="about-bubble bubble-2" aria-hidden="true"><Icon name="sparkle" /></div>
          </div>
        </div>
      </section>

      <div className="drip drip-cream on-blush" aria-hidden="true" />

      {/* ── Gallery ── */}
      <section className="gallery" id="gallery">
        <div className="section-content">
          <div className="section-header" data-reveal-group="up">
            <span className="section-badge">Galerij</span>
            <h2>Een kijkje in ons atelier</h2>
            <p>Van gieten tot glinsteren — dit is hoe onze kaarsen tot leven komen.</p>
          </div>
          <PhotoGrid photos={galleryPhotos} />
        </div>
      </section>

      <div className="drip drip-blush on-cream" aria-hidden="true" />

      {/* ── Workshops ── */}
      <section className="workshops" id="workshops">
        <div className="section-content">
          <div className="section-header" data-reveal-group="up">
            <span className="section-badge">Workshops</span>
            <h2>Maak je eigen kaarsjes</h2>
            <p>Kom een middag creatief zijn in ons gezellige atelier. Voor beginners én gevorderden!</p>
          </div>

          <div className="workshops-grid" data-reveal-group="up">
            {workshops.map((w, i) => (
              <WorkshopCard key={i} {...w} />
            ))}
          </div>

          <div className="workshops-cta" data-reveal="up">
            <p>Op zoek naar een privé workshop of teambuilding?</p>
            <a href="#contact" className="btn btn-outline">Neem contact op</a>
          </div>
        </div>
      </section>

      <div className="drip drip-cream on-blush" aria-hidden="true" />

      {/* ── Instagram ── */}
      <section className="video-section" id="video">
        <div className="section-content">
          <div className="section-header" data-reveal-group="up">
            <span className="section-badge">Instagram</span>
            <h2>Volg ons op Instagram</h2>
            <p>
              Bekijk onze laatste posts, sfeerbeelden en verhalen op Instagram.
              Wil je meer van Melty Studio zien? Kom gezellig langs!
            </p>
          </div>

          <div className="insta-strip" data-reveal-group="pop">
            {instaPhotos.map((p, i) => (
              <a
                key={i}
                className="insta-tile"
                href="https://www.instagram.com/meltystudio.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={p.src} alt={p.alt} style={{ objectPosition: p.pos }} loading="lazy" />
              </a>
            ))}
          </div>

          <div className="insta-cta" data-reveal="up">
            <a
              href="https://www.instagram.com/meltystudio.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Icon name="instagram" />
              Volg @meltystudio.nl
            </a>
          </div>
        </div>
      </section>

      <div className="drip drip-blush on-cream" aria-hidden="true" />

      {/* ── Shop ── */}
      <section className="shop" id="shop">
        <div className="section-content">
          <div className="section-header" data-reveal-group="up">
            <span className="section-badge">Shop</span>
            <h2>Onze collectie</h2>
            <p>Handgegoten soja kaarsen — elk kaarsje een uniek verhaal.</p>
          </div>

          <div className="products-grid" data-reveal-group="up">
            {products.map((p, i) => (
              <ProductCard key={i} {...p} />
            ))}
          </div>

          <div className="shop-cta" data-reveal="up">
            <a href="#" className="btn btn-primary">Bekijk alle producten</a>
          </div>
        </div>
      </section>

      <div className="drip drip-cream on-blush" aria-hidden="true" />

      {/* ── FAQ ── */}
      <section className="faq" id="faq">
        <div className="section-content">
          <div className="section-header" data-reveal-group="up">
            <span className="section-badge">FAQ</span>
            <h2>Veelgestelde vragen</h2>
            <p>Alles wat je wil weten over onze kaarsen, workshops en bezorging.</p>
          </div>

          <div className="faq-list" data-reveal-group="up">
            {faqs.map((f, i) => (
              <FaqItem key={i} question={f.question} answer={f.answer} />
            ))}
          </div>
        </div>
      </section>

      <div className="drip drip-blush on-cream" aria-hidden="true" />

      {/* ── Newsletter ── */}
      <section className="newsletter" id="contact">
        <div className="newsletter-content" data-reveal="pop">
          <span className="newsletter-emoji"><Icon name="mail" /></span>
          <h2>Blijf op de hoogte</h2>
          <p className="newsletter-sub">
            Ontvang als eerste nieuws over nieuwe geuren, workshops en exclusieve aanbiedingen.
          </p>

          {emailSent ? (
            <p className="newsletter-thanks" role="status">Bedankt! Je bent aangemeld.</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input type="email" placeholder="jouw@email.nl" required aria-label="E-mailadres" />
              <button type="submit" className="newsletter-submit">Aanmelden</button>
            </form>
          )}

          <p className="newsletter-note">Geen spam. Uitschrijven kan altijd.</p>
        </div>
      </section>

      <div className="drip drip-cream on-cocoa" aria-hidden="true" />

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-content" data-reveal-group="up">
          <div className="footer-brand">
            <img src={logoMelty} alt="Melty Studio — handmade candles" className="footer-logo" />
            <p>Handgemaakte kaarsen vol liefde, gemaakt in ons eigen atelier.</p>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Navigatie</span>
            <a href="#about">Over ons</a>
            <a href="#gallery">Galerij</a>
            <a href="#workshops">Workshops</a>
            <a href="#shop">Shop</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Volg ons</span>
            <a href="https://www.instagram.com/meltystudio.nl/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#">Pinterest</a>
            <a href="#">Facebook</a>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Info</span>
            <a href="#">Verzending &amp; retour</a>
            <a href="#">Privacybeleid</a>
            <a href="#">Algemene voorwaarden</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Melty Studio — Gemaakt met ♥ in Nederland</p>
        </div>
      </footer>
    </div>
  )
}
