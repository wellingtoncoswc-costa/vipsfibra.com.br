export type CoverageLocation = {
  name: string
  type: string
  /**
   * Bairros, ruas ou comunidades atendidos dentro desta localidade.
   * Quem digitar um desses nomes na consulta de cobertura vê esta
   * localidade como atendida. Pode ficar vazio.
   */
  bairros?: string[]
}

export const coverageLocations: CoverageLocation[] = [
  { name: 'Itabela', type: 'Fibra Óptica', bairros: [] },
  { name: 'Barra Velha', type: 'Fibra Óptica', bairros: [] },
  { name: 'Caraíva', type: 'Fibra Óptica', bairros: [] },
  { name: 'Xandó', type: 'Fibra Óptica', bairros: [] },
  { name: 'São João do Monte', type: 'Fibra Óptica', bairros: [] },
  { name: 'São Geraldo', type: 'Fibra Óptica', bairros: [] },
  { name: 'Zona Rural', type: 'Internet Rural' },
]

export function normalizePlace(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Procura uma localidade atendida pelo texto digitado (cidade, comunidade
 * ou bairro). Retorna undefined quando nada bate.
 */
export function findCoverage(...candidates: (string | undefined)[]): CoverageLocation | undefined {
  for (const raw of candidates) {
    if (!raw) continue
    const q = normalizePlace(raw)
    if (q.length < 3) continue
    for (const loc of coverageLocations) {
      const names = [loc.name, ...(loc.bairros ?? [])].map(normalizePlace).filter(Boolean)
      if (names.some((n) => n === q || ` ${q} `.includes(` ${n} `) || (q.length >= 4 && ` ${n} `.includes(` ${q} `)))) {
        return loc
      }
    }
  }
  return undefined
}
