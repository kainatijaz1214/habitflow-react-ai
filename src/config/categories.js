export const CATEGORY_CONFIG = {
  Health: {
    emoji: '💧',
    image: '/images/health.avif',
    colors: {
      from: '#34d399',
      to: '#059669',
      accent: '#10b981',
      light: '#6ee7b7',
      badgeBg: 'rgba(16, 185, 129, 0.18)',
      badgeText: '#a7f3d0',
      shadow: 'rgba(16, 185, 129, 0.45)',
    },
  },
  Study: {
    emoji: '📚',
    image: '/images/study.jpg',
    colors: {
      from: '#a78bfa',
      to: '#7c3aed',
      accent: '#8b5cf6',
      light: '#c4b5fd',
      badgeBg: 'rgba(139, 92, 246, 0.18)',
      badgeText: '#ddd6fe',
      shadow: 'rgba(139, 92, 246, 0.45)',
    },
  },
  Exercise: {
    emoji: '🏃',
    image: '/images/exercise.avif',
    colors: {
      from: '#38bdf8',
      to: '#0284c7',
      accent: '#0ea5e9',
      light: '#7dd3fc',
      badgeBg: 'rgba(14, 165, 233, 0.18)',
      badgeText: '#bae6fd',
      shadow: 'rgba(14, 165, 233, 0.45)',
    },
  },
  Reading: {
    emoji: '📖',
    image: '/images/reading.avif',
    colors: {
      from: '#fbbf24',
      to: '#d97706',
      accent: '#f59e0b',
      light: '#fcd34d',
      badgeBg: 'rgba(245, 158, 11, 0.18)',
      badgeText: '#fde68a',
      shadow: 'rgba(245, 158, 11, 0.45)',
    },
  },
  Programming: {
    emoji: '💻',
    image: '/images/programing.avif',
    colors: {
      from: '#818cf8',
      to: '#4f46e5',
      accent: '#6366f1',
      light: '#a5b4fc',
      badgeBg: 'rgba(99, 102, 241, 0.18)',
      badgeText: '#c7d2fe',
      shadow: 'rgba(99, 102, 241, 0.45)',
    },
  },
  Other: {
    emoji: '✨',
    image: '/images/hero.avif',
    colors: {
      from: '#fb7185',
      to: '#e11d48',
      accent: '#f43f5e',
      light: '#fda4af',
      badgeBg: 'rgba(244, 63, 94, 0.18)',
      badgeText: '#fecdd3',
      shadow: 'rgba(244, 63, 94, 0.45)',
    },
  },
}

export const CATEGORIES = Object.keys(CATEGORY_CONFIG)

export const HERO_IMAGE = '/images/hero.avif'

export const STAT_CARDS = [
  {
    key: 'total',
    label: 'Total Habits',
    icon: '📋',
    colors: { from: '#a855f7', to: '#7e22ce', shadow: 'rgba(168, 85, 247, 0.35)' },
  },
  {
    key: 'completed',
    label: 'Completed Today',
    icon: '✅',
    colors: { from: '#10b981', to: '#0d9488', shadow: 'rgba(16, 185, 129, 0.35)' },
  },
  {
    key: 'streak',
    label: 'Current Streak',
    icon: '🔥',
    colors: { from: '#f97316', to: '#ef4444', shadow: 'rgba(249, 115, 22, 0.35)' },
  },
  {
    key: 'progress',
    label: 'Progress',
    icon: '📈',
    colors: { from: '#3b82f6', to: '#2563eb', shadow: 'rgba(59, 130, 246, 0.35)' },
  },
]

export function getCategoryMeta(category = 'Other') {
  return CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG.Other
}

export function getCategoryColors(category = 'Other') {
  return getCategoryMeta(category).colors
}

export function getGradientStyle(colors) {
  return {
    background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
  }
}

export function getProgressStyle(colors, value) {
  return {
    width: `${Math.min(100, Math.max(0, value))}%`,
    background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
  }
}
