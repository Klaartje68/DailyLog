import { useRef, useEffect } from 'react'

export default function PromptCard({ icon, prompt, value, onChange, onRefresh }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = 'auto'
      ref.current.style.height = ref.current.scrollHeight + 'px'
    }
  }, [value])

  const handleChange = e => {
    onChange(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = e.target.scrollHeight + 'px'
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="text-amber-dark font-medium text-sm leading-snug">
          {icon}{'  '}{prompt}
        </p>
        <button
          onClick={onRefresh}
          className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg
                     text-bark-light/50 hover:text-amber hover:bg-warm
                     active:scale-90 transition-all duration-100 text-base select-none"
          title="Andere vraag"
        >
          ↺
        </button>
      </div>
      <textarea
        ref={ref}
        value={value}
        onChange={handleChange}
        placeholder="Schrijf hier..."
        rows={3}
        className="w-full bg-transparent border-none outline-none text-bark text-base
                   resize-none leading-relaxed placeholder-bark-light/40"
        style={{ minHeight: '88px' }}
      />
    </div>
  )
}
