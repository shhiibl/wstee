import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Message.module.css'

gsap.registerPlugin(ScrollTrigger)

function useReveal(ref, overrides = {}) {
  useEffect(() => {
    if (!ref.current) return
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 88%',
      once: true,
      onEnter() {
        gsap.to(ref.current, {
          opacity: 1,
          y: 0,
          scaleY: ref.current.dataset.divider ? 1 : undefined,
          duration: noMotion ? 0.01 : 1.1,
          ease: 'power3.out',
          ...overrides,
        })
      },
    })

    return () => st.kill()
  }, [])
}

/* Individual reveal wrappers */
function Reveal({ children, tag: Tag = 'div', className, overrides = {}, ...props }) {
  const ref = useRef(null)
  useReveal(ref, overrides)
  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  )
}

export default function Message() {
  return (
    <section className={styles.section} aria-label="Birthday message">

      <Reveal tag="p" className={styles.eyebrow}>
        — A Birthday Wish —
      </Reveal>

      <Reveal tag="h1" className={styles.headline} overrides={{ duration: 1.4, delay: 0.05 }}>
        Happy 19th Birthday.
      </Reveal>

      <Reveal tag="div" className={styles.divider} overrides={{ duration: 1, delay: 0.1 }} data-divider="true" aria-hidden="true" />

      <div className={styles.body}>
        <Reveal tag="p" className={styles.to} overrides={{ delay: 0.05 }}>
          To
        </Reveal>

        <Reveal tag="span" className={styles.username} overrides={{ delay: 0.08 }}>
          Waste_Historian_4772
        </Reveal>

        <Reveal tag="p" className={styles.para} overrides={{ delay: 0.1 }}>
          I don't know much about you, but I hope this new chapter brings you
          happiness, beautiful experiences, unexpected opportunities and countless
          reasons to smile.
        </Reveal>

        <Reveal tag="p" className={styles.para} overrides={{ delay: 0.2 }}>
          Wishing you an amazing year ahead.<br />Enjoy your day.
        </Reveal>
      </div>
    </section>
  )
}
