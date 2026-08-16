import { useMemo, useState } from 'react'
import Calendar from './components/Calendar'
import HabitCard from './components/HabitCard'
import HabitForm from './components/HabitForm'
import StatsOverview from './components/StatsOverview'
import { HERO_IMAGE } from './data/seedHabits'
import { useDarkMode } from './hooks/useDarkMode'
import { useHabits } from './hooks/useHabits'
import { calculateStreak, getTodayKey } from './utils/dateUtils'

export default function App() {
  const { habits, addHabit, updateHabit, deleteHabit, toggleCompletion } = useHabits()
  const { isDark, toggleDarkMode } = useDarkMode()
  const [selectedHabitId, setSelectedHabitId] = useState('all')

  const summary = useMemo(() => {
    const today = getTodayKey()
    const completedToday = habits.filter((habit) => habit.completedDates.includes(today)).length
    const bestStreak = habits.reduce(
      (max, habit) => Math.max(max, calculateStreak(habit.completedDates)),
      0,
    )
    const progress = habits.length ? Math.round((completedToday / habits.length) * 100) : 0
    return { completedToday, bestStreak, progress }
  }, [habits])

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <section className="relative overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Healthy lifestyle"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-slate-900/80 to-violet-900/85" />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8">
          <nav className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl backdrop-blur">
                🎯
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  HabitFlow
                </h1>
                <p className="text-sm text-emerald-100">Build better habits, every day</p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </nav>

          <div className="max-w-2xl">
            <p className="mb-2 inline-flex rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-100 backdrop-blur">
              Your daily dashboard
            </p>
            <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl">
              Track habits.
              <span className="block bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                Build streaks.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-200 sm:text-lg">
              Stay consistent with water, study, exercise, reading, and coding — all in one
              beautiful tracker.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6">
            <h3 className="mb-1 text-lg font-bold text-white">Add a New Habit</h3>
            <p className="mb-4 text-sm text-slate-200">Choose a category and start tracking today.</p>
            <HabitForm onSubmit={addHabit} />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
        <StatsOverview habits={habits} />

        <div className="grid gap-8 xl:grid-cols-5">
          <section className="space-y-5 xl:col-span-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Your Habits</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {habits.length} habits · {summary.completedToday} completed today ·{' '}
                  {summary.bestStreak}-day streak · {summary.progress}% progress
                </p>
              </div>
              <span className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
                {habits.length} active
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-1">
              {habits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggle={toggleCompletion}
                  onUpdate={updateHabit}
                  onDelete={deleteHabit}
                />
              ))}
            </div>
          </section>

          <div className="xl:col-span-2">
            <Calendar
              habits={habits}
              selectedHabitId={selectedHabitId}
              onSelectHabit={setSelectedHabitId}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 text-center dark:border-slate-800 dark:bg-slate-950">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          HabitFlow — Small steps. Big results. 💪
        </p>
      </footer>
    </div>
  )
}
