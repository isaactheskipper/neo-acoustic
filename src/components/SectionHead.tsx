import type { ReactNode } from 'react'

/* Section heading pattern from the reference: mono label + title on the left,
   supporting paragraph and optional action link on the right. */
type SectionHeadProps = {
  label: string
  title: ReactNode
  children?: ReactNode
  action?: ReactNode
  id?: string
  /* Oversized editorial numbering beside the heading (wave 3). */
  index?: string
}

export function SectionHead({ label, title, children, action, id, index }: SectionHeadProps) {
  return (
    <div className={`section-head${index ? ' section-head--index' : ''}`} id={id}>
      {index && (
        <span className="section-index" aria-hidden="true">
          {index}
        </span>
      )}
      <div className="section-title">
        <span className="mono-label">{label}</span>
        <h2>{title}</h2>
      </div>
      {(children || action) && (
        <div className="section-aside">
          {children}
          {action}
        </div>
      )}
    </div>
  )
}