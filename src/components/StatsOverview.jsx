import { useMemo } from 'react'
import {
  getCategoryMeta,
  getGradientStyle,
  getProgressStyle,
  STAT_CARDS,
} from '../config/categories'
import { calculateStreak, getTodayKey } from '../utils/dateUtils'
import ProgressBar from './ProgressBar'

const overviewColors = {
  from: '#10b981',
  to: '#0d9488',
  accent: '#10b981',
  light: '#6ee7b7',
  badgeBg: 'rgba(16, 185, 129, 0.18)',
  badgeText: '#a7f3d0',
  shadow: 'rgba(16, 185, 129, 0.35)',
}

export default function StatsOverview({ habits }) {
  const today = getTodayKey()

  const stats = useMemo(() => {
    const completedToday = habits.filter((habit) =>
      habit.completedDates.includes(today),
    ).length
    const bestStreak = habits.reduce(
      (max, habit) => Math.max(max, calculateStreak(habit.completedDates)),
      0,
    )
    const dailyProgress =
      habits.length === 0 ? 0 : Math.round((completedToday / habits.length) * 100)

    return {
      total: habits.length,
      completedToday,
      bestStreak,
      dailyProgress,
    }
  }, [habits, today])

  const values = {
    total: stats.total,
    completed: `${stats.completedToday} / ${stats.total}`,
    streak: `${stats.bestStreak} days`,
    progress: `${stats.dailyProgress}%`,
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STAT_CARDS.map((card) => (
        <div
          key={card.key}
          className="group relative overflow-hidden rounded-3xl p-5 text-white transition hover:-translate-y-1"
          style={{
            ...getGradientStyle(card.colors),
            boxShadow: `0 20px 40px -15px ${card.colors.shadow}`,
          }}
        >
          <div className="absolute -right-3 -top-3 text-6xl opacity-20">{card.icon}</div>
          <p className="text-sm font-medium text-white/80">{card.label}</p>
          <p className="mt-2 text-3xl font-black tracking-tight">{values[card.key]}</p>
          {card.key === 'progress' && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={getProgressStyle({ from: '#ffffff', to: '#dbeafe' }, stats.dailyProgress)}
              />
            </div>
          )}
        </div>
      ))}

      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl backdrop-blur sm:col-span-2 xl:col-span-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Today&apos;s Overview</h3>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: overviewColors.badgeBg,
              color: overviewColors.badgeText,
            }}
          >
            Keep going!
          </span>
        </div>
        <ProgressBar
          value={stats.dailyProgress}
          label="Daily completion rate"
          colors={overviewColors}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {habits.slice(0, 5).map((habit) => {
            const meta = getCategoryMeta(habit.category)
            const done = habit.completedDates.includes(today)
            return (
              <span
                key={habit.id}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition"
                style={
                  done
                    ? {
                        backgroundColor: meta.colors.badgeBg,
                        color: meta.colors.badgeText,
                        boxShadow: `0 0 16px ${meta.colors.shadow}`,
                      }
                    : {
                        backgroundColor: 'rgba(51, 65, 85, 0.6)',
                        color: '#94a3b8',
                      }
                }
              >
                <img
                  src={meta.image}
                  alt=""
                  className="h-4 w-4 rounded-full object-cover"
                />
                {habit.category}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
