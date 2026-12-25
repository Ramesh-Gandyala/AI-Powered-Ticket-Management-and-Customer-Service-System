import { useEffect, useState } from 'react'

const PHRASES = [
  'resolving customer queries',
  'tracking every support ticket',
  'connecting customers with agents',
  'answering FAQs with ULTRON AI',
]

function TypedLine() {
  const [state, setState] = useState({ phrase: 0, length: 0, deleting: false })
  const { phrase, length, deleting } = state
  const text = PHRASES[phrase]

  useEffect(() => {
    const full = !deleting && length === text.length
    const delay = full ? 1500 : deleting ? 30 : 65

    const timer = setTimeout(() => {
      if (full) setState({ phrase, length, deleting: true })
      else if (deleting && length === 0)
        setState({ phrase: (phrase + 1) % PHRASES.length, length: 0, deleting: false })
      else setState({ phrase, length: length + (deleting ? -1 : 1), deleting })
    }, delay)

    return () => clearTimeout(timer)
  }, [phrase, length, deleting, text])

  return (
    <p className="mt-8 min-h-[24px] font-mono text-sm text-[#22C3E6]">
      &gt; {text.slice(0, length)}<span className="tms-caret" />
    </p>
  )
}

export default TypedLine