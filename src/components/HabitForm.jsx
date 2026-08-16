import { useState } from 'react'
import { CATEGORIES } from '../data/seedHabits'

export default function HabitForm({
  onSubmit,
  submitLabel = 'Add Habit',
  initialValue = '',
  showCategory = true,
}) {
  const [name, setName] = useState(initialValue)
  const [category, setCategory] = useState('Health')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const result = showCategory ? onSubmit(name, category) : onSubmit(name)
    if (result?.ok === false) {
      setError(result.error)
      return
    }
    setError('')
    setName('')
    setCategory('Health')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 lg:flex-row">
        <input
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            if (error) setError('')
          }}
          placeholder="Enter a new habit..."
          maxLength={60}
          className="flex-1 rounded-2xl border border-white/20 bg-white/90 px-4 py-3.5 text-sm shadow-sm outline-none backdrop-blur transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 dark:border-slate-700 dark:bg-slate-900/90 dark:focus:border-emerald-400"
          aria-label="Habit name"
        />

        {showCategory && (
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-2xl border border-white/20 bg-white/90 px-4 py-3.5 text-sm shadow-sm outline-none backdrop-blur transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 dark:border-slate-700 dark:bg-slate-900/90"
            aria-label="Habit category"
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        )}

        <button
          type="submit"
          className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition hover:scale-[1.02] hover:from-emerald-600 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
        >
          {submitLabel}
        </button>
      </div>
      {error && (
        <p className="text-sm text-rose-200" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
