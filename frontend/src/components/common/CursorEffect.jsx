
import { useEffect, useRef } from 'react'

function CursorEffect() {
  const cursorRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const glow = glowRef.current

    if (!cursor || !glow) return

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event

      cursor.style.transform =
        `translate3d(${clientX}px, ${clientY}px, 0)`

      glow.style.transform =
        `translate3d(${clientX}px, ${clientY}px, 0)`
    }

    const handleMouseOver = (event) => {
      if (event.target.closest('button, a, input, select, textarea')) {
        glow.classList.add('cursor-hover')
      } else {
        glow.classList.remove('cursor-hover')
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <>
      <div
        ref={glowRef}
        className="liquid-cursor-glow"
      />

      <div
        ref={cursorRef}
        className="liquid-cursor-dot"
      />
    </>
  )
}

export default CursorEffect
