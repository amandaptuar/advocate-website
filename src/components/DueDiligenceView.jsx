import { useState } from 'react'
import { Link } from 'react-router-dom'
import CallbackModal from './CallbackModal'
import {
  AdvocateMasterHeader,
  ExpandableItems,
  ReadMoreText,
} from './ServiceReadMore'
import {
  dueDiligenceBreakdown,
  titleSearchBenefits,
  titleVerificationRisks,
  titleScopeChecks,
  propertyTypeTailoring,
  titleProcessSteps,
  documentsRequiredList,
  whatYouReceiveList,
  targetAudienceList,
  puneServiceZones,
} from '../data/dueDiligenceAndReraData'
import {
  ArrowL,
  ArrowR,
  CheckCircleGreen,
  ChevronDown,
  DocIcon,
  MapIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from './Icons'

const GUIDE_TABS = [
  { id: 'overview', label: 'Overview & Risks' },
  { id: 'scope', label: 'Scope & Pune Zones' },
  { id: 'types', label: 'Property Types' },
  { id: 'docs', label: 'Documents & Deliverables' },
  { id: 'process', label: '6-Step Process' },
]

export default function DueDiligenceView({ area }) {
  const [openGroups, setOpenGroups] = useState(['01'])
  const [activeTab, setActiveTab] = useState('overview')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalService, setModalService] = useState(area.title)

  const toggleGroup = (num) => {
    setOpenGroups((prev) =>
      prev.includes(num) ? prev.filter((g) => g !== num) : [...prev, num]
    )
  }

  const openFormFor = (serviceLabel) => {
    setModalService(serviceLabel)
    setModalOpen(true)
  }

  const ddWhatsAppUrl = `https://wa.me/917499768417?text=${encodeURIComponent(
    'Hello Adv. Vivek Wankhade, I would like to request a Property Title Search & Due Diligence Report. Please share next steps.'
  )}`

  return (
    <>
      <CallbackModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={modalService}
        title="Request Property Due Diligence Callback"
        subtitle="Fill your details below — opens directly on WhatsApp with Adv. Vivek Wankhade"
        buttonText="Send Inquiry via WhatsApp"
      />

      {/* 1. CLEAN VISUAL HERO */}
      <section className="dd-hero dd-hero-clean">
        <img
          src="/gallery-contract.jpg"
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
          <div className="pill-badge pill-badge-dark">Your Legal Consultant</div>
          <h1>
            Property Title Search &amp; Verification in{' '}
            <span className="hi">Pune and Pimpri-Chinchwad</span>
          </h1>
          <p className="dd-hero-desc">
            <ReadMoreText
              limit={135}
              text="Verify seller title, 7/12 extracts, encumbrances, and government approvals before paying an advance — detailed lawyer-vetted verification report delivered in 5–7 days."
            />
          </p>
          <div className="dd-hero-chips">
            <span className="dd-hero-chip">
              <ShieldIcon size={15} /> Senior Lawyer Review
            </span>
            <span className="dd-hero-chip">
              <DocIcon size={15} /> 35+ Verification Checks
            </span>
            <span className="dd-hero-chip">
              <CheckCircleGreen size={15} /> Delivered in 5&ndash;7 Days
            </span>
          </div>
          <div className="dd-hero-cta-row">
            <button
              type="button"
              className="btn-orange-rect"
              onClick={() => openFormFor('Property Title Search & Due Diligence')}
            >
              Fill Callback Form <ArrowR size={15} />
            </button>
            <a
              href={ddWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white"
            >
              <WhatsAppIcon size={17} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. MASTER DUE DILIGENCE BREAKDOWN CARD */}
      <section className="sec sec-tint" id="legal-due-diligence">
        <div className="container">
          <div className="txt-c">
            <div className="pill-badge">Our Services</div>
            <h2 className="sec-heading">
              Property <span className="hi">Due Diligence Report</span>
            </h2>
            <p className="sec-sub">
              Click any module to view checks, or tap Read More to see the full checklist
            </p>
          </div>

          <div className="dd-master-card">
            <AdvocateMasterHeader
              icon={<DocIcon size={24} />}
              title="Property Due Diligence Report"
              desc="Lawyer-verified title, approvals, DP zoning, and legal risk review."
              pills={[
                { icon: <DocIcon size={14} />, label: 'Comprehensive Report (5–7 Days)' },
                { icon: <CheckCircleGreen size={14} />, label: '35+ Verification Checks' },
              ]}
            />

            <div className="dd-master-body-full">
              <div className="dd-breakdown-col">
                <div className="dd-breakdown-top-bar">
                  <h4 className="dd-breakdown-heading" style={{ marginBottom: 0 }}>
                    Detailed Checks Breakdown
                  </h4>
                  <button
                    type="button"
                    className="dd-expand-all-btn"
                    onClick={() =>
                      setOpenGroups(
                        openGroups.length === dueDiligenceBreakdown.length
                          ? ['01']
                          : dueDiligenceBreakdown.map((g) => g.num)
                      )
                    }
                  >
                    {openGroups.length === dueDiligenceBreakdown.length ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>

                <div className="dd-acc-stack">
                  {dueDiligenceBreakdown.map((group) => {
                    const isOpen = openGroups.includes(group.num)
                    return (
                      <div className={`dd-acc-item ${isOpen ? 'is-open' : ''}`} key={group.num}>
                        <button
                          type="button"
                          className="dd-acc-trigger"
                          onClick={() => toggleGroup(group.num)}
                          aria-expanded={isOpen}
                        >
                          <span className="dd-acc-title-wrap">
                            <span className="dd-group-num">{group.num}</span>
                            <span className="dd-acc-name">{group.title}</span>
                          </span>
                          <span className="dd-acc-right">
                            <span className="dd-acc-count">{group.checks.length} Checks</span>
                            <ChevronDown size={16} rotated={isOpen} />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="dd-acc-body">
                            <ExpandableItems
                              items={group.checks}
                              initialCount={4}
                              itemNoun="checks"
                              className="dd-check-grid"
                              renderItem={(item) => (
                                <div className="dd-check-item" key={item}>
                                  <CheckCircleGreen size={15} />
                                  <span>{item}</span>
                                </div>
                              )}
                            />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="dd-master-cta-bar">
                <div className="dd-master-cta-copy">
                  <strong>Need a complete property title check before paying an advance?</strong>
                  <span>Share your property details with Adv. Vivek Wankhade for a lawyer-vetted report in 5&ndash;7 days.</span>
                </div>
                <div className="dd-master-cta-actions">
                  <button
                    type="button"
                    className="btn-orange-pill"
                    onClick={() => openFormFor('Property Title Search & Due Diligence')}
                  >
                    Fill Callback Form <ArrowR size={14} />
                  </button>
                  <a
                    href={ddWhatsAppUrl}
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

      {/* 3. UNIFIED TABBED TITLE SEARCH GUIDE */}
      <section className="sec">
        <div className="container">
          <div className="txt-c">
            <div className="pill-badge">Title Search Guide</div>
            <h2 className="sec-heading">
              Our <span className="hi">Verification Guide &amp; Process</span>
            </h2>
            <p className="sec-sub">
              Switch tabs to view risks, Pune &amp; PCMC coverage, property types, documents, or our 6-step process
            </p>
          </div>

          <div className="sp-tabs" role="tablist" aria-label="Property Title Search Guide">
            {GUIDE_TABS.map((t) => (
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
            {activeTab === 'overview' && (
              <div className="dd-two-col">
                <div className="dd-info-box">
                  <h3 className="sp-subhead">What Is a Property Title Search?</h3>
                  <p className="dd-para">
                    <ReadMoreText
                      limit={145}
                      text="A property title search is a legal review of the ownership documents and government records connected to a property — checking who holds ownership, how it was acquired, and whether the transfer chain is complete and consistent without hidden claims."
                    />
                  </p>
                  <div className="dd-subcard">
                    <h4>Why Should You Get It Done?</h4>
                    <div className="dd-mini-grid">
                      {titleSearchBenefits.map((b) => (
                        <div className="dd-mini-item" key={b}>
                          <CheckCircleGreen size={16} />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="dd-risk-box">
                  <h3 className="sp-subhead">Why Verification Matters Before Buying</h3>
                  <p className="dd-para">
                    Proceeding without proper verification in Pune can expose you to:
                  </p>
                  <ExpandableItems
                    items={titleVerificationRisks}
                    initialCount={3}
                    itemNoun="risks"
                    asList={true}
                    className="dd-risk-list"
                    renderItem={(risk) => (
                      <li key={risk}>
                        <span className="dd-risk-dot" />
                        <span>{risk}</span>
                      </li>
                    )}
                  />
                </div>
              </div>
            )}

            {activeTab === 'scope' && (
              <div className="dd-scope-card">
                <div className="dd-scope-left">
                  <h3 className="sp-subhead">What We Check During a Title Search</h3>
                  <div style={{ marginTop: 14 }}>
                    <ExpandableItems
                      items={titleScopeChecks}
                      initialCount={6}
                      itemNoun="checks"
                      className="dd-check-grid"
                      renderItem={(item) => (
                        <div className="dd-check-item" key={item}>
                          <CheckCircleGreen size={16} />
                          <span>{item}</span>
                        </div>
                      )}
                    />
                  </div>
                </div>

                <div className="dd-advocate-card">
                  <div className="dd-adv-top">
                    <img src="/image.png" alt="Advocate Vivek Wankhade" className="dd-adv-photo" loading="lazy" />
                    <div>
                      <div className="dd-adv-badge">Senior Advocate Review</div>
                      <h3>Adv. Vivek Wankhade</h3>
                      <p className="dd-adv-role">District &amp; Session Court, Pune</p>
                    </div>
                  </div>
                  <div className="dd-zones-box">
                    <div className="dd-zones-title">
                      <MapIcon size={15} /> Pune &amp; PCMC Service Zones
                    </div>
                    <div className="dd-zones-list">
                      {puneServiceZones.map((z) => (
                        <div className="dd-zone-row" key={z.zone}>
                          <strong>{z.zone}:</strong> <span>{z.areas}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="dd-adv-actions">
                    <button
                      type="button"
                      className="btn-orange-pill"
                      onClick={() => openFormFor('Property Title Verification Consultation')}
                    >
                      Fill Callback Form
                    </button>
                    <a href="tel:+917499768417" className="btn-navy-outline">
                      <PhoneIcon size={15} /> Call Now
                    </a>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'types' && (
              <>
                <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
                  <span>Swipe property types</span> <ArrowR size={12} />
                </div>
                <div className="svc-grid-3">
                  {propertyTypeTailoring.map((pt, i) => (
                    <div className="svc-card" key={pt.title}>
                      <div className="svc-card-icon">
                        <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>0{i + 1}</span>
                      </div>
                      <div className="svc-card-body">
                        <h3>{pt.title}</h3>
                        <p><ReadMoreText text={pt.desc} limit={85} /></p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'docs' && (
              <div>
                <div className="dd-docs-receive-grid">
                  <div className="dd-list-card">
                    <h3>Documents Required</h3>
                    <p className="dd-list-sub">
                      Exact documents depend on property type and ownership history:
                    </p>
                    <ExpandableItems
                      items={documentsRequiredList}
                      initialCount={5}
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
                    <h3>What You Receive</h3>
                    <p className="dd-list-sub">
                      A clear, document-based legal assessment of your property:
                    </p>
                    <ExpandableItems
                      items={whatYouReceiveList}
                      initialCount={4}
                      itemNoun="deliverables"
                      className="dd-single-list"
                      renderItem={(item) => (
                        <div className="dd-check-item" key={item}>
                          <CheckCircleGreen size={16} />
                          <span>{item}</span>
                        </div>
                      )}
                    />
                  </div>
                </div>

                <div className="dd-audience-box" style={{ marginBottom: 0 }}>
                  <h3>
                    Who Should Consider a <span className="hi">Property Title Search?</span>
                  </h3>
                  <div className="dd-audience-pills">
                    {targetAudienceList.map((aud) => (
                      <span className="dd-aud-pill" key={aud}>
                        <CheckCircleGreen size={14} /> {aud}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'process' && (
              <>
                <div className="mobile-swipe-hint mobile-swipe-hint-right" aria-hidden="true">
                  <span>Swipe process steps</span> <ArrowR size={12} />
                </div>
                <div className="dd-process-6">
                  {titleProcessSteps.map((step) => (
                    <div className="prac-process-card" key={step.num}>
                      <div className="prac-process-num">{step.num}</div>
                      <h3>{step.title}</h3>
                      <p><ReadMoreText text={step.desc} limit={85} /></p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
