import { useState } from 'react'
import { ChevronDown } from './Icons'

export function ReadMoreText({ text, limit = 125, className = '' }) {
  const [expanded, setExpanded] = useState(false)
  const str = String(text ?? '').trim()

  if (str.length <= limit + 18) {
    return <span className={className}>{str}</span>
  }

  let cutIdx = str.lastIndexOf(' ', limit)
  if (cutIdx < Math.floor(limit * 0.6)) cutIdx = limit
  const shortText = `${str.slice(0, cutIdx).replace(/[.,;:\s]+$/, '')}...`

  return (
    <span className={className}>
      {expanded ? str : shortText}{' '}
      <button
        type="button"
        className="sp-inline-more"
        onClick={(e) => {
          e.stopPropagation()
          setExpanded((v) => !v)
        }}
        aria-expanded={expanded}
      >
        {expanded ? 'Show Less' : 'Read More'}
      </button>
    </span>
  )
}

export function ExpandableItems({
  items,
  initialCount = 4,
  renderItem,
  className = '',
  itemNoun = 'items',
  asList = false,
}) {
  const [expanded, setExpanded] = useState(false)
  const list = Array.isArray(items) ? items : []
  const hasMore = list.length > initialCount
  const visible = expanded || !hasMore ? list : list.slice(0, initialCount)
  const remaining = list.length - initialCount

  const ContainerTag = asList ? 'ul' : 'div'

  return (
    <>
      <ContainerTag className={className}>
        {visible.map((item, idx) => renderItem(item, idx))}
      </ContainerTag>
      {hasMore && (
        <div className="sp-read-more-wrap">
          <button
            type="button"
            className="sp-read-more-btn"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
          >
            <span>
              {expanded ? 'Show Less' : `Read More (+${remaining} ${itemNoun})`}
            </span>
            <ChevronDown size={14} rotated={expanded} />
          </button>
        </div>
      )}
    </>
  )
}

export function AdvocateMasterHeader({ icon, title, desc, pills = [] }) {
  return (
    <div className="dd-master-head">
      <div className="dd-master-head-top">
        <div className="dd-master-title-row">
          <div className="dd-master-ic">{icon}</div>
          <div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        </div>
        <div className="dd-head-adv-pill">
          <img src="/image.png" alt="Adv. Vivek Wankhade" className="dd-head-adv-img" />
          <div>
            <strong>Adv. Vivek Wankhade</strong>
            <span>Legal Home Solutions • Pune</span>
          </div>
        </div>
      </div>
      {pills.length > 0 && (
        <div className="dd-master-pills">
          {pills.map((pill, idx) => (
            <span className="dd-soft-pill" key={idx}>
              {pill.icon} {pill.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
