import { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'

const PARTICLE_COUNT = 14
const SYMBOLS = ['✦', '★', '✶', '•']

function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

export default function CompletionBurst({ origin, colors, onDone }) {
  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, index) => {
        const angle = (360 / PARTICLE_COUNT) * index + randomBetween(-18, 18)
        const distance = randomBetween(48, 96)
        const radians = (angle * Math.PI) / 180

        return {
          id: index,
          symbol: SYMBOLS[index % SYMBOLS.length],
          dx: Math.cos(radians) * distance,
          dy: Math.sin(radians) * distance,
          delay: randomBetween(0, 0.08),
          size: randomBetween(0.75, 1.35),
          spin: randomBetween(-180, 180),
        }
      }),
    [],
  )

  useEffect(() => {
    const timer = window.setTimeout(onDone, 950)
    return () => window.clearTimeout(timer)
  }, [onDone])

  if (!origin) return null

  return createPortal(
    <div className="completion-burst-layer" aria-hidden="true">
      <div
        className="completion-burst-core"
        style={{
          left: origin.x,
          top: origin.y,
          boxShadow: `0 0 30px ${colors.shadow}, 0 0 60px ${colors.from}`,
        }}
      />

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="completion-burst-particle"
          style={{
            left: origin.x,
            top: origin.y,
            color: particle.id % 2 === 0 ? colors.light : '#fff',
            fontSize: `${particle.size}rem`,
            animationDelay: `${particle.delay}s`,
            '--burst-x': `${particle.dx}px`,
            '--burst-y': `${particle.dy}px`,
            '--burst-spin': `${particle.spin}deg`,
          }}
        >
          {particle.symbol}
        </span>
      ))}

      <span
        className="completion-burst-ring"
        style={{
          left: origin.x,
          top: origin.y,
          borderColor: colors.accent,
          boxShadow: `0 0 20px ${colors.shadow}`,
        }}
      />
    </div>,
    document.body,
  )
}
