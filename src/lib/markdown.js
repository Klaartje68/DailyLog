import { POOLS } from './prompts.js'

const DEFAULT_PROMPTS = [POOLS[0][0], POOLS[1][0], POOLS[2][0]]

export function entryToMarkdown(entry) {
  const { date, habits, log, inspiratie, dankbaar, promptsUsed } = entry
  const h = habits || {}
  const prompts = promptsUsed || DEFAULT_PROMPTS

  const d = new Date(date)
  const { year, week } = getISOYearWeek(d)

  const frontmatter = [
    '---',
    `id: "${date}"`,
    'notetype:',
    '  - DailyLog',
    `habit.gewicht: ${h.gewicht ?? ''}`,
    `habit.cello: ${h.cello ? 'true' : 'false'}`,
    `habit.sporten: ${h.sporten ? 'true' : 'false'}`,
    `habit.stappen: ${h.stappen ?? ''}`,
    `weeknumber: "${year}-${String(week).padStart(2, '0')}"`,
    '---',
  ].join('\n')

  const body = [
    '##### Log',
    `*${prompts[0]}*`,
    `✏️log:: ${log || ''}`,
    '',
    `*${prompts[1]}*`,
    `⚡inspiratie:: ${inspiratie || ''}`,
    '',
    `*${prompts[2]}*`,
    `✨dankbaar:: ${dankbaar || ''}`,
    '',
  ].join('\n')

  return `${frontmatter}\n${body}`
}

function getISOYearWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const isoYear = d.getUTCFullYear()
  const yearStart = new Date(Date.UTC(isoYear, 0, 1))
  const week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7)
  return { year: isoYear, week }
}
