import { addDays, getTodayKey } from '../utils/dateUtils'

function buildStreakDates(days, includeToday) {
  const today = getTodayKey()
  const startOffset = includeToday ? 0 : 1
  const dates = []

  for (let i = 0; i < days; i += 1) {
    dates.push(addDays(today, -(startOffset + i)))
  }

  return dates
}

export const CATEGORIES = [
  'Health',
  'Study',
  'Exercise',
  'Reading',
  'Programming',
  'Other',
]

export const CATEGORY_META = {
  Health: {
    color: 'emerald',
    emoji: '💧',
   image:
     '/images/health.jpg',
  },
  Study: {
    color: 'violet',
    emoji: '📚',
    image:
      '/images/study.jpg',
  },
  Exercise: {
    color: 'sky',
    emoji: '🏃',
    image:
      '/images/exercise.avif',
  },
  Reading: {
    color: 'amber',
    emoji: '📖',
    image:
      '/images/reading.avif',
  },
  Programming: {
    color: 'indigo',
    emoji: '💻',
    image:
     '/images/programing.avif',
  },
  Other: {
    color: 'rose',
    emoji: '✨',
    image:
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=600&q=80',
  },
}

export const HERO_IMAGE =
'/images/hero.avif'

export function getDefaultHabits() {
  const today = getTodayKey()

  return [
    {
      id: 'habit-water',
      name: 'Drink 8 glasses of water',
      category: 'Health',
      color: 'emerald',
      image: CATEGORY_META.Health.image,
      completedDates: buildStreakDates(7, true),
      createdAt: addDays(today, -14),
    },
    {
      id: 'habit-react',
      name: 'Study React for 1 hour',
      category: 'Study',
      color: 'violet',
      image: CATEGORY_META.Study.image,
      completedDates: buildStreakDates(7, true),
      createdAt: addDays(today, -14),
    },
    {
      id: 'habit-walk',
      name: 'Walk for 30 minutes',
      category: 'Exercise',
      color: 'sky',
      image: CATEGORY_META.Exercise.image,
      completedDates: buildStreakDates(7, true),
      createdAt: addDays(today, -14),
    },
    {
      id: 'habit-read',
      name: 'Read 20 pages',
      category: 'Reading',
      color: 'amber',
      image: CATEGORY_META.Reading.image,
      completedDates: buildStreakDates(7, false),
      createdAt: addDays(today, -14),
    },
    {
      id: 'habit-code',
      name: 'Practice coding',
      category: 'Programming',
      color: 'indigo',
      image: CATEGORY_META.Programming.image,
      completedDates: buildStreakDates(7, false),
      createdAt: addDays(today, -14),
    },
  ]
}
