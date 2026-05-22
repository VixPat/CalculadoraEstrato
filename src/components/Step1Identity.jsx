import { Panel, SectionHeading, QRow, OptGrid, NavRow } from './UI'

const IconPerson = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="5" r="3"/><path d="M2 14c0-3 2.5-5 6-5s6 2 6 5"/>
  </svg>
)

const EDAD_RANGES = [
  ['menor_18',  'Menor de 18'],
  ['18_25',     '18 – 25 años'],
  ['26_30',     '26 – 30 años'],
  ['31_40',     '31 – 40 años'],
  ['41_60',     '41 – 60 años'],
  ['mayor_60',  'Mayor de 60'],
]

const OCUPACIONES = [
  ['estudiante',    'Estudiante'],
  ['empleado',      'Empleado/a'],
  ['independiente', 'Independiente'],
  ['empresario',    'Empresario/a'],
]

export default function Step1Identity({ data, update, next, back }) {
  const canContinue = data.edad && data.ocupacion

  return (
    <Panel>
      <SectionHeading icon={<IconPerson />}>
        Datos de identidad y ciclo de vida
      </SectionHeading>

      <QRow
        label="Rango de edad"
        sub="Factor determinante: dependencia económica vs. autonomía financiera"
      >
        <OptGrid
          choices={EDAD_RANGES}
          value={data.edad}
          onChange={v => update('edad', v)}
          cols={3}
        />
      </QRow>

      <QRow
        label="Ocupación actual"
        sub="Determina la fuente y estabilidad de ingresos estimados"
      >
        <OptGrid
          choices={OCUPACIONES}
          value={data.ocupacion}
          onChange={v => update('ocupacion', v)}
          cols={2}
        />
      </QRow>

      <NavRow onBack={back} onNext={next} disabled={!canContinue} />
    </Panel>
  )
}
