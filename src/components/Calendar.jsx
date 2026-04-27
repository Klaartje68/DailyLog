import { useState, useRef } from 'react'
import { todayStr } from '../lib/dates'

const MONTHS_NL = [
  'januari','februari','maart','april','mei','juni',
  'juli','augustus','september','oktober','november','december',
]
const DAYS_NL = ['ma','di','wo','do','vr','za','zo']

function ymdToStr(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function mondayFirst(jsDay) {
  return (jsDay + 6) % 7
}

function CalendarMonth({ year, month, entryDates, onDayClick, today }) {
  const firstDayIndex = mondayFirst(new Date(year, month, 1).getDay())
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []

  for (let i = 0; i < firstDayIndex; i++) {
    cells.push(<div key={`pad-${i}`} />)
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const ds = ymdToStr(year, month, d)
    const isToday = ds === today
    const hasEntry = entryDates.has(ds)
    const isFuture = ds > today

    let cls = 'flex items-center justify-center rounded-lg text-sm font-medium select-none transition-transform duration-100 '

    if (isFuture) {
      cls += 'text-bark-light/20'
    } else if (isToday && hasEntry) {
      cls += 'bg-sage text-cream ring-2 ring-sage-dark cursor-pointer active:scale-90'
    } else if (isToday) {
      cls += 'bg-amber/20 text-amber-dark ring-2 ring-amber font-bold cursor-pointer active:scale-90'
    } else if (hasEntry) {
      cls += 'bg-sage/60 text-sage-dark cursor-pointer active:scale-90'
    } else {
      cls += 'text-bark-light/50 cursor-pointer active:scale-90'
    }

    cells.push(
      <div
        key={ds}
        className={cls}
        style={{ aspectRatio: '1' }}
        onClick={() => !isFuture && onDayClick(ds)}
      >
        {d}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-7 gap-1">
      {DAYS_NL.map(d => (
        <div key={d} className="text-center text-xs text-bark-light/50 font-medium py-1">{d}</div>
      ))}
      {cells}
    </div>
  )
}

export default function Calendar({ entryDates, onDayClick }) {
  const now = new Date()
  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())
  const today = todayStr()
  const touchStartX = useRef(null)

  const isCurrentMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth()

  const goPrev = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }

  const goNext = () => {
    if (isCurrentMonth) return
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  const handleTouchStart = e => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd = e => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 50) { dx > 0 ? goPrev() : goNext() }
    touchStartX.current = null
  }

  return (
    <div
      className="card select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goPrev}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-bark-light hover:bg-warm active:scale-90 transition-all"
        >
          ‹
        </button>
        <h2 className="text-bark font-semibold capitalize text-base">
          {MONTHS_NL[viewMonth]} {viewYear}
        </h2>
        <button
          onClick={goNext}
          disabled={isCurrentMonth}
          className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${
            isCurrentMonth
              ? 'text-bark-light/20'
              : 'text-bark-light hover:bg-warm active:scale-90'
          }`}
        >
          ›
        </button>
      </div>

      <CalendarMonth
        year={viewYear}
        month={viewMonth}
        entryDates={entryDates}
        onDayClick={onDayClick}
        today={today}
      />
    </div>
  )
}
