import { Panel, SectionHeading } from './UI'
import { calcEstrato } from '../algorithm'
import styles from './Step5Result.module.css'

const IconChart = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 13V7h3v6M7 13V4h3v9M12 13V9h3v4"/>
  </svg>
)

function RingChart({ pct, color, label }) {
  const r = 52
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - Math.min(pct, 0.99))
  return (
    <div className={styles.ringWrap}>
      <svg width="130" height="130" viewBox="0 0 130 130" aria-label={`Anillo de resultado ${label}`}>
        <circle cx="65" cy="65" r={r} fill="none" stroke="#e2e8f0" strokeWidth="9" />
        <circle
          cx="65" cy="65" r={r} fill="none"
          stroke={color} strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 65 65)"
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <div className={styles.ringNumber} style={{ color }}>{label.split(' ')[1]}</div>
    </div>
  )
}

function ScoreBar({ label, val, max, color }) {
  const pct = Math.round((val / max) * 100)
  return (
    <div className={styles.barItem}>
      <div className={styles.barHeader}>
        <span>{label}</span>
        <span>{val} / {max} pts — {pct}%</span>
      </div>
      <div className={styles.barTrack}>
        <div className={styles.barFill} style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

export default function Step5Result({ data, reset }) {
  const result = calcEstrato(data)
  const { e, color, dark, label, desc, pct, scores } = result
  const pctDisplay = Math.round(pct * 100)

  return (
    <Panel>
      {/* Hero */}
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Análisis completado</p>
        <RingChart pct={pct} color={color} label={label} />
        <h2 className={styles.estratoLabel} style={{ color: dark }}>{label}</h2>
        <p className={styles.estratoDesc}>{desc}</p>
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Score total</span>
            <span className={styles.statVal} style={{ color: dark }}>{scores.total}</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statLabel}>Percentil estimado</span>
            <span className={styles.statVal} style={{ color: dark }}>{pctDisplay}%</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statLabel}>Máximo posible</span>
            <span className={styles.statVal} style={{ color: dark }}>239 pts</span>
          </div>
        </div>
      </div>

      {/* Score bars */}
      <SectionHeading icon={<IconChart />}>Desglose por categoría</SectionHeading>
      <div className={styles.bars}>
        <ScoreBar label="Identidad y ciclo de vida" {...scores.identidad} color={color} />
        <ScoreBar label="Infraestructura de vivienda" {...scores.vivienda} color={color} />
        <ScoreBar label="Hábitos de consumo" {...scores.consumo} color={color} />
      </div>

      {/* Legal notice */}
      <div className={styles.legalNotice}>
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ flexShrink: 0, marginTop: 2, color: '#92400e' }} aria-hidden="true">
          <circle cx="8" cy="8" r="6"/><line x1="8" y1="5" x2="8" y2="9"/><circle cx="8" cy="11.5" r="0.6" fill="currentColor"/>
        </svg>
        <p>
          <strong>Aviso legal:</strong> Resultado de estimación algorítmica con fines estrictamente académicos.
          No constituye clasificación oficial del DANE ni del municipio de residencia, y no genera efectos jurídicos.
          Datos tratados conforme a la <strong>Ley 1581 de 2012</strong> y el <strong>Decreto 1377 de 2013</strong>.
        </p>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button type="button" className={styles.btnReset} onClick={reset}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3 8a5 5 0 1 0 1-3M3 2v3h3"/>
          </svg>
          Nueva consulta
        </button>
      </div>
    </Panel>
  )
}
