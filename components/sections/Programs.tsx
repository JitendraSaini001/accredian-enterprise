'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Clock, Users, Star } from 'lucide-react'

const programs = [
  {
    category: 'Data Science & AI',
    badge: 'Most Popular',
    badgeColor: 'bg-brand-600/20 text-brand-400 border-brand-500/20',
    icon: '🤖',
    description: 'End-to-end data science curriculum covering Python, ML, deep learning, and MLOps — co-designed with IIT faculty.',
    duration: '6 months',
    learners: '12,400+',
    rating: '4.9',
    partner: 'IIT Delhi',
    partnerColor: 'bg-blue-500/20 text-blue-300',
    gradient: 'from-brand-600/20 to-indigo-600/5',
    border: 'border-brand-500/20',
  },
  {
    category: 'Product Management',
    badge: 'Trending',
    badgeColor: 'bg-amber-600/20 text-amber-400 border-amber-500/20',
    icon: '🚀',
    description: 'Strategic product thinking, user research, roadmapping, and stakeholder management for PMs at every level.',
    duration: '4 months',
    learners: '8,200+',
    rating: '4.8',
    partner: 'IIM Bangalore',
    partnerColor: 'bg-purple-500/20 text-purple-300',
    gradient: 'from-amber-600/15 to-orange-600/5',
    border: 'border-amber-500/20',
  },
  {
    category: 'Leadership & Strategy',
    badge: 'Executive',
    badgeColor: 'bg-emerald-600/20 text-emerald-400 border-emerald-500/20',
    icon: '👔',
    description: 'CXO-level leadership frameworks, strategic decision making, and organizational transformation — from IIM faculty.',
    duration: '5 months',
    learners: '5,600+',
    rating: '4.9',
    partner: 'IIM Lucknow',
    partnerColor: 'bg-purple-500/20 text-purple-300',
    gradient: 'from-emerald-600/15 to-teal-600/5',
    border: 'border-emerald-500/20',
  },
  {
    category: 'Business Analytics',
    badge: null,
    badgeColor: '',
    icon: '📊',
    description: 'Advanced analytics, SQL, Power BI, and data-driven decision making for business leaders and analysts.',
    duration: '3 months',
    learners: '9,800+',
    rating: '4.7',
    partner: 'Great Lakes',
    partnerColor: 'bg-teal-500/20 text-teal-300',
    gradient: 'from-cyan-600/15 to-blue-600/5',
    border: 'border-cyan-500/20',
  },
  {
    category: 'Cloud Computing',
    badge: null,
    badgeColor: '',
    icon: '☁️',
    description: 'AWS, Azure, GCP, Kubernetes, and DevOps best practices. Prepares teams for cloud-native architecture.',
    duration: '4 months',
    learners: '6,100+',
    rating: '4.8',
    partner: 'Amazon AWS',
    partnerColor: 'bg-amber-500/20 text-amber-300',
    gradient: 'from-sky-600/15 to-indigo-600/5',
    border: 'border-sky-500/20',
  },
  {
    category: 'Finance & Fintech',
    badge: 'New',
    badgeColor: 'bg-rose-600/20 text-rose-400 border-rose-500/20',
    icon: '💹',
    description: 'Financial modeling, risk management, blockchain, and the future of fintech — for finance professionals.',
    duration: '5 months',
    learners: '3,400+',
    rating: '4.8',
    partner: 'IIM Kozhikode',
    partnerColor: 'bg-purple-500/20 text-purple-300',
    gradient: 'from-rose-600/15 to-pink-600/5',
    border: 'border-rose-500/20',
  },
]

export default function Programs() {
  const sectionRef = useRef<HTMLElement>(null)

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
    <section ref={sectionRef} id="programs" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="section-tag mb-4">
            <span className="w-8 h-px bg-brand-500" />
            Programs
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-5">
            Curated programs for
            <br />
            <span className="gradient-text">every function.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            500+ programs across 15+ domains — all carrying credentials from partner universities. Mix and match to build your enterprise learning stack.
          </p>
        </div>

        {/* Programs grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((prog, i) => (
            <div
              key={prog.category}
              className={`reveal glass card-hover rounded-2xl p-6 border bg-gradient-to-br ${prog.gradient} ${prog.border} group`}
              style={{ transitionDelay: `${i * 60}ms` } as React.CSSProperties}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{prog.icon}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${prog.partnerColor} border-white/10`}>
                    {prog.partner}
                  </span>
                </div>
                {prog.badge && (
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${prog.badgeColor}`}>
                    {prog.badge}
                  </span>
                )}
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-white font-bold text-lg mb-2">
                {prog.category}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-5">{prog.description}</p>

              <div className="flex items-center gap-4 mb-5 text-xs text-white/40">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} />
                  {prog.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={12} />
                  {prog.learners} learners
                </span>
                <span className="flex items-center gap-1.5">
                  <Star size={12} className="text-amber-400" />
                  {prog.rating}
                </span>
              </div>

              <a
                href="#contact"
                className="flex items-center gap-1.5 text-sm font-semibold text-white/70 group-hover:text-white transition-colors"
              >
                Request for your team
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <p className="text-white/40 text-sm mb-4">Can&apos;t find the right program? We build custom curricula.</p>
          <a href="#contact" className="btn-secondary text-sm">
            Talk to an L&D Consultant
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
