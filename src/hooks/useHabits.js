import { useEffect, useState } from 'react'
import { CATEGORY_META, getDefaultHabits } from '../data/seedHabits'
import { getTodayKey } from '../utils/dateUtils'

const STORAGE_KEY = 'habit-tracker-data-v2'

function createId() {
  return crypto.randomUUID()
}

function loadHabits() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return getDefaultHabits()
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed) || parsed.length === 0) return getDefaultHabits()
    if (!parsed[0]?.category) return getDefaultHabits()
    return parsed
  } catch {
    return getDefaultHabits()
  }
}

export function useHabits() {
  const [habits, setHabits] = useState(loadHabits)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  function addHabit(name, category = 'Other') {
    const trimmed = name.trim()
    if (!trimmed) {
      return { ok: false, error: 'Habit name cannot be empty.' }
    }
    if (trimmed.length > 60) {
      return { ok: false, error: 'Habit name must be 60 characters or fewer.' }
    }
    if (habits.some((habit) => habit.name.toLowerCase() === trimmed.toLowerCase())) {
      return { ok: false, error: 'You already have a habit with this name.' }
    }

    const meta = CATEGORY_META[category] ?? CATEGORY_META.Other

    const newHabit = {
      id: createId(),
      name: trimmed,
      category,
      color: meta.color,
      image: meta.image,
      completedDates: [],
      createdAt: getTodayKey(),
    }

    setHabits((prev) => [...prev, newHabit])
    return { ok: true }
  }

  function updateHabit(id, name) {
    const trimmed = name.trim()
    if (!trimmed) {
      return { ok: false, error: 'Habit name cannot be empty.' }
    }
    if (trimmed.length > 60) {
      return { ok: false, error: 'Habit name must be 60 characters or fewer.' }
    }
    if (
      habits.some(
        (habit) => habit.id !== id && habit.name.toLowerCase() === trimmed.toLowerCase(),
      )
    ) {
      return { ok: false, error: 'You already have a habit with this name.' }
    }

    setHabits((prev) =>
      prev.map((habit) => (habit.id === id ? { ...habit, name: trimmed } : habit)),
    )
    return { ok: true }
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((habit) => habit.id !== id))
  }

  function toggleCompletion(id, dateKey = getTodayKey()) {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit

        const hasDate = habit.completedDates.includes(dateKey)
        const completedDates = hasDate
          ? habit.completedDates.filter((date) => date !== dateKey)
          : [...habit.completedDates, dateKey]

        return { ...habit, completedDates }
      }),
    )
  }

  function resetToDefaults() {
    setHabits(getDefaultHabits())
  }

  return {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleCompletion,
    resetToDefaults,
  }
}
