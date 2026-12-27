import { useState } from 'react'
import { Link } from 'react-router-dom'
import CallbackModal from './CallbackModal'
import {
  AdvocateMasterHeader,
  ExpandableItems,
  ReadMoreText,
} from './ServiceReadMore'
import {
  ArrowL,
  ArrowR,
  CheckCircleGreen,
  ChevronDown,
  GavelIcon,
  PhoneIcon,
  PracticeIcon,
  ShieldIcon,
  WhatsAppIcon,
} from './Icons'

const HERO_BG_BY_ID = {
  'civil-litigation': '/gallery-courthouse.jpg',
  'criminal-defence': '/gallery-courthouse.jpg',
  'family-law': '/about-image.jpg',
  'cyber-crime': '/hero-law-bg.jpg',
  'documentation': '/gallery-contract.jpg',
  'company-society-formation': '/gallery-contract.jpg',
}

export default function PracticeShowcaseView({ area }) {
  const [openExtra, setOpenExtra] = useState(null)
  const [activeBottomTab, setActiveBottomTab] = useState('process')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalService, setModalService] = useState(area.title)

  const openFormFor = (label) => {
    setModalService(label)
    setModalOpen(true)
  }

  const areaWhatsAppUrl = `https://wa.me/917499768417?text=${encodeURIComponent(
    `Hello Adv. Vivek Wankhade, I would like legal assistance for *${area.title}*. Please guide me on the next steps.`
  )}`

  const heroBg = HERO_BG_BY_ID[area.id] || '/gallery-courthouse.jpg'
  const listSection = area.sections.find((s) => Array.isArray(s.list))
  const textSections = area.sections.filter((s) => s.text)
  const isThreeCol = area.keyServices.length === 3

  return (
    <>
      <CallbackModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={modalService}
        title={`Request ${area.title} Callback`}
        subtitle="Fill your details below — opens directly on WhatsApp with Adv. Vivek Wankhade"
        buttonText="Send Inquiry via WhatsApp"
      />

      {/* 1. CLEAN VISUAL HERO */}
      <section className="dd-hero dd-hero-clean">
        <img
          src={heroBg}
          alt=""
          className="dd-hero-bg-img"
          aria-hidden="true"
        />
        <div className="container dd-hero-clean-inner">
          <div className="dd-back-row">
            <Link to="/" className="ph-back">
              <ArrowL size={14} /> Back to Home
            </Link>
          </div>
          <div className="pill-badge pill-badge-dark">{area.tagline}</div>
          <h1>
            {area.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="hi">{area.title.split(' ').slice(-1)}</span>
          </h1>
          <p className="dd-hero-desc">
            <ReadMoreText text={area.desc} limit={135} />
          </p>
          <div className="dd-hero-chips">
            <span className="dd-hero-chip">
              <GavelIcon size={15} /> District &amp; Session Court, Pune
            </span>
            <span className="dd-hero-chip">
              <ShieldIcon size={15} /> Adv. Vivek Wankhade
            </span>
            <span className="dd-hero-chip">
              <PhoneIcon size={15} /> 24/7 Urgent Consultation
            </span>
          </div>
          <div className="dd-hero-cta-row">
            <button
              type="button"
              className="btn-orange-rect"
              onClick={() => openFormFor(area.title)}
            >
              Fill Callback Form <ArrowR size={15} />
            </button>
            <a
              href={areaWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white"
            >
              <WhatsAppIcon size={17} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. MASTER SERVICE BREAKDOWN CARD */}
      <section className="sec sec-tint">
        <div className="container">
          <div className="txt-c">
            <div className="pill-badge">Practice Breakdown</div>
            <h2 className="sec-heading">
              Explore Our <span className="hi">{area.title}</span> Services
            </h2>
            <p className="sec-sub">{area.tagline}</p>
          </div>

          <div className="dd-master-card">
            <AdvocateMasterHeader
              icon={<PracticeIcon iconKey={area.iconKey} size={24} />}
              title={area.title}
              desc={area.desc}
              pills={[
                { icon: <ShieldIcon size={14} />, label: 'Advocate-Led Strategy' },
                { icon: <CheckCircleGreen size={14} />, label: 'Confidential Case Review' },
              ]}
            />

            <div className="dd-master-body-full">
              <div className="dd-breakdown-col">
                <div className="dd-check-group">
                  <div className="dd-group-title">
                    <span className="dd-group-num">01</span>
                    <span>CORE SERVICES</span>
                  </div>
                  <div className={`sp-core-grid ${isThreeCol ? 'sp-core-grid-3' : 'sp-core-grid-2'}`}>
                    {area.keyServices.map((ks, i) => (
                      <div className="sp-core-card" key={ks.title}>
                        <div className="sp-core-top">
                          <span className="sp-core-badge">0{i + 1}</span>
                          <CheckCircleGreen size={16} />
                        </div>
                        <h5>{ks.title}</h5>
                        <p><ReadMoreText text={ks.desc} limit={85} /></p>
                      </div>
                    ))}
                  </div>
                </div>

                {listSection && (
                  <div className="dd-check-group">
                    <div className="dd-group-title">
                      <span className="dd-group-num">02</span>
                      <span>{listSection.heading.toUpperCase()}</span>
                    </div>
                    <ExpandableItems
                      items={listSection.list}
                      initialCount={4}
                      itemNoun="areas"
                      className="dd-check-grid"
                      renderItem={(item) => (
                        <div className="dd-check-item" key={item}>
                          <CheckCircleGreen size={16} />
                          <span>{item}</span>
                        </div>
                      )}
                    />
                  </div>
                )}

                {textSections.length > 0 && (
                  <div className="dd-acc-stack" style={{ marginTop: 18 }}>
                    {textSections.map((sec, idx) => {
                      const isOpen = openExtra === sec.heading
                      return (
                        <div className={`dd-acc-item ${isOpen ? 'is-open' : ''}`} key={sec.heading}>
                          <button
                            type="button"
                            className="dd-acc-trigger"
                            onClick={() => setOpenExtra(isOpen ? null : sec.heading)}
                            aria-expanded={isOpen}
                          >
                            <span className="dd-acc-title-wrap">
                              <span className="dd-group-num">0{idx + 3}</span>
                              <span className="dd-acc-name">{sec.heading}</span>
                            </span>
                            <span className="dd-acc-right">
                              <span className="dd-acc-count">{isOpen ? 'Hide' : 'Read More'}</span>
                              <ChevronDown size={16} rotated={isOpen} />
                            </span>
                          </button>
                          {isOpen && (
                            <div className="dd-acc-body">
                              <p className="dd-para" style={{ marginBottom: 0 }}>
                                <ReadMoreText text={sec.text} limit={160} />
                              </p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="dd-master-cta-bar">
                <div className="dd-master-cta-copy">
                  <strong>Need strategic legal help with {area.title}?</strong>
                  <span>Discuss your documents, notices, or court matter directly with Adv. Vivek Wankhade.</span>
                </div>
                <div className="dd-master-cta-actions">
                  <button
                    type="button"
                    className="btn-orange-pill"
                    onClick={() => openFormFor(area.title)}
                  >
                    Fill Callback Form <ArrowR size={14} />
                  </button>
                  <a
                    href={areaWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy-outline"
                  >
                    <WhatsAppIcon size={16} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UNIFIED TABBED LEGAL PROCESS / WHY CHOOSE US */}
      <section className="sec">
        <div className="container">
          <div className="txt-c">
            <div className="pill-badge">How We Work</div>
            <h2 className="sec-heading">
              Our <span className="hi">Legal Approach &amp; Process</span>
            </h2>
            <p className="sec-sub">
              Switch tabs to view our step-by-step legal workflow or key strengths in {area.title.toLowerCase()}
            </p>
          </div>

          <div className="sp-tabs" role="tablist" aria-label="Legal Process and Approach">
            <button
              type="button"
              role="tab"
              aria-selected={activeBottomTab === 'process'}
              className={`sp-tab-btn ${activeBottomTab === 'process' ? 'is-active' : ''}`}
              onClick={() => setActiveBottomTab('process')}
            >
              4-Step Legal Process
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeBottomTab === 'pillars'}
              className={`sp-tab-btn ${activeBottomTab === 'pillars' ? 'is-active' : ''}`}
              onClick={() => setActiveBottomTab('pillars')}
            >
              Why Choose Us
            </button>
          </div>

          <div className="sp-tab-panel" role="tabpanel">
            <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
              <span>Swipe cards</span> <ArrowR size={12} />
            </div>
            {activeBottomTab === 'process' ? (
              <div className="prac-process-grid">
                {area.processSteps.map((step, i) => (
                  <div className="prac-process-card" key={i}>
                    <div className="prac-process-num">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p><ReadMoreText text={step.desc} limit={85} /></p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="prac-pillars-grid">
                {area.pillars.map((p, i) => (
                  <div className="prac-pillar-card" key={i}>
                    <div className="navy-sq-icon" style={{ margin: '0 auto 14px' }}>
                      <ShieldIcon size={22} />
                    </div>
                    <h3>{p.title}</h3>
                    <p><ReadMoreText text={p.desc} limit={95} /></p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
