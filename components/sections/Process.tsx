'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, PenTool, Rocket, TrendingUp } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Needs Assessment',
    short: 'We start with a deep-dive audit of your team\'s skill gaps and strategic objectives.',
    detail: 'Our L&D consultants conduct structured interviews, skills benchmarking, and role-based gap analysis to map a precise learning agenda for your organization.',
    color: 'text-brand-400',
    bg: 'bg-brand-500/15',
    border: 'border-brand-500/30',
  },
  {
    num: '02',
    icon: PenTool,
    title: 'Program Design',
    short: 'Custom learning paths are architected with your domain, culture, and timelines in mind.',
    detail: 'From curriculum selection to cohort composition and mentor matching — every program is built to your specifications, not off-the-shelf.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/30',
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Deployment & Onboarding',
    short: "Seamless rollout with zero disruption to your team's workflow.",
    detail: 'White-glove onboarding, SSO integration, HRMS sync, and dedicated account management ensure a day-one-ready launch.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
  },
  {
    num: '04',
    icon: TrendingUp,
    title: 'Track & Optimize',
    short: 'Live dashboards surface progress, risks, and ROI in real time.',
    detail: 'Monthly business reviews, completion nudges, and adaptive content recommendations keep engagement high and learning sticky long after program end.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/15',
    border: 'border-purple-500/30',
  },
]

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)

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

  const active = steps[activeStep]
  const ActiveIcon = active.icon

  return (
    <section ref={sectionRef} id="process" className="py-24 relative">
      {/* bg accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="section-tag mb-4">
            <span className="w-8 h-px bg-brand-500" />
            The Process
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Live in 14 days.{' '}
            <span className="gradient-text">Measurable ROI</span>
            <br />in 90.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Our structured four-step methodology takes you from assessment to measurable outcomes without disrupting your business operations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Step list */}
          <div className="space-y-3">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isActive = activeStep === i
              return (
                <div
                  key={step.num}
                  className={`reveal cursor-pointer rounded-2xl p-5 transition-all duration-300 border ${
                    isActive
                      ? `glass ${step.border} bg-white/5`
                      : 'border-transparent hover:border-white/10 hover:bg-white/3'
                  }`}
                  onClick={() => setActiveStep(i)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl ${step.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon size={18} className={step.color} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`text-xs font-bold tracking-widest ${step.color}`}>{step.num}</span>
                        <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-white font-bold text-base">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-white/50 text-sm leading-relaxed">{step.short}</p>
                      {isActive && (
                        <p className="text-white/40 text-sm leading-relaxed mt-2 border-t border-white/5 pt-3">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: Visual card */}
          <div className="reveal sticky top-28">
            <div className={`glass rounded-2xl p-8 border ${active.border} shadow-2xl`}>
              <div className={`w-16 h-16 rounded-2xl ${active.bg} flex items-center justify-center mb-6`}>
                <ActiveIcon size={28} className={active.color} />
              </div>
              <p className={`text-5xl font-bold ${active.color} mb-4`} style={{ fontFamily: 'var(--font-display)' }}>
                {active.num}
              </p>
              <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-white text-2xl font-bold mb-4">
                {active.title}
              </h3>
              <p className="text-white/60 text-base leading-relaxed mb-4">{active.short}</p>
              <p className="text-white/40 text-sm leading-relaxed">{active.detail}</p>

              {/* Progress dots */}
              <div className="flex gap-2 mt-8">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeStep ? `w-8 ${active.bg.replace('/15', '')} opacity-100` : 'w-3 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
