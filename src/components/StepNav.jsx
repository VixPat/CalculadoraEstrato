import styles from './StepNav.module.css'

export default function StepNav({ steps, current }) {
  return (
    <nav className={styles.nav} aria-label="Pasos del proceso">
      <div className={styles.track}>
        {steps.map((name, i) => {
          const done = i < current
          const active = i === current
          return (
            <div key={i} className={styles.item}>
              <div className={`${styles.circle} ${active ? styles.active : ''} ${done ? styles.done : ''}`}>
                {done
                  ? <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8l3.5 3.5L13 5"/></svg>
                  : i + 1
                }
              </div>
              <span className={`${styles.label} ${active ? styles.labelActive : ''} ${done ? styles.labelDone : ''}`}>
                {name}
              </span>
              {i < steps.length - 1 && (
                <div className={`${styles.connector} ${done ? styles.connectorDone : ''}`} />
              )}
            </div>
          )
        })}
      </div>
    </nav>
  )
}
