import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './HeroTransform.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function HeroTransform() {
  const sectionRef    = useRef(null)
  const stickyRef     = useRef(null)
  const digit8Ref     = useRef(null)
  const digit9Ref     = useRef(null)
  const morphRef      = useRef(null)
  const hintRef       = useRef(null)
  const bgRef         = useRef(null)
  const goldLineRef   = useRef(null)
  const wrapperRef    = useRef(null)

  /* Keep morph container same width as digit-8 so layout is stable */
  const syncSize = () => {
    if (!digit8Ref.current || !morphRef.current) return
    const r = digit8Ref.current.getBoundingClientRect()
    morphRef.current.style.width  = r.width  + 'px'
    morphRef.current.style.height = r.height + 'px'
  }

  useEffect(() => {
    document.fonts.ready.then(syncSize)
    window.addEventListener('resize', syncSize)
    return () => window.removeEventListener('resize', syncSize)
  }, [])

  useEffect(() => {
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /* ── Set initial states ── */
    gsap.set(wrapperRef.current,  { opacity: 0, y: 20, scale: 0.97 })
    gsap.set(hintRef.current,     { opacity: 0 })
    gsap.set(digit8Ref.current,   { opacity: 1, scale: 1,    filter: 'blur(0px)' })
    gsap.set(digit9Ref.current,   { opacity: 0, scale: 1.08, filter: 'blur(14px)' })
    gsap.set(goldLineRef.current, { opacity: 0, width: 0 })

    if (noMotion) {
      gsap.set(wrapperRef.current, { opacity: 1, y: 0, scale: 1 })
      gsap.set(digit8Ref.current,  { opacity: 0 })
      gsap.set(digit9Ref.current,  { opacity: 1, scale: 1, filter: 'blur(0px)' })
      return
    }

    /* ── Entrance animation ── */
    const entrance = gsap.timeline({ delay: 0.3 })
    entrance
      .to(wrapperRef.current, {
        opacity: 1, y: 0, scale: 1,
        duration: 1.6, ease: 'power3.out',
      })
      .to(hintRef.current, {
        opacity: 1, duration: 1, ease: 'power2.out',
      }, '-=0.5')

    /* ── Scroll-linked morph: triggers over the tall section ── */
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate(self) {
        const p = self.progress  // 0 → 1

        /* Background glow intensifies */
        gsap.set(bgRef.current, { opacity: Math.min(p * 1.8, 0.9) })

        /* Phase 1 — 0 to 0.4: "8" blurs & fades out, hint fades out */
        if (p < 0.4) {
          const t = p / 0.4
          gsap.set(hintRef.current,  { opacity: Math.max(1 - t * 2.5, 0) })
          gsap.set(digit8Ref.current, {
            opacity: 1 - t,
            scale:   1 - t * 0.05,
            filter: `blur(${t * 20}px)`,
          })
          gsap.set(digit9Ref.current, {
            opacity: 0, scale: 1.08, filter: 'blur(14px)',
          })
        }

        /* Phase 2 — 0.4 to 0.75: "9" sharpens & settles in */
        else if (p < 0.75) {
          const t = (p - 0.4) / 0.35
          gsap.set(digit8Ref.current, { opacity: 0, scale: 0.95, filter: 'blur(20px)' })
          gsap.set(digit9Ref.current, {
            opacity: t,
            scale:   1.08 - t * 0.08,
            filter: `blur(${(1 - t) * 14}px)`,
          })
        }

        /* Phase 3 — 0.75 to 1: gold line appears, all settled */
        else {
          const t = (p - 0.75) / 0.25
          gsap.set(digit8Ref.current, { opacity: 0, scale: 0.95, filter: 'blur(20px)' })
          gsap.set(digit9Ref.current, { opacity: 1, scale: 1,    filter: 'blur(0px)' })
          gsap.set(goldLineRef.current, {
            opacity: t * 0.65,
            width:   `${t * 160}%`,
          })
        }
      },
    })

    return () => {
      entrance.kill()
      st.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Birthday hero"
    >
      <div ref={stickyRef} className={styles.sticky}>

        {/* Ambient glow */}
        <div ref={bgRef} className={styles.bg} aria-hidden="true" />

        {/* Number */}
        <div
          ref={wrapperRef}
          className={styles.numberWrapper}
          role="img"
          aria-label="18 transforming to 19"
        >
          <span className={styles.digit1}>1</span>

          {/* Morph container — fixed size to prevent layout shift */}
          <div ref={morphRef} className={styles.morphContainer}>
            <span ref={digit8Ref} className={styles.digit8} aria-hidden="true">8</span>
            <span ref={digit9Ref} className={styles.digit9} aria-hidden="true">9</span>
          </div>

          {/* Gold underline accent */}
          <div ref={goldLineRef} className={styles.goldLine} aria-hidden="true" />
        </div>

        {/* Scroll hint */}
        <div ref={hintRef} className={styles.hint} aria-hidden="true">
          <span>Scroll to begin</span>
          <div className={styles.scrollLine} />
        </div>
      </div>
    </section>
  )
}
