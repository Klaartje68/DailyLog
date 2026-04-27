import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getAllEntries } from '../lib/db'
import { calculateStreak, formatDateNL } from '../lib/dates'

export default function RewardScreen() {
  const { date } = useParams()
  const navigate = useNavigate()
  const [streak, setStreak] = useState(0)
  const [pastEntry, setPastEntry] = useState(null)

  useEffect(() => {
    getAllEntries().then(entries => {
      const dateSet = new Set(entries.map(e => e.date))
      setStreak(calculateStreak(dateSet))

      const candidates = entries.filter(
        e => e.date !== date && (e.log || e.inspiratie || e.dankbaar)
      )
      if (candidates.length > 0) {
        setPastEntry(candidates[Math.floor(Math.random() * candidates.length)])
      }
    })
  }, [date])

  return (
    <div className="screen gap-6">
      {/* Confirmation */}
      <div className="flex flex-col items-center text-center pt-8 gap-3">
        <div className="text-6xl">✨</div>
        <h2 className="text-bark font-serif text-2xl font-semibold">Opgeslagen!</h2>
        {streak > 0 && (
          <p className="text-amber-dark font-semibold">
            🔥 {streak} {streak === 1 ? 'dag' : 'dagen'} op rij
          </p>
        )}
      </div>

      {/* Random past entry */}
      {pastEntry && (
        <div className="card">
          <p className="text-bark-light text-xs font-semibold uppercase tracking-wide mb-3">
            Weet je nog... {formatDateNL(pastEntry.date)}
          </p>
          {pastEntry.log && (
            <p className="text-bark text-sm leading-relaxed mb-2">{pastEntry.log}</p>
          )}
          {pastEntry.inspiratie && (
            <p className="text-bark-light text-sm leading-relaxed italic">⚡ {pastEntry.inspiratie}</p>
          )}
          {pastEntry.dankbaar && (
            <p className="text-bark-light text-sm leading-relaxed italic">✨ {pastEntry.dankbaar}</p>
          )}
        </div>
      )}

      <button
        onClick={() => navigate('/')}
        className="w-full py-4 rounded-2xl text-lg font-semibold bg-amber text-cream shadow-md active:scale-95 transition-all duration-150 select-none"
      >
        Terug naar home
      </button>
    </div>
  )
}
