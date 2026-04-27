import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getEntry, saveEntry } from '../lib/db'
import { formatDateNL, todayStr } from '../lib/dates'
import HabitRow from '../components/HabitRow'

const DEFAULT_HABITS = { gewicht: '', stappen: '', cello: false, sporten: false }

export default function HabitScreen() {
  const { date } = useParams()
  const navigate = useNavigate()
  const isBackfill = date !== todayStr()
  const [habits, setHabits] = useState(DEFAULT_HABITS)

  useEffect(() => {
    getEntry(date).then(entry => {
      if (entry?.habits) {
        setHabits({
          gewicht: entry.habits.gewicht ?? '',
          stappen: entry.habits.stappen ?? '',
          cello: entry.habits.cello ?? false,
          sporten: entry.habits.sporten ?? false,
        })
      }
    })
  }, [date])

  const setHabit = (key, value) => setHabits(h => ({ ...h, [key]: value }))

  const handleNext = async () => {
    const existing = (await getEntry(date)) || {}
    await saveEntry({
      ...existing,
      id: date,
      date,
      habits: {
        gewicht: habits.gewicht === '' ? null : parseFloat(habits.gewicht),
        stappen: habits.stappen === '' ? null : parseInt(habits.stappen, 10),
        cello: habits.cello,
        sporten: habits.sporten,
      },
    })
    navigate(`/log/${date}`)
  }

  return (
    <div className="screen gap-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-bark-light hover:bg-warm active:scale-90 transition-all text-xl"
        >
          ‹
        </button>
        <div>
          {isBackfill && (
            <p className="text-amber-dark text-xs font-semibold uppercase tracking-wide">Geschiedenis</p>
          )}
          <h2 className="text-bark font-semibold text-lg capitalize">{formatDateNL(date)}</h2>
        </div>
      </div>

      {/* Step progress */}
      <div className="flex gap-2">
        <div className="h-1.5 flex-1 rounded-full bg-amber" />
        <div className="h-1.5 flex-1 rounded-full bg-blush" />
      </div>

      {/* Habits */}
      <div className="card flex flex-col gap-1">
        <HabitRow icon="🎻" label="Cello"    type="checkbox" value={habits.cello}    onChange={v => setHabit('cello', v)} />
        <div className="border-t border-blush/40 my-1" />
        <HabitRow icon="🏃" label="Sporten"  type="checkbox" value={habits.sporten}  onChange={v => setHabit('sporten', v)} />
        <div className="border-t border-blush/40 my-1" />
        <HabitRow icon="⚖️" label="Gewicht"  type="number"   value={habits.gewicht}  onChange={v => setHabit('gewicht', v)}  step="0.1" placeholder="0.0" />
        <div className="border-t border-blush/40 my-1" />
        <HabitRow icon="👟" label="Stappen"  type="number"   value={habits.stappen}  onChange={v => setHabit('stappen', v)}  step="100" placeholder="0" />
      </div>

      {/* Next */}
      <button
        onClick={handleNext}
        className="w-full py-4 rounded-2xl text-lg font-semibold bg-amber text-cream shadow-md active:scale-95 transition-all duration-150 select-none"
      >
        Volgende →
      </button>
    </div>
  )
}
