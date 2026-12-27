import { useState } from 'react'
import { Link } from 'react-router-dom'
import CallbackModal from './CallbackModal'
import {
  AdvocateMasterHeader,
  ExpandableItems,
  ReadMoreText,
} from './ServiceReadMore'
import {
  reraComplianceServices,
  reraFilingForms,
} from '../data/dueDiligenceAndReraData'
import {
  ArrowL,
  ArrowR,
  BuildingIcon,
  CheckCircleGreen,
  ChevronDown,
  GavelIcon,
  ShieldIcon,
  WhatsAppIcon,
} from './Icons'

const RERA_GUIDE_TABS = [
  { id: 'filing', label: 'Form M & Form N Filing' },
  { id: 'process', label: '4-Step RERA Process' },
  { id: 'docs', label: 'Documents & Reliefs' },
]

const RERA_PROCESS_STEPS = [
  {
    num: '1',
    title: 'Agreement & Project Audit',
    desc: 'We review your registered Agreement for Sale, allotment letter, payment receipts, and MahaRERA registration timeline.',
  },
  {
    num: '2',
    title: 'Statutory Legal Notice',
    desc: 'Issue a formal RERA notice demanding possession interest, refund, or defect rectification within statutory deadlines.',
  },
  {
    num: '3',
    title: 'Form M / Form N Drafting',
    desc: 'Precision online and physical filing before the MahaRERA Authority (Form M) or Adjudicating Officer (Form N).',
  },
  {
    num: '4',
    title: 'Hearings & Order Execution',
    desc: 'Complete representation through MahaRERA hearings, interest calculation, and recovery warrant execution against the builder.',
  },
]

const RERA_DOCS_LIST = [
  'Registered Agreement for Sale / Allotment Letter',
  'Payment receipts, bank loan disbursement & ledger',
  'Builder brochures, emails & WhatsApp commitments',
  'Possession demand letters or Occupancy Certificate status',
  'Photos / inspection notes for structural defects or seepage',
  'Copy of Legal Notice sent to the developer (if any)',
]

const RERA_RELIEFS_LIST = [
  'Full principal refund with statutory interest & compensation',
  'Monthly delay interest until actual lawful possession',
  'Free rectification of structural defects within 30 days',
  'Refund for RERA carpet area shortfall after measurement',
  'Direction for Housing Society formation & Conveyance Deed',
  'Stay against illegal cancellation or arbitrary hidden charges',
]

export default function ReraComplianceView({ area }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [openGrounds, setOpenGrounds] = useState(['01'])
  const [activeTab, setActiveTab] = useState('filing')

  const toggleGround = (num) => {
    setOpenGrounds((prev) =>
      prev.includes(num) ? prev.filter((g) => g !== num) : [...prev, num]
    )
  }

  const reraWhatsAppUrl = `https://wa.me/917499768417?text=${encodeURIComponent(
    'Hello Adv. Vivek Wankhade, I need legal assistance regarding a MahaRERA complaint / compliance matter.'
  )}`

  return (
    <>
      <CallbackModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="RERA Compliance"
        title="Request a MahaRERA Callback"
        subtitle="Share your project or flat issue — sends directly to Adv. Vivek Wankhade on WhatsApp"
        buttonText="Send RERA Inquiry on WhatsApp"
      />

      {/* 1. CLEAN VISUAL HERO */}
      <section className="dd-hero dd-hero-clean">
        <img
          src="/gallery-courthouse.jpg"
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
          <div className="pill-badge pill-badge-dark">MahaRERA Legal Counsel</div>
          <h1>
            MahaRERA <span className="hi">Compliance &amp; Complaint</span> Representation
          </h1>
          <p className="dd-hero-desc">
            <ReadMoreText
              limit={135}
              text={`${area.desc} Adv. Vivek Wankhade represents homebuyers and developers before the MahaRERA Authority and Adjudicating Officer across Pune & Maharashtra.`}
            />
          </p>
          <div className="dd-hero-chips">
            <span className="dd-hero-chip">
              <GavelIcon size={15} /> Form M &amp; Form N Filings
            </span>
            <span className="dd-hero-chip">
              <BuildingIcon size={15} /> Possession Delay &amp; Refund
            </span>
            <span className="dd-hero-chip">
              <ShieldIcon size={15} /> Builder &amp; Homebuyer Advisory
            </span>
          </div>
          <div className="dd-hero-cta-row">
            <button
              type="button"
              className="btn-orange-rect"
              onClick={() => setModalOpen(true)}
            >
              Fill Callback Form <ArrowR size={15} />
            </button>
            <a
              href={reraWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white"
            >
              <WhatsAppIcon size={17} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. MASTER MAHARERA BREAKDOWN CARD */}
      <section className="sec sec-tint">
        <div className="container">
          <div className="txt-c">
            <div className="pill-badge">MahaRERA Services</div>
            <h2 className="sec-heading">
              9 Key <span className="hi">RERA Legal Grounds</span> &amp; Remedies
            </h2>
            <p className="sec-sub">
              Tap any ground below to inspect statutory rights, or tap Read More to view all 9 grounds
            </p>
          </div>

          <div className="dd-master-card">
            <AdvocateMasterHeader
              icon={<BuildingIcon size={24} />}
              title="MahaRERA Dispute & Compliance Desk"
              desc="Structured legal remedies for possession delays, defects, carpet area mismatch, and conveyance deed issues."
              pills={[
                { icon: <CheckCircleGreen size={14} />, label: '9 Statutory Grounds Covered' },
                { icon: <GavelIcon size={14} />, label: 'Form M & Form N Representation' },
              ]}
            />

            <div className="dd-master-body-full">
              <div className="dd-breakdown-col">
                <div className="dd-breakdown-top-bar">
                  <h4 className="dd-breakdown-heading" style={{ marginBottom: 0 }}>
                    MahaRERA Legal Grounds
                  </h4>
                  <button
                    type="button"
                    className="dd-expand-all-btn"
                    onClick={() =>
                      setOpenGrounds(
                        openGrounds.length === reraComplianceServices.length
                          ? ['01']
                          : reraComplianceServices.map((r) => r.num)
                      )
                    }
                  >
                    {openGrounds.length === reraComplianceServices.length ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>

                <ExpandableItems
                  items={reraComplianceServices}
                  initialCount={4}
                  itemNoun="legal grounds"
                  className="dd-acc-stack"
                  renderItem={(item) => {
                    const isOpen = openGrounds.includes(item.num)
                    return (
                      <div className={`dd-acc-item ${isOpen ? 'is-open' : ''}`} key={item.num}>
                        <button
                          type="button"
                          className="dd-acc-trigger"
                          onClick={() => toggleGround(item.num)}
                          aria-expanded={isOpen}
                        >
                          <span className="dd-acc-title-wrap">
                            <span className="dd-group-num">{item.num}</span>
                            <span className="dd-acc-name">{item.title}</span>
                          </span>
                          <span className="dd-acc-right">
                            <span className="dd-acc-count">{item.section}</span>
                            <ChevronDown size={16} rotated={isOpen} />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="dd-acc-body">
                            <ul className="rera-points">
                              {item.points.map((pt, idx) => (
                                <li key={idx}>
                                  <CheckCircleGreen size={15} />
                                  <ReadMoreText text={pt} limit={120} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )
                  }}
                />
              </div>

              <div className="dd-master-cta-bar">
                <div className="dd-master-cta-copy">
                  <strong>Facing builder delay, defects, or society handover issues?</strong>
                  <span>Request a quick Agreement for Sale review and MahaRERA filing strategy with Adv. Vivek Wankhade.</span>
                </div>
                <div className="dd-master-cta-actions">
                  <button
                    type="button"
                    className="btn-orange-pill"
                    onClick={() => setModalOpen(true)}
                  >
                    Fill Callback Form <ArrowR size={14} />
                  </button>
                  <a
                    href={reraWhatsAppUrl}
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

      {/* 3. UNIFIED TABBED RERA FILING GUIDE */}
      <section className="sec">
        <div className="container">
          <div className="txt-c">
            <div className="pill-badge">How We Work</div>
            <h2 className="sec-heading">
              Our <span className="hi">MahaRERA Filing &amp; Process</span>
            </h2>
            <p className="sec-sub">
              Switch tabs to view Form M vs Form N jurisdiction, our 4-step process, or documents needed
            </p>
          </div>

          <div className="sp-tabs" role="tablist" aria-label="MahaRERA Guide">
            {RERA_GUIDE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={`sp-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="sp-tab-panel" role="tabpanel">
            {activeTab === 'filing' && (
              <div className="dd-two-col">
                {reraFilingForms.map((f) => (
                  <div className="rera-mini-form-box" key={f.form}>
                    <div className="rera-mini-form-head">
                      <span className="rera-mini-badge">{f.form}</span>
                      <strong>{f.authority}</strong>
                    </div>
                    <p><ReadMoreText text={f.desc} limit={110} /></p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'process' && (
              <>
                <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
                  <span>Swipe process steps</span> <ArrowR size={12} />
                </div>
                <div className="prac-process-grid">
                  {RERA_PROCESS_STEPS.map((step) => (
                    <div className="prac-process-card" key={step.num}>
                      <div className="prac-process-num">{step.num}</div>
                      <h3>{step.title}</h3>
                      <p><ReadMoreText text={step.desc} limit={85} /></p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'docs' && (
              <div className="dd-docs-receive-grid" style={{ marginBottom: 0 }}>
                <div className="dd-list-card">
                  <h3>Documents Needed</h3>
                  <p className="dd-list-sub">Keep these records ready for your initial MahaRERA review:</p>
                  <ExpandableItems
                    items={RERA_DOCS_LIST}
                    initialCount={3}
                    itemNoun="documents"
                    className="dd-single-list"
                    renderItem={(doc) => (
                      <div className="dd-check-item" key={doc}>
                        <CheckCircleGreen size={16} />
                        <span>{doc}</span>
                      </div>
                    )}
                  />
                </div>

                <div className="dd-list-card dd-list-card-accent">
                  <h3>Reliefs We Seek</h3>
                  <p className="dd-list-sub">Statutory remedies pursued before the Authority &amp; AO:</p>
                  <ExpandableItems
                    items={RERA_RELIEFS_LIST}
                    initialCount={3}
                    itemNoun="reliefs"
                    className="dd-single-list"
                    renderItem={(rel) => (
                      <div className="dd-check-item" key={rel}>
                        <CheckCircleGreen size={16} />
                        <span>{rel}</span>
                      </div>
                    )}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
