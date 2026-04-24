'use client'

import { useEffect, useRef, useState } from 'react'
import { BookOpen, BarChart3, Users, Layers, Sliders, Award, Cpu, Link2, ArrowRight } from 'lucide-react'

const capabilities = [
  {
    icon: BookOpen,
    title: 'World-Class Curriculum',
    desc: 'Programs co-designed with IITs, IIMs, and global universities. Every course is rigorously structured for real-world applicability.',
    tag: 'Popular',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
  },
  {
    icon: BarChart3,
    title: 'Enterprise L&D Dashboard',
    desc: 'Real-time analytics on learner progress, engagement metrics, and ROI reporting — all in one command center.',
    tag: null,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Users,
    title: 'Expert Mentor Network',
    desc: '1:1 live sessions with industry practitioners. Over 500 mentors across AI/ML, Data Science, Product, and Leadership.',
    tag: null,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Layers,
    title: 'Live Cohort Learning',
    desc: 'Structured cohorts foster collaboration, accountability, and peer learning — driving completion rates above 94%.',
    tag: null,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
  },
  {
    icon: Sliders,
    title: 'Custom Learning Paths',
    desc: "Tailor programs to your organization's skill gaps, industry context, and strategic goals. No one-size-fits-all.",
    tag: 'Popular',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
  },
  {
    icon: Award,
    title: 'Accredited Certificates',
    desc: 'Globally recognized credentials from partner institutions. Verifiable, shareable, and career-defining.',
    tag: null,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: Cpu,
    title: 'AI-Powered Personalization',
    desc: 'Adaptive learning engine surfaces the right content at the right time, maximizing engagement and retention.',
    tag: null,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: Link2,
    title: 'Seamless HR Integration',
    desc: 'Native integrations with Workday, SAP SuccessFactors, and major HRMS platforms for frictionless deployment.',
    tag: null,
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
  },
]

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeCard, setActiveCard] = useState<number | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const items = el.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 70)
      })
    }, { threshold: 0.1 })
    items.forEach((item) => obs.observe(item))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="capabilities" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="section-tag mb-4">
            <span className="w-8 h-px bg-brand-500" />
            Platform Capabilities
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-5">
            Everything your L&D team
            <br />
            <span className="gradient-text">needs to scale.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            From curriculum design to analytics — Accredian Enterprise is the operating system for ambitious learning organizations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon
            return (
              <div
                key={cap.title}
                className={`reveal glass card-hover rounded-2xl p-6 cursor-pointer border border-white/8 group ${activeCard === i ? 'border-brand-500/40' : ''}`}
                style={{ transitionDelay: `${i * 50}ms` } as React.CSSProperties}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${cap.bg} flex items-center justify-center`}>
                    <Icon size={20} className={cap.color} />
                  </div>
                  {cap.tag && (
                    <span className="px-2 py-0.5 bg-brand-600/20 text-brand-400 text-xs font-semibold rounded-full border border-brand-500/20">
                      {cap.tag}
                    </span>
                  )}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-white font-bold text-base mb-2">
                  {cap.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {cap.desc}
                </p>
                <span className={`text-xs font-semibold ${cap.color} flex items-center gap-1 group-hover:gap-2 transition-all`}>
                  Learn more <ArrowRight size={12} />
                </span>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="reveal text-center mt-12">
          <a href="#contact" className="btn-primary text-sm">
            Request a Platform Demo
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
