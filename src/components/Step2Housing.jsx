import { Panel, SectionHeading, QRow, OptGrid, NavRow } from './UI'

const IconHome = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 8l6-6 6 6"/><path d="M4 8v6h8V8"/>
  </svg>
)

export default function Step2Housing({ data, update, next, back }) {
  const canContinue = data.tipo_vivienda && data.tenencia && data.pisos && data.material && data.zona

  return (
    <Panel>
      <SectionHeading icon={<IconHome />}>Infraestructura de vivienda</SectionHeading>

      <QRow label="Tipo de vivienda">
        <OptGrid
          choices={[
            ['habitacion', 'Habitación / cuarto'],
            ['apartamento', 'Apartamento'],
            ['casa', 'Casa unifamiliar'],
          ]}
          value={data.tipo_vivienda}
          onChange={v => update('tipo_vivienda', v)}
          cols={3}
        />
      </QRow>

      <QRow label="Régimen de tenencia">
        <OptGrid
          choices={[
            ['familiar', 'Familiar / cedida'],
            ['arrendada', 'Arrendada'],
            ['propia', 'Propia / en deuda'],
          ]}
          value={data.tenencia}
          onChange={v => update('tenencia', v)}
          cols={3}
        />
      </QRow>

      <QRow label="Número de pisos">
        <OptGrid
          choices={[
            ['uno', '1 piso'],
            ['dos', '2 pisos'],
            ['tres_mas', '3 o más'],
          ]}
          value={data.pisos}
          onChange={v => update('pisos', v)}
          cols={3}
        />
      </QRow>

      <QRow
        label="Materiales y acabados predominantes"
        sub="Variable con alto peso en la estratificación oficial"
      >
        <OptGrid
          choices={[
            ['madera_tapia',       'Madera / tapia / bahareque'],
            ['bloque_cemento',     'Bloque / cemento básico'],
            ['ladrillo_acabados',  'Ladrillo con acabados'],
            ['materials_premium',  'Materiales premium'],
          ]}
          value={data.material}
          onChange={v => update('material', v)}
          cols={2}
        />
      </QRow>

      <QRow
        label="Zona y tipo de barrio"
        sub="Variable de mayor peso en la estratificación colombiana oficial"
      >
        <OptGrid
          choices={[
            ['rural',            'Zona rural'],
            ['periferia',        'Periferia urbana'],
            ['barrio_popular',   'Barrio popular'],
            ['zona_intermedia',  'Zona intermedia'],
            ['zona_premium',     'Zona premium / exclusiva'],
          ]}
          value={data.zona}
          onChange={v => update('zona', v)}
        />
      </QRow>

      <NavRow onBack={back} onNext={next} disabled={!canContinue} />
    </Panel>
  )
}
