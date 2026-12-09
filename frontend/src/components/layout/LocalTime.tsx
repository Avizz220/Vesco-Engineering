'use client'

import { useEffect, useState } from 'react'

/**
 * Live clock (the visitor's local time and date), updated every second.
 * Renders nothing on the server so the markup matches during hydration.
 */
export default function LocalTime({ className, showDate = true }: { className?: string; showDate?: boolean }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (!now) return <span className={className}>&nbsp;</span>

  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
  const date = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <span className={`tabular-nums ${className ?? ''}`}>
      {time}
      {showDate && <span className="opacity-60"> · {date}</span>}
    </span>
  )
}
