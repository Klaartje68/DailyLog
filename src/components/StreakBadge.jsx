export default function StreakBadge({ streak }) {
  if (streak === 0) {
    return (
      <div className="flex items-center gap-2 bg-warm rounded-xl px-3 py-2 border border-blush">
        <span className="text-xl">📓</span>
        <span className="text-bark-light text-sm font-medium">Begin vandaag</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-amber/10 rounded-xl px-3 py-2 border border-amber/30">
      <span className="text-xl">🔥</span>
      <div className="flex flex-col leading-tight">
        <span className="text-amber-dark font-bold text-base">
          {streak} {streak === 1 ? 'dag' : 'dagen'}
        </span>
        <span className="text-bark-light text-xs">op rij</span>
      </div>
    </div>
  )
}
