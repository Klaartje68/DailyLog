import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getEntry, saveEntry } from '../lib/db'
import { formatDateNL } from '../lib/dates'
import { POOLS, getStartIndicesForDate } from '../lib/prompts'
import { entryToMarkdown } from '../lib/markdown'
import { saveMarkdownFile } from '../lib/fileSystem'
import PromptCard from '../components/PromptCard'

const ICONS = ['✏️', '⚡', '✨']

export default function LogScreen() {
  const { date } = useParams()
  const navigate = useNavigate()
  const [log, setLog] = useState('')
  const [inspiratie, setInspiratie] = useState('')
  const [dankbaar, setDankbaar] = useState('')
  const [saving, setSaving] = useState(false)
  const [indices, setIndices] = useState(() => getStartIndicesForDate(date))

  useEffect(() => {
    getEntry(date).then(entry => {
      if (entry) {
        setLog(entry.log || '')
        setInspiratie(entry.inspiratie || '')
        setDankbaar(entry.dankbaar || '')
        if (entry.promptIndices) setIndices(entry.promptIndices)
      }
    })
  }, [date])

  const cyclePrompt = poolIndex => {
    setIndices(prev => {
      const next = [...prev]
      next[poolIndex] = (next[poolIndex] + 1) % POOLS[poolIndex].length
      return next
    })
  }

  const prompts = indices.map((idx, i) => POOLS[i][idx])

  const handleSave = async () => {
    setSaving(true)
    const existing = (await getEntry(date)) || {}
    const entry = {
      ...existing,
      id: date,
      date,
      log,
      inspiratie,
      dankbaar,
      promptsUsed: prompts,
      promptIndices: indices,
    }
    await saveEntry(entry)
    await saveMarkdownFile(date, entryToMarkdown(entry))
    navigate(`/reward/${date}`)
  }

  return (
    <div className="screen gap-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(`/habits/${date}`)}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-bark-light hover:bg-warm active:scale-90 transition-all text-xl"
        >
          ‹
        </button>
        <h2 className="text-bark font-semibold text-lg capitalize">{formatDateNL(date)}</h2>
      </div>

      {/* Step progress — both filled */}
      <div className="flex gap-2">
        <div className="h-1.5 flex-1 rounded-full bg-amber" />
        <div className="h-1.5 flex-1 rounded-full bg-amber" />
      </div>

      {/* Prompt cards */}
      <PromptCard icon={ICONS[0]} prompt={prompts[0]} value={log}        onChange={setLog}        onRefresh={() => cyclePrompt(0)} />
      <PromptCard icon={ICONS[1]} prompt={prompts[1]} value={inspiratie} onChange={setInspiratie} onRefresh={() => cyclePrompt(1)} />
      <PromptCard icon={ICONS[2]} prompt={prompts[2]} value={dankbaar}   onChange={setDankbaar}   onRefresh={() => cyclePrompt(2)} />

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full py-4 rounded-2xl text-lg font-semibold bg-amber text-cream shadow-md active:scale-95 transition-all duration-150 select-none disabled:opacity-60"
      >
        {saving ? 'Opslaan...' : 'Opslaan ✓'}
      </button>
    </div>
  )
}
