import { useRef, useState } from 'react'
import { getCategoryMeta } from '../config/categories'
import { calculateStreak, calculateWeeklyProgress, getTodayKey } from '../utils/dateUtils'
import CompletionBurst from './CompletionBurst'
import HabitForm from './HabitForm'
import ProgressBar from './ProgressBar'

export default function HabitCard({ habit, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [burstOrigin, setBurstOrigin] = useState(null)
  const toggleRef = useRef(null)
  const today = getTodayKey()
  const isCompletedToday = habit.completedDates.includes(today)
  const streak = calculateStreak(habit.completedDates)
  const weeklyProgress = calculateWeeklyProgress(habit.completedDates)
  const meta = getCategoryMeta(habit.category)
  const { colors } = meta

  function handleUpdate(name) {
    const result = onUpdate(habit.id, name)
    if (result?.ok !== false) {
      setIsEditing(false)
    }
    return result
  }

  function handleToggle() {
    if (!isCompletedToday && toggleRef.current) {
      const rect = toggleRef.current.getBoundingClientRect()
      setBurstOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      })
    }
    onToggle(habit.id)
  }

  return (
    <>
      <article
        className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
        style={{
          boxShadow: `0 20px 40px -20px ${colors.shadow}`,
        }}
      >
        <div className="relative h-40 overflow-hidden sm:h-44">
          <img
            src={habit.image ?? meta.image}
            alt={habit.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.25) 55%, transparent)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background: `linear-gradient(135deg, ${colors.from}55, transparent 60%)`,
            }}
          />

          <div className="absolute left-4 top-4">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold backdrop-blur-md"
              style={{
                backgroundColor: colors.badgeBg,
                color: colors.badgeText,
                border: `1px solid ${colors.accent}55`,
              }}
            >
              <span>{meta.emoji}</span>
              {habit.category}
            </span>
          </div>

          {isCompletedToday && (
            <div
              className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg"
              style={getGradientStyle(colors)}
            >
              Done today ✓
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-1 items-start gap-3">
              <button
                ref={toggleRef}
                type="button"
                onClick={handleToggle}
                aria-pressed={isCompletedToday}
                aria-label={isCompletedToday ? 'Mark habit incomplete' : 'Mark habit complete'}
                className="relative mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition duration-300"
                style={
                  isCompletedToday
                    ? {
                        background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
                        borderColor: 'transparent',
                        boxShadow: `0 0 20px ${colors.shadow}`,
                        transform: 'scale(1.08)',
                      }
                    : {
                        borderColor: `${colors.accent}88`,
                        backgroundColor: 'rgba(15, 23, 42, 0.6)',
                      }
                }
              >
                {isCompletedToday && (
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-white">
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 010 1.42l-7.25 7.25a1 1 0 01-1.42 0l-3.25-3.25a1 1 0 111.42-1.42l2.54 2.54 6.54-6.54a1 1 0 011.42 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>

              <div className="min-w-0 flex-1 space-y-3">
                {isEditing ? (
                  <HabitForm
                    initialValue={habit.name}
                    submitLabel="Save"
                    showCategory={false}
                    onSubmit={handleUpdate}
                  />
                ) : (
                  <div>
                    <h3 className="text-lg font-bold text-white">{habit.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {isCompletedToday
                        ? 'Amazing — you completed this today!'
                        : 'Tap the circle when you finish this habit'}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: colors.badgeBg,
                      color: colors.badgeText,
                    }}
                  >
                    🔥 {streak} day streak
                  </span>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                    {habit.completedDates.length} completions
                  </span>
                </div>

                <ProgressBar
                  value={weeklyProgress}
                  label="Weekly progress"
                  colors={colors}
                />
              </div>
            </div>

            {!isEditing && (
              <div className="flex gap-2 sm:flex-col">
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-xl border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete "${habit.name}"?`)) {
                      onDelete(habit.id)
                    }
                  }}
                  className="rounded-xl border border-rose-900/60 px-3 py-2 text-sm font-semibold text-rose-400 transition hover:bg-rose-950/40"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </article>

      {burstOrigin && (
        <CompletionBurst
          origin={burstOrigin}
          colors={colors}
          onDone={() => setBurstOrigin(null)}
        />
      )}
    </>
  )
}

function getGradientStyle(colors) {
  return {
    background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
  }
}
