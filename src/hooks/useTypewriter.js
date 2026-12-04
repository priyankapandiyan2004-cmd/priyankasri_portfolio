import { useEffect, useState } from 'react'

export default function useTypewriter(lines, enabled = true) {
  const [text, setText] = useState(enabled ? '' : lines[0] ?? '')

  useEffect(() => {
    if (!enabled) {
      setText(lines[0] ?? '')
      return undefined
    }

    let line = 0
    let char = 0
    let deleting = false
    let timer

    const tick = () => {
      const current = lines[line] ?? ''
      if (!deleting) {
        char += 1
        setText(current.slice(0, char))
        if (char >= current.length) {
          deleting = false
          timer = window.setTimeout(() => {
            deleting = true
            tick()
          }, 2400)
          return
        }
      } else {
        char -= 1
        setText(current.slice(0, char))
        if (char <= 0) {
          deleting = false
          line = (line + 1) % lines.length
        }
      }
      timer = window.setTimeout(tick, deleting ? 14 : 28)
    }

    timer = window.setTimeout(tick, 600)
    return () => window.clearTimeout(timer)
  }, [lines, enabled])

  return text
}
