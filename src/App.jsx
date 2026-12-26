import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom'
import SEO from './components/SEO'
import ErrorBoundary from './components/ErrorBoundary'
import LegalChatbot from './components/LegalChatbot'
import { validateConsultationForm, buildWhatsAppConsultationUrl } from './utils/validation'
import { homeSEO, practiceSEO, getPracticeStructuredData } from './data/seoMetadata'
import {
  practiceAreas,
  statsItems,
  dueDiligenceCities,
  highlightMetrics,
  whyChooseCards,
  propertyFeatureCards,
  processStepsHome,
  comparisonRows,
  legalArticles,
  faqItems,
} from './data/practiceData'
import {
  PhoneIcon,
  MailIcon,
  MapIcon,
  GavelIcon,
  ShieldIcon,
  BriefcaseIcon,
  AwardIcon,
  SmileIcon,
  CheckSquareIcon,
  CheckCircleGreen,
  CrossCircleRed,
  ChevronDown,
  ArrowR,
  ArrowL,
  BoltIcon,
  WhatsAppIcon,
  PracticeIcon,
  ScalesIcon,
} from './components/Icons'
import './index.css'

/* ===== SCROLL REVEAL HOOK ===== */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv'))
    if (els.length === 0) return

    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('vis'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -30px 0px', threshold: 0.05 }
    )

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 20) {
        el.classList.add('vis')
      } else {
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])
}

/* ===== NAVBAR COMPONENT ===== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      if (isHome) {
        const ids = ['home', 'why-us', 'about', 'services', 'process', 'blog', 'faqs', 'contact']
        for (let i = ids.length - 1; i >= 0; i--) {
          const el = document.getElementById(ids[i])
          if (el && el.getBoundingClientRect().top <= 140) {
            setActiveSection(ids[i])
            break
          }
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleLink = (id) => {
    setMobileOpen(false)
    if (!isHome) {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'blog', label: 'Insights' },
    { id: 'faqs', label: "FAQ's" },
  ]

  return (
    <header className={`nav ${scrolled ? 'stuck' : ''}`}>
      <div className="nav-inner">
        <Link
          to="/"
          className="nav-brand"
          onClick={() => {
            setMobileOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img src="/logo.png" alt="Legal Home Solutions - Adv. Viveak Wankhade Logo" className="nb-logo-img" />
          <div className="nb-txt">
            <span className="nb-brand-row">
              <span className="nb-blue">Adv. Viveak</span> <span className="nb-orange">Wankhade</span>
            </span>
            <span className="nb-sub">LEGAL HOME SOLUTIONS &bull; PUNE</span>
          </div>
        </Link>

        <nav id="primary-navigation" className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={isHome && activeSection === l.id ? 'on' : ''}
              onClick={(e) => {
                e.preventDefault()
                handleLink(l.id)
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-cta-mobile"
            onClick={(e) => {
              e.preventDefault()
              handleLink('contact')
            }}
          >
            Contact Us
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-cta-btn"
            onClick={() => handleLink('contact')}
          >
            Contact Us
          </button>
          <button
            type="button"
            className={`mob-tog ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-controls="primary-navigation"
            aria-expanded={mobileOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div
          className="mob-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}

/* ===== FOOTER COMPONENT ===== */
function Footer() {
  const navigate = useNavigate()
  const goSection = (id) => {
    navigate('/')
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
  }

  return (
    <footer className="ft">
      <div className="ft-inner">
        <div className="ft-brand">
          <div className="ft-logo-wrap">
            <img src="/logo.png" alt="Legal Home Solutions - Adv. Viveak Wankhade Logo" className="ft-logo-img" />
            <div>
              <div className="ft-brand-title">
                Adv. Viveak <span className="ft-orange">Wankhade</span>
              </div>
              <div className="ft-brand-sub">L E G A L &nbsp; H O M E &nbsp; S O L U T I O N S</div>
            </div>
          </div>
          <p>
            Practising Advocate at District &amp; Session Court, Pune. Property Due Diligence, MahaRERA &amp; Litigation across India.
          </p>
        </div>

        <div className="ft-col">
          <h4>Quick Links</h4>
          <ul>
            {[
              ['home', 'Home'],
              ['about', 'About Us'],
              ['services', 'Services'],
              ['why-us', 'Why Us'],
              ['faqs', "FAQ's"],
            ].map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goSection(id)
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ft-col">
          <h4>Contact Information</h4>
          <ul className="ft-contact-list">
            <li>
              <span className="ft-contact-lbl">Phone:</span>{' '}
              <a href="tel:+917499768417" className="ft-orange-link">+91 74997 68417</a>
            </li>
            <li>
              <span className="ft-contact-lbl">Email:</span>{' '}
              <a href="mailto:adv.viveakwankhade@gmail.com" className="ft-orange-link">adv.viveakwankhade@gmail.com</a>
            </li>
            <li className="ft-addr">
              District &amp; Session Court, Shivajinagar, Pune 411005
            </li>
          </ul>
        </div>
      </div>

      <div className="ft-bar">
        <p>
          Copyright &copy; 2026 Adv. Viveak Wankhade &mdash; Legal Home Solutions. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

/* ===== MOBILE READ MORE WRAPPER ===== */
function MobileReadMore({ children, label = 'Read More', lessLabel = 'Read Less' }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className={`mrm-wrap ${expanded ? 'is-expanded' : ''}`}>
      <div className="mrm-content">{children}</div>
      <button
        type="button"
        className="mrm-toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <span>{expanded ? lessLabel : label}</span>
        <ChevronDown size={15} rotated={expanded} />
      </button>
    </div>
  )
}

function StatIcon({ type }) {
  switch (type) {
    case 'briefcase':
      return <BriefcaseIcon size={24} />
    case 'award':
      return <AwardIcon size={24} />
    case 'smile':
      return <SmileIcon size={24} />
    case 'mapPin':
      return <MapIcon size={24} />
    default:
      return <ScalesIcon size={24} />
  }
}

/* ===== HOME PAGE ===== */
function HomePage() {
  const [showDisc, setShowDisc] = useState(true)
  const [openFaq, setOpenFaq] = useState(0)
  const [formErrors, setFormErrors] = useState({})
  const [formStatus, setFormStatus] = useState('')
  const discBtnRef = useRef(null)
  useReveal()

  useEffect(() => {
    if (!showDisc) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    discBtnRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [showDisc])

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const { valid, errors, cleaned } = validateConsultationForm({
      name: form.elements.name?.value,
      phone: form.elements.phone?.value,
      email: form.elements.email?.value,
      service: form.elements.service?.value,
      message: form.elements.message?.value,
    })

    if (!valid) {
      setFormErrors(errors)
      setFormStatus('')
      return
    }

    setFormErrors({})
    const url = buildWhatsAppConsultationUrl(cleaned)
    window.open(url, '_blank', 'noopener,noreferrer')
    setFormStatus('Opening WhatsApp with your consultation inquiry...')
    form.reset()
  }

  return (
    <>
      <SEO
        title={homeSEO.title}
        description={homeSEO.description}
        canonicalPath={homeSEO.canonicalPath}
        keywords={homeSEO.keywords}
        structuredData={homeSEO.structuredData}
      />

      {/* BCI DISCLAIMER MODAL */}
      {showDisc && (
        <div className="disc-overlay" role="dialog" aria-modal="true" aria-labelledby="disc-heading">
          <div className="disc-box">
            <div className="d-logo">
              <img src="/logo.png" alt="Legal Home Solutions Logo" className="d-logo-img" />
            </div>
            <div className="pill-badge" style={{ marginBottom: 12 }}>Bar Council of India Notice</div>
            <h2 id="disc-heading">Disclaimer</h2>
            <div className="d-body">
              <p style={{ marginBottom: 10 }}>
                As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. By clicking &ldquo;I Agree&rdquo;, the user acknowledges:
              </p>
              <ol>
                <li>There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from Adv. Viveak Wankhade to solicit any work.</li>
                <li>The user wishes to gain more information about the advocate for his/her own use.</li>
                <li>The information is provided to the user only on his/her specific request.</li>
                <li>This website is solely for informational purposes and should not be interpreted as soliciting or advertisement.</li>
              </ol>
            </div>
            <button ref={discBtnRef} type="button" className="d-btn" onClick={() => setShowDisc(false)}>
              I Agree &amp; Continue
            </button>
          </div>
        </div>
      )}

      {/* 1. HERO SECTION (MATCHING REFERENCE IMAGE 8) */}
      <section className="hero" id="home">
        <div className="hero-bg">
          <img
            src="/hero-banner.jpg"
            alt="Indian Judiciary High Court and District Court Representation - Advocate Viveak Wankhade Pune"
            fetchPriority="high"
            loading="eager"
          />
        </div>
        <div className="hero-inner">
          <div className="hero-badge">
            <BoltIcon size={13} />
            <span>HIGH COURT &amp; DISTRICT COURT ADVOCATE &bull; LEGAL HOME SOLUTIONS</span>
          </div>

          <h1 className="hero-title">
            Advocate <br />
            <span className="hi">Viveak Wankhade</span>
          </h1>

          <p className="hero-sub">
            Strategic Defense &bull; Property Due Diligence &bull; Cyber Crime &bull; Commercial Litigation &bull; Civil &amp; Criminal Representation at District &amp; Session Court, Pune.
          </p>

          <div className="hero-btns">
            <a
              href="#contact"
              className="btn-orange-rect"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Book Consultation
            </a>
            <a
              href="#services"
              className="btn-outline-white"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Explore Practice Areas
            </a>
          </div>

          <div className="hero-trust-row">
            <span className="hero-trust-chip">
              <span className="dot" /> District &amp; Session Court, Pune
            </span>
            <span className="hero-trust-chip">
              <span className="dot" /> 10+ Years Legal Experience
            </span>
            <span className="hero-trust-chip">
              <span className="dot" /> All-India Property Due Diligence
            </span>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN STATS BAR WITH DASHED ORANGE DIVIDERS (MATCHING IMAGE 5 TOP) */}
      <section className="stats-strip" aria-label="Key achievements">
        <div className="stats-container">
          {statsItems.map((item, idx) => (
            <div className="stat-item rv" key={idx}>
              <div className="stat-icon-box">
                <StatIcon type={item.icon} />
              </div>
              <div className="stat-text">
                <div className="stat-num">{item.num}</div>
                <div className="stat-lbl">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE US & PROPERTY SPECIALISATION ASYMMETRIC GRID (MATCHING IMAGE 5 BOTTOM) */}
      <section className="sec" id="why-us">
        <div className="container">
          <div className="why-asym-grid">
            <div className="why-left rv">
              <div className="pill-badge">Why Choose Us</div>
              <h2 className="sec-heading-left">
                Strategic Legal Counsel for <span className="hi">Your Rights &amp; Assets</span>
              </h2>
              <MobileReadMore label="Read More About Our Practice" lessLabel="Show Less">
                <p className="why-intro">
                  Our practice at Legal Home Solutions is built on thorough research, meticulous verification, and unwavering courtroom advocacy. Whether you are protecting a property investment or defending your legal rights, we deliver clarity and strong representation.
                </p>

                <div className="why-visual-card">
                  <img src="/about-image.jpg" alt="District and Session Court Legal Representation" loading="lazy" />
                  <div className="why-visual-caption">
                    <ShieldIcon size={16} />
                    <span>Adv. Viveak Wankhade &bull; District &amp; Session Court, Pune</span>
                  </div>
                </div>

                <div className="why-stacked-cards">
                  {whyChooseCards.map((c) => (
                    <div className="why-outline-card" key={c.title}>
                      <div className="why-check-ic">
                        <CheckSquareIcon size={20} />
                      </div>
                      <div>
                        <h3>{c.title}</h3>
                        <p>{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </MobileReadMore>
            </div>

            <div className="why-right-wrap rv">
              <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
                <span>Swipe highlights</span> <ArrowR size={12} />
              </div>
              <div className="why-right-grid">
                {propertyFeatureCards.map((card) => (
                  <div className="why-feature-card" key={card.title}>
                    <div className="why-feature-thumb">
                      <img src={card.img} alt={card.title} loading="lazy" />
                      <div className="navy-sq-icon">
                        <PracticeIcon iconKey={card.icon} size={20} />
                      </div>
                    </div>
                    <div className="why-feature-body">
                      <h3>{card.title}</h3>
                      <p>{card.desc}</p>
                    </div>
                  </div>
                ))}

                <div className="why-dark-cta-card">
                  <div className="why-cta-badge">Direct Legal Help</div>
                  <h3>Ready to Get Started?</h3>
                  <p>Talk to Adv. Viveak Wankhade today for a strategic legal consultation.</p>
                  <a href="tel:+917499768417" className="btn-orange-pill-full">
                    <PhoneIcon size={16} /> Call: +91 74997 68417
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* All-India Coverage Automatic Scroller */}
          <div className="loc-wrap rv" id="property">
            <div className="loc-header">
              <span className="loc-line" />
              <h3>Due Diligence &mdash; <span className="hi">All India</span></h3>
              <span className="loc-line" />
            </div>
            <div className="cities-marquee" aria-label="All-India Property Due Diligence Cities">
              <div className="cities-track">
                {[...dueDiligenceCities, ...dueDiligenceCities].map((c, idx) => (
                  <div className="lc" key={`${c}-${idx}`}>
                    <MapIcon size={14} />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT ADV. VIVEAK WANKHADE SECTION */}
      <section className="sec sec-tint" id="about">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">About Us</div>
            <h2 className="sec-heading">
              Meet <span className="hi">Adv. Viveak Wankhade</span>
            </h2>
            <p className="sec-sub">
              A trusted name in legal practice at the District and Session Court, Pune
            </p>
          </div>

          <div className="abt-grid">
            <div className="abt-img rv">
              <div className="abt-img-frame">
                <img
                  src="/image.png"
                  alt="Advocate Viveak Wankhade - District and Session Court, Pune"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="yr-badge">
                <div className="yr-n">10+</div>
                <div className="yr-t">Years Exp.</div>
              </div>
            </div>

            <div className="abt-body rv">
              <div className="abt-role">Advocate &mdash; District &amp; Session Court, Pune</div>
              <h3>Dedicated Advocacy &amp; Precision Legal Solutions</h3>
              <MobileReadMore label="Read Full Profile" lessLabel="Show Less">
                <p>
                  Adv. Viveak Wankhade is a distinguished legal practitioner based in Pune, specializing in property law, civil litigation, criminal defence, and cyber crime matters. With years of dedicated service at the District and Session Court, Pune, he has built a reputation for meticulous case preparation and unwavering commitment to his clients.
                </p>
                <p>
                  His practice encompasses comprehensive legal services with particular expertise in RERA compliance, property verification, due diligence, and cyber security law. Adv. Wankhade combines deep legal knowledge with practical understanding of property and IT law across major Indian cities.
                </p>
                <div className="abt-chips">
                  {['Property Law', 'RERA Compliance', 'Cyber Crime', 'Criminal Defence', 'Civil Litigation', 'Due Diligence'].map((chip) => (
                    <span className="abt-chip" key={chip}>
                      <ShieldIcon size={15} />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </MobileReadMore>
              <div className="abt-btn-row">
                <a
                  href="#contact"
                  className="btn-orange-pill"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Schedule Consultation
                </a>
                <a
                  href="https://wa.me/917499768417?text=Hello%20Adv.%20Viveak%20Wankhade%2C%20I%20would%20like%20to%20book%20a%20legal%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy-outline"
                >
                  <WhatsAppIcon size={17} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES / PRACTICE AREAS GRID (MATCHING IMAGE 4) */}
      <section className="sec" id="services">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">Services</div>
            <h2 className="sec-heading">
              Comprehensive <span className="hi">Legal Services</span> Solutions
            </h2>
            <p className="sec-sub">
              Expert legal solutions tailored to protect your rights, property investments, and interests
            </p>
          </div>

          <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
            <span>Swipe services</span> <ArrowR size={12} />
          </div>

          <div className="svc-grid-3">
            {practiceAreas.map((pa, i) => (
              <Link
                to={`/practice/${pa.id}`}
                className="svc-card rv"
                key={pa.id}
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <div className="svc-card-icon">
                  <PracticeIcon iconKey={pa.iconKey} size={22} />
                </div>
                <div className="svc-card-body">
                  <h3>{pa.title}</h3>
                  <p>{pa.tagline}</p>
                  <span className="svc-more">
                    Learn More <ArrowR size={14} />
                  </span>
                </div>
              </Link>
            ))}

            <a
              href="#contact"
              className="svc-card svc-card-cta rv"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <div className="svc-card-icon svc-card-icon-orange">
                <PhoneIcon size={22} />
              </div>
              <div className="svc-card-body">
                <h3>24/7 Urgent Legal Advisory</h3>
                <p>Immediate guidance for bail applications, stay orders, legal notices, and emergency matters.</p>
                <span className="svc-more">
                  Book Consultation <ArrowR size={14} />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 6. HIGHLIGHTS DARK BAR (OUR COMMITMENT) */}
      <section className="highlights-bar" id="gallery">
        <div className="hl-bg-img">
          <img src="/hero-law-bg.jpg" alt="Legal Commitment Background" loading="lazy" />
        </div>
        <div className="container hl-inner">
          <div className="hl-header-row">
            <div className="pill-badge pill-badge-dark">Our Commitment</div>
            <div className="mobile-swipe-hint mobile-swipe-hint-dark" aria-hidden="true">
              <span>Swipe</span> <ArrowR size={12} />
            </div>
          </div>
          <div className="hl-grid">
            {highlightMetrics.map((m, i) => (
              <div className="hl-item rv" key={i}>
                <div className="hl-top">
                  <div className="hl-icon-badge">
                    {m.icon === 'award' ? <AwardIcon size={20} /> : m.icon === 'phone' ? <PhoneIcon size={20} /> : <ShieldIcon size={20} />}
                  </div>
                  <div className="hl-num">{m.num}</div>
                </div>
                <div className="hl-title">{m.title}</div>
                <div className="hl-desc">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SIMPLIFIED PROCESS SECTION (MATCHING IMAGE 7) */}
      <section className="process-dark-sec" id="process">
        <div className="process-bg-img">
          <img src="/gallery-courthouse.jpg" alt="Courthouse Legal Process Background" loading="lazy" />
        </div>
        <div className="container process-grid">
          <div className="process-left rv">
            <div className="pill-badge pill-badge-dark">Simplified Process</div>
            <h2 className="process-heading">
              Simple <span className="hi">Steps</span> to Legal <span className="hi">Resolution</span>
            </h2>

            <div className="process-steps-list">
              {processStepsHome.map((step, idx) => (
                <div className="process-step-row" key={step.num}>
                  <div className="process-num-col">
                    <div className="process-num-box">{step.num}</div>
                    {idx < processStepsHome.length - 1 && <div className="process-dash-line" />}
                  </div>
                  <div className="process-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="process-right rv">
            <div className="process-photo-card">
              <img
                src="/hero-law-bg.jpg"
                alt="Legal Consultation & Case Strategy - Adv. Viveak Wankhade"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPARISON TABLE SECTION (MATCHING IMAGE 2 + MOBILE CARDS) */}
      <section className="sec" id="comparison">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">Comparison</div>
            <h2 className="sec-heading">
              Why <span className="hi">Adv. Viveak Wankhade</span> Stands Out
            </h2>
            <p className="sec-sub">
              Don&apos;t settle for unverified advice when your property, liberty, and rights are on the line.
            </p>
          </div>

          <div className="cmp-table-wrap rv">
            <table className="cmp-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="cmp-highlight-th">Adv. Viveak Wankhade (Legal Home Solutions)</th>
                  <th>Local Agents / Unverified Brokers</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="cmp-feature">{row.feature}</td>
                    <td className="cmp-ours">
                      <span className="cmp-cell-flex">
                        <CheckCircleGreen size={18} />
                        <span>{row.ours}</span>
                      </span>
                    </td>
                    <td className="cmp-others">
                      <span className="cmp-cell-flex">
                        <CrossCircleRed size={18} />
                        <span>{row.others}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile-Friendly Horizontal Comparison Cards */}
          <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
            <span>Swipe to compare</span> <ArrowR size={12} />
          </div>
          <div className="cmp-mobile-cards rv">
            {comparisonRows.map((row) => (
              <div className="cmp-m-card" key={row.feature}>
                <div className="cmp-m-title">{row.feature}</div>
                <div className="cmp-m-row cmp-m-ours">
                  <CheckCircleGreen size={18} />
                  <div>
                    <span className="cmp-m-tag">Adv. Viveak Wankhade</span>
                    <p>{row.ours}</p>
                  </div>
                </div>
                <div className="cmp-m-row cmp-m-others">
                  <CrossCircleRed size={18} />
                  <div>
                    <span className="cmp-m-tag">Local Agents / Brokers</span>
                    <p>{row.others}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LEGAL INSIGHTS / BLOG SECTION */}
      <section className="sec sec-tint" id="blog">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">Insights</div>
            <h2 className="sec-heading">
              Legal <span className="hi">Articles &amp; Updates</span>
            </h2>
            <p className="sec-sub">
              Stay informed with expert Indian legal insights &amp; statutory act updates
            </p>
          </div>

          <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
            <span>Swipe articles</span> <ArrowR size={12} />
          </div>

          <div className="blog-grid">
            {legalArticles.map((art, i) => (
              <a
                href={art.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bl-card rv"
                key={i}
              >
                <div className="bl-img">
                  <img src={art.img} alt={art.title} loading="lazy" />
                  <span className="bl-cat-badge">{art.cat}</span>
                </div>
                <div className="bl-body">
                  <div className="bl-dt">{art.date}</div>
                  <h3>{art.title}</h3>
                  <p>{art.desc}</p>
                  <span className="bl-lk">
                    Read Official Article <ArrowR size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS SECTION (MATCHING IMAGE 1) */}
      <section className="sec" id="faqs">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">FAQs</div>
            <h2 className="sec-heading">
              <span className="hi">Frequently</span> Asked Questions
            </h2>
            <p className="sec-sub">
              Clear answers to common questions about property verification, MahaRERA, litigation, and consultations
            </p>
          </div>

          <div className="faq-list rv">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={idx}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="faq-chevron">
                      <ChevronDown size={19} rotated={isOpen} />
                    </span>
                  </button>
                  <div className="faq-panel">
                    <div className="faq-panel-inner">{item.a}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 11. CONTACT SECTION (MATCHING IMAGE 6) */}
      <section className="contact-dark-sec" id="contact">
        <div className="contact-bg-img">
          <img src="/gallery-contract.jpg" alt="Consult Real Estate and Litigation Advocates" loading="lazy" />
        </div>
        <div className="container contact-inner">
          <div className="txt-c rv">
            <div className="pill-badge pill-badge-dark">Contact Us</div>
            <h2 className="contact-heading">
              Consult <span className="hi">Adv. Viveak Wankhade</span> Today
            </h2>
            <p className="contact-sub">
              Schedule a consultation for property due diligence, MahaRERA, civil, criminal, cyber crime, or legal drafting
            </p>
          </div>

          <form className="contact-form-box rv" onSubmit={handleWhatsAppSubmit} noValidate>
            <div className="cf-group">
              <input
                type="text"
                id="cf-name"
                name="name"
                placeholder="Full Name"
                aria-label="Full Name"
                aria-invalid={Boolean(formErrors.name)}
                required
              />
              {formErrors.name && <div className="cf-err" role="alert">{formErrors.name}</div>}
            </div>

            <div className="cf-row-2">
              <div className="cf-group">
                <input
                  type="email"
                  id="cf-email"
                  name="email"
                  placeholder="Email Address (Optional)"
                  aria-label="Email Address"
                  aria-invalid={Boolean(formErrors.email)}
                />
                {formErrors.email && <div className="cf-err" role="alert">{formErrors.email}</div>}
              </div>
              <div className="cf-group">
                <input
                  type="tel"
                  id="cf-phone"
                  name="phone"
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  aria-invalid={Boolean(formErrors.phone)}
                  required
                />
                {formErrors.phone && <div className="cf-err" role="alert">{formErrors.phone}</div>}
              </div>
            </div>

            <div className="cf-group">
              <select id="cf-service" name="service" aria-label="Legal Service Area">
                <option value="">Select Legal Service Area</option>
                {practiceAreas.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="cf-group">
              <textarea
                id="cf-message"
                name="message"
                placeholder="Describe your legal query or property requirement..."
                aria-label="Describe Your Query"
                aria-invalid={Boolean(formErrors.message)}
                rows="4"
                required
              />
              {formErrors.message && <div className="cf-err" role="alert">{formErrors.message}</div>}
            </div>

            <button type="submit" className="cf-submit-btn">
              <WhatsAppIcon size={18} /> Send Inquiry via WhatsApp
            </button>
            {formStatus && <div className="cf-status" role="status">{formStatus}</div>}
          </form>

          {/* Direct Contact Info Strip */}
          <div className="contact-info-strip rv">
            <a href="tel:+917499768417" className="ci-pill">
              <span className="ci-ic"><PhoneIcon size={16} /></span>
              <div>
                <div className="ci-lbl">Phone</div>
                <div className="ci-val">+91 74997 68417</div>
              </div>
            </a>
            <a href="mailto:adv.viveakwankhade@gmail.com" className="ci-pill">
              <span className="ci-ic"><MailIcon size={16} /></span>
              <div>
                <div className="ci-lbl">Email</div>
                <div className="ci-val">adv.viveakwankhade@gmail.com</div>
              </div>
            </a>
            <div className="ci-pill">
              <span className="ci-ic"><MapIcon size={16} /></span>
              <div>
                <div className="ci-lbl">Office</div>
                <div className="ci-val">District &amp; Session Court, Pune</div>
              </div>
            </div>
            <div className="ci-pill">
              <span className="ci-ic"><GavelIcon size={16} /></span>
              <div>
                <div className="ci-lbl">Courts</div>
                <div className="ci-val">District &bull; Session &bull; MahaRERA</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ===== PRACTICE AREA PAGE ===== */
function PracticePage() {
  const { id } = useParams()
  const area = practiceAreas.find((p) => p.id === id)
  useReveal()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!area) {
    return (
      <div className="not-found-wrap">
        <SEO title="Practice Area Not Found | Adv. Viveak Wankhade" noIndex={true} />
        <div className="pill-badge">Not Found</div>
        <h2>Practice Area Not Found</h2>
        <p>The practice area you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/" className="btn-orange-pill">Go Home</Link>
      </div>
    )
  }

  const meta = practiceSEO[id] || {
    title: `${area.title} | Adv. Viveak Wankhade | Pune Advocate`,
    description: area.desc,
    canonicalPath: `/practice/${id}`,
    keywords: `${area.title}, Advocate Pune, Lawyer Pune, Legal Counsel Maharashtra`,
  }
  const structuredData = getPracticeStructuredData(id, area.title, area.desc)
  const relatedAreas = practiceAreas.filter((p) => p.id !== id).slice(0, 3)

  return (
    <>
      <SEO
        title={meta.title}
        description={meta.description}
        canonicalPath={meta.canonicalPath}
        keywords={meta.keywords}
        structuredData={structuredData}
      />

      {/* 1. HERO BANNER */}
      <section className="prac-hero">
        <div className="prac-hero-inner">
          <Link to="/" className="ph-back">
            <ArrowL size={14} /> Back to Home
          </Link>
          <div className="pill-badge pill-badge-dark" style={{ marginBottom: 16 }}>
            {area.tagline}
          </div>
          <h1>
            {area.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="hi">{area.title.split(' ').slice(-1)}</span>
          </h1>
          <p className="ph-desc">{area.desc}</p>
          <div className="ph-btns">
            <a
              href={`https://wa.me/917499768417?text=${encodeURIComponent(
                `Hello Adv. Viveak Wankhade, I need consultation regarding ${area.title}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-orange-rect"
            >
              Book Consultation
            </a>
            <a href="tel:+917499768417" className="btn-outline-white">
              Call +91 74997 68417
            </a>
          </div>
        </div>
      </section>

      {/* 2. CORE PILLARS */}
      <section className="sec">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">Our Approach</div>
            <h2 className="sec-heading">
              Trusted <span className="hi">{area.title}</span> Experts
            </h2>
            <p className="sec-sub">{area.tagline}</p>
          </div>
          <div className="prac-pillars-grid rv">
            {area.pillars.map((p, i) => (
              <div className="prac-pillar-card" key={i}>
                <div className="navy-sq-icon" style={{ margin: '0 auto 18px' }}>
                  <CheckSquareIcon size={22} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KEY SERVICES GRID */}
      <section className="sec sec-tint">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">Services</div>
            <h2 className="sec-heading">
              Key <span className="hi">Services</span>
            </h2>
            <p className="sec-sub">Comprehensive legal solutions in {area.title.toLowerCase()}</p>
          </div>
          <div className="svc-grid-3">
            {area.keyServices.map((ks, i) => (
              <div className="svc-card rv" key={i}>
                <div className="svc-card-icon">
                  <PracticeIcon iconKey={area.iconKey} size={22} />
                </div>
                <div className="svc-card-body">
                  <h3>{ks.title}</h3>
                  <p>{ks.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DETAILED CONTENT SECTIONS */}
      <section className="sec">
        <div className="prac-detail-inner">
          <MobileReadMore label="Read Full Legal Details" lessLabel="Show Less">
            {area.sections.map((s, i) => (
              <div className="prac-detail-block rv" key={i}>
                <div className="prac-detail-num">0{i + 1}</div>
                <h2>{s.heading}</h2>
                {s.text && <p>{s.text}</p>}
                {s.list && (
                  <div className="prac-detail-list">
                    {s.list.map((item, j) => (
                      <div className="prac-detail-list-item" key={j}>
                        <CheckCircleGreen size={16} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </MobileReadMore>
        </div>
      </section>

      {/* 5. PROCESS STEPS */}
      <section className="sec sec-tint">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">How We Work</div>
            <h2 className="sec-heading">
              Our <span className="hi">Process</span>
            </h2>
            <p className="sec-sub">A structured approach to handling your {area.title.toLowerCase()} matter</p>
          </div>
          <div className="prac-process-grid">
            {area.processSteps.map((step, i) => (
              <div className="prac-process-card rv" key={i}>
                <div className="prac-process-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RELATED PRACTICE AREAS */}
      <section className="sec">
        <div className="container">
          <div className="txt-c rv">
            <div className="pill-badge">Explore More</div>
            <h2 className="sec-heading">
              Related <span className="hi">Practice Areas</span>
            </h2>
            <p className="sec-sub">Other areas of legal expertise offered by Adv. Viveak Wankhade</p>
          </div>
          <div className="svc-grid-3">
            {relatedAreas.map((ra) => (
              <Link to={`/practice/${ra.id}`} className="svc-card rv" key={ra.id}>
                <div className="svc-card-icon">
                  <PracticeIcon iconKey={ra.iconKey} size={22} />
                </div>
                <div className="svc-card-body">
                  <h3>{ra.title}</h3>
                  <p>{ra.tagline}</p>
                  <span className="svc-more">
                    Learn More <ArrowR size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FULL CTA SECTION */}
      <section className="prac-cta-full">
        <div className="prac-cta-full-inner rv">
          <div className="pill-badge pill-badge-dark" style={{ marginBottom: 14 }}>Get Started</div>
          <h2>
            Need Legal Assistance with <span className="hi">{area.title}</span>?
          </h2>
          <p>
            Schedule a consultation with Adv. Viveak Wankhade for expert legal advice and representation.
          </p>
          <div className="prac-cta-btns">
            <a href="tel:+917499768417" className="btn-orange-rect">
              Call +91 74997 68417
            </a>
            <a
              href={`https://wa.me/917499768417?text=${encodeURIComponent(
                `Hello Adv. Viveak Wankhade, I need consultation regarding ${area.title}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-pill"
            >
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

/* ===== 404 NOT FOUND PAGE ===== */
function NotFoundPage() {
  return (
    <section className="not-found-wrap">
      <SEO title="404: Page Not Found | Adv. Viveak Wankhade" noIndex={true} />
      <div className="pill-badge">Error 404</div>
      <h2>
        Page <span className="hi">Not Found</span>
      </h2>
      <p>
        The requested legal page or resource could not be found. Please return to the homepage or explore our legal practice areas.
      </p>
      <Link to="/" className="btn-orange-pill">Return to Home</Link>
    </section>
  )
}

/* ===== APP ROOT ===== */
function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/practice/:id" element={<PracticePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <LegalChatbot />
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
