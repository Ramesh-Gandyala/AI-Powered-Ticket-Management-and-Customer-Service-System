import { useEffect, useRef } from 'react'

const REACH = 190 // how close the cursor must be to connect to a dot

function DotNetwork() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const mouse = { x: -9999, y: -9999 }
    let dots = []
    let frame

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.round((window.innerWidth * window.innerHeight) / 14000)
      dots = Array.from({ length: count }, () => {
        const vx = (Math.random() - 0.5) * 0.3
        const vy = (Math.random() - 0.5) * 0.3
        return {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx, vy, baseX: vx, baseY: vy,
          size: Math.random() * 1.2 + 1,
        }
      })
    }

    const line = (a, b, strength) => {
      ctx.strokeStyle = `rgba(170, 210, 255, ${strength})`
      ctx.lineWidth = strength * 2
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }

    const draw = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      ctx.clearRect(0, 0, width, height)
      const near = []

      for (const dot of dots) {
        const dx = dot.x - mouse.x
        const dy = dot.y - mouse.y
        const distance = Math.hypot(dx, dy) || 1

        // Push dots away from the cursor
        if (distance < REACH) {
          const push = (1 - distance / REACH) * 0.12
          dot.vx += (dx / distance) * push
          dot.vy += (dy / distance) * push
          near.push({ dot, distance })
        }

        // Ease back to the normal slow drift
        dot.vx += (dot.baseX - dot.vx) * 0.03
        dot.vy += (dot.baseY - dot.vy) * 0.03
        dot.x = (dot.x + dot.vx + width) % width
        dot.y = (dot.y + dot.vy + height) % height

        ctx.fillStyle = 'rgba(210, 232, 255, 0.7)'
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Join the cursor and the two nearest dots into a triangle
      near.sort((a, b) => a.distance - b.distance)
      if (near.length >= 2) {
        const [a, b] = near
        const fade = (d) => Math.max(0, 1 - d / REACH)
        line(mouse, a.dot, fade(a.distance))
        line(mouse, b.dot, fade(b.distance))
        line(a.dot, b.dot, Math.min(fade(a.distance), fade(b.distance)))
      }

      frame = requestAnimationFrame(draw)
    }

    const move = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }
    const leave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}

export default DotNetwork
