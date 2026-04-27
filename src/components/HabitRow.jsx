export default function HabitRow({ icon, label, type, value, onChange, unit, step, placeholder }) {
  if (type === 'checkbox') {
    return (
      <div className="flex items-center justify-between py-1">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <span className="text-bark font-medium text-base">{label}</span>
        </div>
        <button
          onClick={() => onChange(!value)}
          className={`relative w-14 h-8 rounded-full transition-colors duration-200 flex-shrink-0 ${
            value ? 'bg-sage' : 'bg-blush'
          }`}
        >
          <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            value ? 'translate-x-7' : 'translate-x-1'
          }`} />
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between py-1 gap-4">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="text-bark font-medium text-base">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value}
          onChange={e => onChange(e.target.value)}
          step={step}
          placeholder={placeholder}
          inputMode="decimal"
          className="bg-cream border border-blush rounded-xl px-3 py-2 text-right text-bark w-28
                     focus:outline-none focus:border-amber transition-colors text-base"
        />
        {unit && <span className="text-bark-light text-sm whitespace-nowrap">{unit}</span>}
      </div>
    </div>
  )
}
