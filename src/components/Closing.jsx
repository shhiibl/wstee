import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Closing.module.css'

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
          duration: noMotion ? 0.01 : 1.1,
          ease: 'power3.out',
          ...overrides,
        })
      },
    })
    return () => st.kill()
  }, [])
}

export default function Closing() {
  const rnRef  = useRef(null)
  const h2Ref  = useRef(null)
  const subRef = useRef(null)
  const sigRef = useRef(null)

  useReveal(rnRef)
  useReveal(h2Ref,  { duration: 1.4, delay: 0.08 })
  useReveal(subRef, { delay: 0.14 })
  useReveal(sigRef, { delay: 0.22 })

  return (
    <section className={styles.section} aria-label="Closing">
      {/* Top rule */}
      <div className={styles.rule} aria-hidden="true" />

      <p ref={rnRef}  className={styles.romanNum}>— XIX —</p>
      <h2 ref={h2Ref}  className={styles.headline}>Here's to&nbsp;19.</h2>
      <p ref={subRef}  className={styles.sub}>Have a beautiful one.</p>
      <p ref={sigRef}  className={styles.sig}>Made with good intentions.</p>
    </section>
  )
}
