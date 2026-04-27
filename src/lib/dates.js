export function dateToStr(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function todayStr() {
  return dateToStr(new Date())
}

export function getGreeting() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'Goedemorgen'
  if (h >= 12 && h < 17) return 'Goedemiddag'
  return 'Goedenavond'
}

export function formatDateNL(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const MONTHS = [
    'januari','februari','maart','april','mei','juni',
    'juli','augustus','september','oktober','november','december',
  ]
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export function calculateStreak(entryDateSet) {
  let streak = 0
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  if (!entryDateSet.has(dateToStr(d))) d.setDate(d.getDate() - 1)
  while (entryDateSet.has(dateToStr(d))) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}
