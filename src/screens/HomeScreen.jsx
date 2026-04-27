import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllEntries } from '../lib/db'
import { todayStr } from '../lib/dates'
import Calendar from '../components/Calendar'

export default function HomeScreen() {
  const [entryDates, setEntryDates] = useState(new Set())
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const today = todayStr()
  const todayLogged = entryDates.has(today)

  useEffect(() => {
    getAllEntries().then(entries => {
      setEntryDates(new Set(entries.map(e => e.date)))
      setLoading(false)
    })
  }, [])

  return (
    <div className="screen gap-5">
      {/* Illustration */}
      <div className="card p-0 overflow-hidden shadow-md">
        <img
          src={`${import.meta.env.BASE_URL}cozy.png`}
          alt="Gezellig schrijven"
          className="w-full object-cover"
          style={{ maxHeight: '220px', objectPosition: 'center 25%' }}
        />
      </div>

      {/* Today CTA */}
      <button
        className={`w-full py-4 rounded-2xl text-lg font-semibold shadow-md transition-all duration-150 active:scale-95 select-none ${
          todayLogged
            ? 'bg-sage text-cream'
            : 'bg-amber text-cream'
        }`}
        onClick={() => navigate(`/habits/${today}`)}
      >
        {todayLogged
          ? '✓ Vandaag al geschreven — bekijk opnieuw'
          : '✏️  Begin met schrijven'}
      </button>

      {/* Calendar heatmap */}
      {!loading && (
        <Calendar entryDates={entryDates} onDayClick={ds => navigate(`/habits/${ds}`)} />
      )}

      {loading && (
        <div className="flex justify-center py-8">
          <div className="w-6 h-6 rounded-full border-2 border-amber border-t-transparent animate-spin" />
        </div>
      )}
    </div>
  )
}
