export const POOLS = [
  [
    'Wat heb ik vandaag gedaan?',
    'Wat gaf vandaag de meeste energie?',
    'Wat heb ik vandaag afgemaakt?',
    'Wat was het belangrijkste moment van vandaag?',
    'Wat maakte vandaag de moeite waard?',
    'Hoe liep de dag anders dan gepland?',
    'Waar was ik het meest gefocust vandaag?',
  ],
  [
    'Waar werd ik vandaag door geïnspireerd?',
    'Wat leerde ik vandaag?',
    'Welk moment wil ik onthouden?',
    'Wat las, hoorde of zag ik dat bleef hangen?',
    'Welke gedachte wil ik verder uitwerken?',
    'Welke persoon inspireerde me vandaag?',
    'Waar werd mijn nieuwsgierigheid vandaag gewekt?',
  ],
  [
    'Waar ben ik vandaag dankbaar voor?',
    'Wat ging er goed vandaag?',
    'Welke kleine overwinning had ik vandaag?',
    'Wat deed ik vandaag voor een ander?',
    'Wat ben ik blij dat ik gedaan heb?',
    'Welk moment bracht me rust of vreugde?',
    'Wat zou ik morgen graag herhalen?',
  ],
]

function seedForDate(dateStr) {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) & 0xffffffff
  }
  return Math.abs(hash)
}

// Returns the starting index per pool for a given date
export function getStartIndicesForDate(dateStr) {
  const seed = seedForDate(dateStr)
  return POOLS.map((pool, i) => (seed + i * 7) % pool.length)
}
