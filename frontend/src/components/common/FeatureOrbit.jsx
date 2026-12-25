import { useEffect, useRef, useState } from 'react'

const FEATURES = [
  'Ticket Tracking',
  'AI Assistant',
  'Customer Queries',
  'FAQs',
  'Agent Dashboard',
  'Notifications',
]

const RADIUS = 46 // % of the orbit box, the same as the outer circle
const LAP_SECONDS = 30 // time for one full round
const FALL_MS = 600 // time to fall into (or come out of) the button

function FeatureOrbit({ isChatOpen, onOpenChat }) {
  const [isFalling, setIsFalling] = useState(false)
  const chipRefs = useRef([])
  const hiddenRef = useRef(false)
  const timerRef = useRef(null)

  const hidden = isFalling || isChatOpen

  useEffect(() => {
    hiddenRef.current = hidden
  }, [hidden])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let angle = -Math.PI / 2
    let spread = 1 // 1 = on the circle, 0 = inside the button
    let last = performance.now()
    let frame

    const animate = (now) => {
      const elapsed = Math.min(now - last, 50)
      last = now

      const step = elapsed / FALL_MS
      spread = hiddenRef.current
        ? Math.max(0, spread - step)
        : Math.min(1, spread + step)

      // On screen, a decreasing angle moves anticlockwise
      if (!reduceMotion) angle -= (elapsed / (LAP_SECONDS * 1000)) * Math.PI * 2

      const eased = spread * spread * (3 - 2 * spread)

      chipRefs.current.forEach((chip, index) => {
        if (!chip) return
        const a = angle + (index * Math.PI * 2) / FEATURES.length
        chip.style.left = `${50 + Math.cos(a) * RADIUS * eased}%`
        chip.style.top = `${50 + Math.sin(a) * RADIUS * eased}%`
        chip.style.scale = 0.2 + 0.8 * eased
        chip.style.opacity = eased
      })

      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timerRef.current)
    }
  }, [])

  // Let the labels fall in first, then open the chatbot
  const handleClick = () => {
    if (hidden) return
    setIsFalling(true)
    timerRef.current = setTimeout(() => {
      onOpenChat()
      setIsFalling(false)
    }, FALL_MS)
  }

  return (
    <div className="tms-orbit">
      <span className="tms-ring" style={{ inset: '4%' }} />
      <span className="tms-ring" style={{ inset: '17%' }} />
      <span className="tms-ring border-dashed" style={{ inset: '29%' }} />

      {FEATURES.map((label, index) => (
        <span
          key={label}
          ref={(element) => {
            chipRefs.current[index] = element
          }}
          className="tms-chip"
          style={{ opacity: 0 }}
        >
          {label}
        </span>
      ))}

      <button type="button" onClick={handleClick} aria-label="Open ULTRON AI chat" className="tms-core z-10">
        TMS
        <small>Ask ULTRON</small>
      </button>
    </div>
  )
}

export default FeatureOrbit