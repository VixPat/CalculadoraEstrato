import styles from './UI.module.css'

export function Panel({ children }) {
  return <div className={styles.panel}>{children}</div>
}

export function LegalHeader({ eyebrow, title, subtitle }) {
  return (
    <div className={styles.legalHeader}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.legalTitle}>{title}</h1>
      {subtitle && <p className={styles.legalSubtitle}>{subtitle}</p>}
    </div>
  )
}

export function SectionHeading({ icon, children }) {
  return (
    <div className={styles.sectionHeading}>
      {icon && <span className={styles.sectionIcon}>{icon}</span>}
      <span className={styles.sectionText}>{children}</span>
      <span className={styles.sectionLine} />
    </div>
  )
}

export function QRow({ label, sub, children }) {
  return (
    <div className={styles.qRow}>
      <span className={styles.qLabel}>{label}</span>
      {sub && <span className={styles.qSub}>{sub}</span>}
      {children}
    </div>
  )
}

export function OptGrid({ choices, value, onChange, cols }) {
  return (
    <div className={styles.optGrid} style={cols ? { gridTemplateColumns: `repeat(${cols}, 1fr)` } : {}}>
      {choices.map(([v, label]) => (
        <button
          key={v}
          type="button"
          className={`${styles.optBtn} ${value === v ? styles.selected : ''}`}
          onClick={() => onChange(v)}
          aria-pressed={value === v}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function NavRow({ onBack, onNext, nextLabel = 'Continuar', disabled = false, children }) {
  return (
    <div className={styles.navRow}>
      {onBack
        ? <button type="button" className={styles.btnSecondary} onClick={onBack}>
            <ArrowLeftIcon /> Atrás
          </button>
        : <div />
      }
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {children}
        <button
          type="button"
          className={styles.btnPrimary}
          onClick={onNext}
          disabled={disabled}
        >
          {nextLabel} <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
}

export function WarnMsg({ children }) {
  return (
    <p className={styles.warnMsg}>
      <WarningIcon />
      {children}
    </p>
  )
}

export function LegalBlock({ icon, title, children }) {
  return (
    <div className={styles.legalBlock}>
      <div className={styles.legalBlockTitle}>
        {icon}
        {title}
      </div>
      {children}
    </div>
  )
}

export function DetailGrid({ children }) {
  return <div className={styles.detailGrid}>{children}</div>
}

export function DetailCard({ label, value, mono }) {
  return (
    <div className={styles.detailCard}>
      <div className={styles.detailLabel}>{label}</div>
      <div className={`${styles.detailValue} ${mono ? styles.mono : ''}`}>{value}</div>
    </div>
  )
}

// SVG Icons (no emojis)
export function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

export function ArrowLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 8H3M7 12l-4-4 4-4" />
    </svg>
  )
}

export function WarningIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M8 2L1.5 13h13L8 2z" /><line x1="8" y1="7" x2="8" y2="10" /><circle cx="8" cy="12" r="0.5" fill="currentColor" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8l3.5 3.5L13 5" />
    </svg>
  )
}
