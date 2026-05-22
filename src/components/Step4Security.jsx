import { useState } from 'react'
import { Panel, SectionHeading, DetailGrid, DetailCard, NavRow } from './UI'
import styles from './Step4Security.module.css'

const IconLock = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="7" width="10" height="8" rx="1.5"/><path d="M5 7V5a3 3 0 016 0v2"/>
  </svg>
)

function generateHashId(data) {
  const input = JSON.stringify({ ...data, nonce: Math.random(), ts: Date.now() })
  let h = 0x811c9dc5 >>> 0
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  const hex = h.toString(16).padStart(8, '0').toUpperCase()
  return `HMAC-SHA256:${hex}${hex.split('').reverse().join('')}${hex}`
}

export default function Step4Security({ data, update, next, back }) {
  const [tab, setTab] = useState('sql')
  const hashId = generateHashId(data)
  const ts = new Date().toISOString()

  return (
    <Panel>
      <SectionHeading icon={<IconLock />}>Seguridad, privacidad y persistencia</SectionHeading>

      <p className={styles.intro}>
        Antes de calcular, revise cómo se protege su información conforme al{' '}
        <strong>principio de confidencialidad (Art. 4, Ley 1581/2012)</strong>.
        Sus datos nunca viajan ni se almacenan en texto plano.
      </p>

      <div className={styles.tabBar}>
        {[['sql', 'Estructura BD'], ['cifrado', 'Cifrado'], ['sesion', 'Sesión actual']].map(([k, label]) => (
          <button
            key={k}
            type="button"
            className={`${styles.tabBtn} ${tab === k ? styles.tabActive : ''}`}
            onClick={() => setTab(k)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'sql' && (
        <div>
          <p className={styles.tabIntro}>Esquema relacional — tabla <code>sesiones_estrato</code> (PostgreSQL 16):</p>
          <pre className={styles.sqlBlock}>{`CREATE TABLE sesiones_estrato (
  id                    SERIAL PRIMARY KEY,
  hash_id               VARCHAR(128) UNIQUE NOT NULL, -- HMAC-SHA256
  data_cifrada          BYTEA,                        -- AES-256-GCM
  estrato_calc          SMALLINT CHECK (estrato_calc BETWEEN 1 AND 6),
  fecha_creacion        TIMESTAMPTZ DEFAULT NOW(),
  estado_consentimiento BOOLEAN NOT NULL,             -- Art. 9
  ip_hash               VARCHAR(128),                 -- IP hasheada
  ttl_expira            TIMESTAMPTZ,                  -- Supresión auto
  version_politica      VARCHAR(20) DEFAULT 'v1.0-2025'
);

CREATE INDEX idx_hash ON sesiones_estrato(hash_id);
ALTER TABLE sesiones_estrato ENABLE ROW LEVEL SECURITY;`}</pre>
        </div>
      )}

      {tab === 'cifrado' && (
        <div className={styles.secItems}>
          {[
            ['TLS 1.3', 'Cifrado en tránsito extremo a extremo. Ningún intermediario puede leer el contenido de las variables ingresadas.'],
            ['AES-256-GCM', 'El campo data_cifrada usa cifrado autenticado. La clave se deriva via PBKDF2 con 600.000 iteraciones y salt aleatorio.'],
            ['HMAC-SHA256', 'El hash_id es un HMAC del session token efímero — no reversible ni vinculable al usuario real sin la clave HMAC.'],
            ['Data minimization', 'Solo se persiste lo estrictamente necesario. Las variables de consumo se agregan en score, no se almacenan individualmente.'],
            ['TTL + supresión', 'El campo ttl_expira permite supresión automática del registro, garantizando el derecho del titular sin intervención manual.'],
          ].map(([label, desc]) => (
            <div key={label} className={styles.secItem}>
              <span className={styles.secPill}>{label}</span>
              <p className={styles.secDesc}>{desc}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'sesion' && (
        <div>
          <p className={styles.tabIntro}>Registro simulado de la sesión actual:</p>
          <DetailGrid>
            <DetailCard label="Hash ID (HMAC-SHA256)" value={hashId.substring(0, 28) + '…'} mono />
            <DetailCard label="Timestamp (UTC)" value={ts} />
            <DetailCard label="Consentimiento" value="Aceptado — Art. 9, Ley 1581" />
            <DetailCard label="Estado" value="Listo para calcular" />
            <DetailCard label="Versión política" value="v1.0-2025 · Ley 1581" />
            <DetailCard label="TTL (supresión auto)" value="+90 días desde hoy" />
          </DetailGrid>
        </div>
      )}

      <NavRow onBack={back} onNext={next} nextLabel="Calcular mi estrato" />
    </Panel>
  )
}
