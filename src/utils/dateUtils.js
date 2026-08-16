export function formatDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(dateKey, amount) {
  const date = parseDateKey(dateKey)
  date.setDate(date.getDate() + amount)
  return formatDateKey(date)
}

export function getTodayKey() {
  return formatDateKey(new Date())
}

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

export function getMonthStartDay(year, month) {
  return new Date(year, month, 1).getDay()
}

export function calculateStreak(completedDates) {
  const completedSet = new Set(completedDates)
  const today = getTodayKey()
  const yesterday = addDays(today, -1)

  if (!completedSet.has(today) && !completedSet.has(yesterday)) {
    return 0
  }

  let cursor = completedSet.has(today) ? today : yesterday
  let streak = 0

  while (completedSet.has(cursor)) {
    streak += 1
    cursor = addDays(cursor, -1)
  }

  return streak
}

export function calculateWeeklyProgress(completedDates) {
  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay())
  weekStart.setHours(0, 0, 0, 0)

  const completedSet = new Set(completedDates)
  let completedThisWeek = 0

  for (let i = 0; i < 7; i += 1) {
    const day = new Date(weekStart)
    day.setDate(weekStart.getDate() + i)
    if (completedSet.has(formatDateKey(day))) {
      completedThisWeek += 1
    }
  }

  return Math.round((completedThisWeek / 7) * 100)
}

export function getMonthLabel(year, month) {
  return new Date(year, month, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  })
}

export function getWeekdayLabels() {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
}
