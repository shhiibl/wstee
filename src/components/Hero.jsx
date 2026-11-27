import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const numRef     = useRef(null)
  const hintRef    = useRef(null)

  useEffect(() => {
    const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (noMotion) {
      gsap.set([numRef.current, hintRef.current], { opacity: 1, y: 0, scale: 1 })
      return
    }

    /* Entrance */
    const tl = gsap.timeline({ delay: 0.3 })
    tl.to(numRef.current, {
        opacity: 1, y: 0, scale: 1,
        duration: 1.6, ease: 'power3.out',
      })
      .to(hintRef.current, {
        opacity: 1, duration: 1, ease: 'power2.out',
      }, '-=0.4')

    /* Parallax */
    const st1 = gsap.to(numRef.current, {
      y: '-12%', ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top', end: 'bottom top',
        scrub: true,
      },
    })

    /* Fade section out */
    const st2 = gsap.to(sectionRef.current, {
      opacity: 0, ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'center top', end: 'bottom top',
        scrub: true,
      },
    })

    return () => { tl.kill(); st1.kill(); st2.kill() }
  }, [])

  return (
    <section id="hero-section" ref={sectionRef} className={styles.hero} aria-label="Opening screen">
      <div className={styles.glow} aria-hidden="true" />
      <div ref={numRef} className={styles.number} aria-label="18">18</div>
      <div ref={hintRef} className={styles.hint} aria-hidden="true">
        <span>Scroll to begin</span>
        <div className={styles.line} />
      </div>
    </section>
  )
}
