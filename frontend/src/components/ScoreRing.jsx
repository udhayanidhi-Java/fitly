import { useEffect, useState } from 'react'

export default function ScoreRing({ value = 0, size = 164, label = 'of 100' }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setShown(value), 80)
    return () => clearTimeout(t)
  }, [value])

  return (
    <div className="a-ring">
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
        <circle className="a-ring-track" cx="60" cy="60" r="52" fill="none" strokeWidth="9" />
        <circle
          className="a-ring-bar"
          cx="60"
          cy="60"
          r="52"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${shown} 100`}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div className="a-ring-center">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}