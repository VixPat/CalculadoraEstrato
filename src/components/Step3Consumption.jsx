import { Panel, SectionHeading, QRow, OptGrid, NavRow } from './UI'

const IconCart = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M1 1h2l2 8h8l1-5H5"/><circle cx="7" cy="13" r="1"/><circle cx="12" cy="13" r="1"/>
  </svg>
)

const YES_NO = [['si', 'Sí'], ['no', 'No']]

export default function Step3Consumption({ data, update, next, back }) {
  const canContinue = data.movilidad && data.streaming && data.gym &&
    data.seguro_privado && data.internet_alta && data.ac

  return (
    <Panel>
      <SectionHeading icon={<IconCart />}>Hábitos de consumo e indicadores de capacidad</SectionHeading>

      <QRow label="Movilidad principal" sub="¿Cómo se desplaza habitualmente en su vida cotidiana?">
        <OptGrid
          choices={[
            ['caminata',           'A pie'],
            ['transporte_publico', 'Transporte público'],
            ['moto',               'Moto propia'],
            ['vehiculo_propio',    'Vehículo propio'],
          ]}
          value={data.movilidad}
          onChange={v => update('movilidad', v)}
          cols={2}
        />
      </QRow>

      <QRow label="¿Tiene suscripciones de streaming?" sub="Netflix, Spotify, Disney+, Max, YouTube Premium, etc.">
        <OptGrid choices={YES_NO} value={data.streaming} onChange={v => update('streaming', v)} cols={2} />
      </QRow>

      <QRow label="¿Membresía de gimnasio o actividad física pagada?">
        <OptGrid choices={YES_NO} value={data.gym} onChange={v => update('gym', v)} cols={2} />
      </QRow>

      <QRow label="¿Seguro médico privado o pólizas?" sub="Diferente a la EPS obligatoria (prepagada, póliza de vida, etc.)">
        <OptGrid choices={YES_NO} value={data.seguro_privado} onChange={v => update('seguro_privado', v)} cols={2} />
      </QRow>

      <QRow label="¿Internet de alta velocidad en casa?" sub="Planes superiores a 50 Mbps">
        <OptGrid choices={YES_NO} value={data.internet_alta} onChange={v => update('internet_alta', v)} cols={2} />
      </QRow>

      <QRow label="¿Aire acondicionado o calefacción en casa?">
        <OptGrid choices={YES_NO} value={data.ac} onChange={v => update('ac', v)} cols={2} />
      </QRow>

      <NavRow onBack={back} onNext={next} disabled={!canContinue} />
    </Panel>
  )
}
