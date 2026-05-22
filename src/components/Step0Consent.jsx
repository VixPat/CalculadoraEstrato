import { Panel, LegalHeader, LegalBlock, NavRow, WarnMsg, CheckIcon } from './UI'
import styles from './Step0Consent.module.css'

const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 1.5"/>
  </svg>
)
const IconLock = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="7" width="10" height="8" rx="1.5"/><path d="M5 7V5a3 3 0 016 0v2"/>
  </svg>
)
const IconUser = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="5" r="3"/><path d="M2 14c0-3 2.5-5 6-5s6 2 6 5"/>
  </svg>
)

export default function Step0Consent({ data, update, next }) {
  const toggle = () => update('consent', !data.consent)

  return (
    <Panel>
      <LegalHeader
        eyebrow="Marco legal · Privacidad por diseño"
        title="Autorización de tratamiento de datos personales"
        subtitle="Ley 1581 de 2012 · Decreto Reglamentario 1377 de 2013 · República de Colombia"
      />

      <p className={styles.intro}>
        Esta herramienta académica, desarrollada en el marco de la asignatura{' '}
        <em>Asuntos Legales y Éticos</em>, aplica un{' '}
        <strong>tratamiento algorítmico ponderado</strong> sobre los datos que usted
        ingrese, con el propósito exclusivo de estimar su estrato socioeconómico.
        Antes de continuar, conozca sus derechos como titular de datos.
      </p>

      <LegalBlock icon={<IconClock />} title="Finalidad del tratamiento">
        <ul>
          <li>Cálculo algorítmico ponderado del estrato socioeconómico (escala 1–6)</li>
          <li>Investigación aplicada sobre variables de estratificación en Colombia</li>
          <li>Demostración del principio de <em>Privacidad desde el Diseño</em> (Art. 4, Ley 1581/2012)</li>
          <li>Ningún resultado tiene efectos jurídicos ni reemplaza la clasificación oficial del DANE</li>
        </ul>
      </LegalBlock>

      <LegalBlock icon={<IconLock />} title="Datos que serán procesados">
        <ul>
          <li><strong>Identidad no directa:</strong> rango de edad y ocupación (sin nombre ni documento)</li>
          <li><strong>Vivienda:</strong> tipo, tenencia, materiales y zona geográfica genérica</li>
          <li><strong>Hábitos de consumo:</strong> movilidad, suscripciones y servicios adicionales</li>
          <li>Se almacena únicamente un <code>hash_id</code> anónimo — ningún dato es identificable directamente</li>
        </ul>
      </LegalBlock>

      <LegalBlock icon={<IconUser />} title="Derechos del titular — Art. 8, Ley 1581 de 2012">
        <ul>
          <li><strong>Conocer</strong> los datos que sobre usted se tratan y su finalidad</li>
          <li><strong>Actualizar y rectificar</strong> cualquier dato inexacto o incompleto</li>
          <li><strong>Suprimir</strong> los datos y revocar el consentimiento en cualquier momento</li>
          <li><strong>Acceder gratuitamente</strong> a su información personal procesada</li>
        </ul>
      </LegalBlock>

      <div
        className={`${styles.consentBox} ${data.consent ? styles.accepted : ''}`}
        onClick={toggle}
        role="checkbox"
        aria-checked={data.consent}
        tabIndex={0}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && toggle()}
      >
        <div className={`${styles.checkbox} ${data.consent ? styles.checked : ''}`}>
          {data.consent && <CheckIcon />}
        </div>
        <label className={styles.consentLabel} onClick={e => e.stopPropagation()}>
          He leído y comprendo la política de tratamiento de datos. Otorgo mi{' '}
          <strong>consentimiento expreso e informado</strong> para el tratamiento
          descrito, en conformidad con el Art. 9 de la Ley 1581 de 2012 y el Decreto 1377 de 2013.
        </label>
      </div>

      {!data.consent && <WarnMsg>Debe aceptar los términos para continuar al formulario</WarnMsg>}

      <NavRow onNext={next} nextLabel="Continuar al formulario" disabled={!data.consent} />
    </Panel>
  )
}
