import { useEffect, useRef, useState } from 'react'

interface Props {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p'
}

export default function SplitText({ text, className = '', delay = 0, stagger = 0.025, as: As = 'span' }: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true)
            obs.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    // @ts-expect-error dynamic tag
    <As ref={ref} className={className}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className="split-char"
          style={{
            animationDelay: `${delay + i * stagger}s`,
            whiteSpace: ch === ' ' ? 'pre' : 'normal',
          }}
        >
          {ch}
        </span>
      ))}
    </As>
  )
}
