'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 500, suffix: '+', label: 'Enterprise Clients', sub: 'Organizations trust Accredian' },
  { value: 50, suffix: 'K+', label: 'Learners Upskilled', sub: 'Professionals transformed' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', sub: 'Learner satisfaction score' },
  { value: 500, suffix: '+', label: 'Curated Programs', sub: 'Across 15+ domains' },
  { value: 94, suffix: '%', label: 'Completion Rate', sub: 'Industry-leading outcome' },
  { value: 50, suffix: '+', label: 'University Partners', sub: 'IITs, IIMs & global institutions' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 2000
        const steps = 60
        const increment = target / steps
        let current = 0
        const interval = setInterval(() => {
          current += increment
          if (current >= target) {
            setCount(target)
            clearInterval(interval)
          } else {
            setCount(Math.floor(current))
          }
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])

  return (
    <span ref={ref} style={{ fontFamily: 'var(--font-display)' }}>
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const items = el.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 80)
      })
    }, { threshold: 0.1 })
    items.forEach((item) => obs.observe(item))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="stats" className="py-20 relative">
      <div className="absolute inset-0 border-y border-white/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="reveal text-center mb-14">
          <span className="section-tag">
            <span className="w-8 h-px bg-brand-500" />
            By the Numbers
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-3xl sm:text-4xl font-bold text-white mt-4">
            The platform enterprises trust
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal bg-[#0a0a0f] p-6 hover:bg-white/3 transition-colors duration-200 text-center"
              style={{ transitionDelay: `${i * 60}ms` } as React.CSSProperties}
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-white/40 text-xs leading-snug">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
