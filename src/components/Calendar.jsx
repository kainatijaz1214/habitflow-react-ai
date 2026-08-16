import { useMemo, useState } from 'react'
import {
  formatDateKey,
  getDaysInMonth,
  getMonthLabel,
  getMonthStartDay,
  getWeekdayLabels,
} from '../utils/dateUtils'

export default function Calendar({ habits, selectedHabitId, onSelectHabit }) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const completedDates = useMemo(() => {
    if (selectedHabitId === 'all') {
      return new Set(habits.flatMap((habit) => habit.completedDates))
    }
    const habit = habits.find((item) => item.id === selectedHabitId)
    return new Set(habit?.completedDates ?? [])
  }, [habits, selectedHabitId])

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const startDay = getMonthStartDay(viewYear, viewMonth)
  const weekdayLabels = getWeekdayLabels()
  const todayKey = formatDateKey(today)

  function shiftMonth(offset) {
    const next = new Date(viewYear, viewMonth + offset, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth())
  }

  const calendarCells = []
  for (let i = 0; i < startDay; i += 1) {
    calendarCells.push(null)
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    calendarCells.push(day)
  }

  return (
    <section className="sticky top-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4">
        <h2 className="text-xl font-bold text-white">Activity Calendar</h2>
        <p className="text-sm text-violet-100">See your completed days at a glance</p>
      </div>

      <div className="p-5">
        <select
          value={selectedHabitId}
          onChange={(event) => onSelectHabit(event.target.value)}
          className="mb-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950"
          aria-label="Filter calendar by habit"
        >
          <option value="all">All habits</option>
          {habits.map((habit) => (
            <option key={habit.id} value={habit.id}>
              {habit.name}
            </option>
          ))}
        </select>

        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold transition hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
            aria-label="Previous month"
          >
            ←
          </button>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {getMonthLabel(viewYear, viewMonth)}
          </h3>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold transition hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
            aria-label="Next month"
          >
            →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-bold uppercase tracking-wide text-slate-400">
          {weekdayLabels.map((label) => (
            <div key={label} className="py-1">
              {label}
            </div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-1.5">
          {calendarCells.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="aspect-square" />
            }

            const dateKey = formatDateKey(new Date(viewYear, viewMonth, day))
            const isCompleted = completedDates.has(dateKey)
            const isToday = dateKey === todayKey

            return (
              <div
                key={dateKey}
                className={`flex aspect-square items-center justify-center rounded-xl text-sm font-bold transition ${
                  isCompleted
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                } ${isToday ? 'ring-2 ring-violet-400 ring-offset-2 dark:ring-violet-500 dark:ring-offset-slate-900' : ''}`}
                title={isCompleted ? 'Completed' : 'Not completed'}
              >
                {day}
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-gradient-to-br from-emerald-400 to-teal-500" />
            Completed
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-slate-200 dark:bg-slate-700" />
            Missed
          </span>
        </div>
      </div>
    </section>
  )
}
