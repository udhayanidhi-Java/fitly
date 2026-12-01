import { useEffect, useId, useState } from 'react'

export default function ScoreRing({ value = 0, size = 160, stroke = 10, label = '', delay = 0 }) {
  const [shown, setShown] = useState(0)
  const gradId = useId()
  const target = Math.max(0, Math.min(100, Number(value) || 0))

  useEffect(() => {
    let frame
    let start
    const duration = 1400
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (!start) start = now
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        setShown(Math.round(target * eased))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [target, delay])

  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (shown / 100) * c

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg
          width={size}
          height={size}
          style={{ transform: 'rotate(-90deg)', filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.35))' }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#8a8a8a" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 800,
            fontSize: size * 0.28,
            letterSpacing: '-0.03em',
          }}
        >
          {shown}
        </div>
      </div>
      {label && (
        <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          {label}
        </span>
      )}
    </div>
  )
}