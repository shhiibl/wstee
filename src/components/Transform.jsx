import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Transform.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Transform() {
  const sectionRef   = useRef(null)
  const bgRef        = useRef(null)
  const digit8Ref    = useRef(null)
  const digit9Ref    = useRef(null)
  const goldLineRef  = useRef(null)
  const containerRef = useRef(null)
  const heroRef      = useRef(null)

  /* Sync morph container width to digit-8 so layout is stable */
  const syncSize = () => {
    if (!digit8Ref.current || !containerRef.current) return
    const r = digit8Ref.current.getBoundingClientRect()
    containerRef.current.style.width  = r.width  + 'px'
    containerRef.current.style.height = r.height + 'px'
  }

  useEffect(() => {
    document.fonts.ready.then(syncSize)
    window.addEventListener('resize', syncSize)
    return () => window.removeEventListener('resize', syncSize)
  }, [])

  useEffect(() => {
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /* Initial states */
    gsap.set(digit9Ref.current,   { opacity: 0, scale: 1.08, filter: 'blur(12px)' })
    gsap.set(digit8Ref.current,   { opacity: 1, scale: 1,    filter: 'blur(0px)'  })
    gsap.set(goldLineRef.current, { opacity: 0, width: 0 })

    if (noMotion) {
      gsap.set(digit8Ref.current, { opacity: 0 })
      gsap.set(digit9Ref.current, { opacity: 1, scale: 1, filter: 'blur(0px)' })
      return
    }

    /* Hero parallax + fade */
    const hero = document.querySelector('#hero-section')
    if (hero) {
      gsap.to(hero, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'center top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    /* Scroll-linked number morph */
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.4,
      onUpdate(self) {
        const p = self.progress

        gsap.set(bgRef.current, { opacity: Math.min(p * 2, 1) })

        if (p < 0.45) {
          const t = p / 0.45
          gsap.set(digit8Ref.current, {
            opacity: 1 - t,
            scale:   1 - t * 0.06,
            filter: `blur(${t * 18}px)`,
          })
          gsap.set(digit9Ref.current, {
            opacity: 0,
            scale:   1.08,
            filter:  'blur(12px)',
          })
        } else if (p < 0.78) {
          const t = (p - 0.45) / 0.33
          gsap.set(digit8Ref.current, { opacity: 0, scale: 0.94, filter: 'blur(18px)' })
          gsap.set(digit9Ref.current, {
            opacity: t,
            scale:   1.08 - t * 0.08,
            filter: `blur(${(1 - t) * 12}px)`,
          })
        } else {
          const t = (p - 0.78) / 0.22
          gsap.set(digit8Ref.current, { opacity: 0, scale: 0.94, filter: 'blur(18px)' })
          gsap.set(digit9Ref.current, { opacity: 1, scale: 1,    filter: 'blur(0px)'  })
          gsap.set(goldLineRef.current, {
            opacity: t * 0.7,
            width: `${t * 160}%`,
          })
        }
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Number transformation"
    >
      <div className={styles.sticky}>
        <div ref={bgRef} className={styles.bg} aria-hidden="true" />

        <div
          className={styles.numberWrapper}
          role="img"
          aria-label="18 transforming to 19"
        >
          <span className={styles.digit1}>1</span>

          <div ref={containerRef} className={styles.morphContainer}>
            <span ref={digit8Ref} className={styles.digit8} aria-hidden="true">8</span>
            <span ref={digit9Ref} className={styles.digit9} aria-hidden="true">9</span>
          </div>

          <div ref={goldLineRef} className={styles.goldLine} aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
