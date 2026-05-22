/**
 * Algoritmo de cálculo de estrato socioeconómico.
 *
 * Pesos por categoría (máximos):
 *   Zona / barrio          → 28 pts
 *   Material y acabados    → 30 pts
 *   Tipo + tenencia        → 40 pts
 *   Pisos                  → 15 pts
 *   Movilidad              → 25 pts
 *   Ocupación              → 30 pts
 *   Edad (ciclo de vida)   → 20 pts
 *   Servicios / consumo    → 51 pts
 *   Total máximo           → 239 pts
 *
 * Umbrales (% del máximo):
 *   < 12%  → Estrato 1
 *   < 25%  → Estrato 2
 *   < 42%  → Estrato 3
 *   < 58%  → Estrato 4
 *   < 75%  → Estrato 5
 *   ≥ 75%  → Estrato 6
 */

const MAX = 239

function scoreEdad(edad) {
  return { menor_18: 2, '18_25': 5, '26_30': 12, '31_40': 15, '41_60': 20, mayor_60: 12 }[edad] ?? 0
}
function scoreOcupacion(o) {
  return { estudiante: 5, empleado: 15, independiente: 20, empresario: 30 }[o] ?? 0
}
function scoreTipoVivienda(t) {
  return { habitacion: 0, apartamento: 15, casa: 20 }[t] ?? 0
}
function scoreTenencia(t) {
  return { familiar: 0, arrendada: 8, propia: 20 }[t] ?? 0
}
function scorePisos(p) {
  return { uno: 0, dos: 8, tres_mas: 15 }[p] ?? 0
}
function scoreMaterial(m) {
  return { madera_tapia: 0, bloque_cemento: 10, ladrillo_acabados: 20, materials_premium: 30 }[m] ?? 0
}
function scoreZona(z) {
  return { rural: 0, periferia: 5, barrio_popular: 10, zona_intermedia: 18, zona_premium: 28 }[z] ?? 0
}
function scoreMovilidad(m) {
  return { caminata: 0, transporte_publico: 5, moto: 12, vehiculo_propio: 25 }[m] ?? 0
}

export function calcScores(data) {
  const identidad = scoreEdad(data.edad) + scoreOcupacion(data.ocupacion)
  const vivienda  = scoreTipoVivienda(data.tipo_vivienda) + scoreTenencia(data.tenencia) +
                    scorePisos(data.pisos) + scoreMaterial(data.material) + scoreZona(data.zona)
  const consumo   = scoreMovilidad(data.movilidad) +
                    (data.streaming      === 'si' ? 8  : 0) +
                    (data.gym            === 'si' ? 10 : 0) +
                    (data.seguro_privado === 'si' ? 15 : 0) +
                    (data.internet_alta  === 'si' ? 8  : 0) +
                    (data.ac             === 'si' ? 10 : 0)
  return {
    identidad: { val: identidad, max: 50 },
    vivienda:  { val: vivienda,  max: 113 },
    consumo:   { val: consumo,   max: 76 },
    total:     identidad + vivienda + consumo,
  }
}

const ESTRATOS = [
  { e: 1, max: 0.12, color: '#ef4444', dark: '#b91c1c', label: 'Estrato 1', desc: 'Viviendas con máximo subsidio en servicios públicos. Alta vulnerabilidad económica. Prioridad en política social.' },
  { e: 2, max: 0.25, color: '#f97316', dark: '#c2410c', label: 'Estrato 2', desc: 'Hogares de bajos ingresos con subsidio parcial. Acceso limitado a servicios complementarios.' },
  { e: 3, max: 0.42, color: '#eab308', dark: '#a16207', label: 'Estrato 3', desc: 'Clase media-baja. Sin subsidio ni sobrecosto en servicios. Mayor estabilidad relativa.' },
  { e: 4, max: 0.58, color: '#3b82f6', dark: '#1d4ed8', label: 'Estrato 4', desc: 'Clase media. Servicios sin subsidio ni contribución significativa. Capacidad de consumo moderada.' },
  { e: 5, max: 0.75, color: '#8b5cf6', dark: '#6d28d9', label: 'Estrato 5', desc: 'Clase media-alta. Pagan contribución solidaria. Amplio acceso a bienes y servicios complementarios.' },
  { e: 6, max: 1.01, color: '#10b981', dark: '#047857', label: 'Estrato 6', desc: 'Clase alta. Máxima contribución solidaria. Capacidad económica plena. Subsidio cruzado a estratos 1 y 2.' },
]

export function calcEstrato(data) {
  const scores = calcScores(data)
  const pct = scores.total / MAX
  const estrato = ESTRATOS.find(s => pct < s.max) || ESTRATOS[5]
  return { ...estrato, pct, scores }
}
