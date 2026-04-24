'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Play, TrendingUp, Star, Zap } from 'lucide-react'

const stats = [
  { label: 'Active Learners', value: '2,847', change: '+12%', color: 'text-emerald-400' },
  { label: 'Avg. Score', value: '91.4', change: '+5.2', color: 'text-brand-400' },
  { label: 'Completion', value: '96%', change: '+8%', color: 'text-amber-400' },
]

const badges = [
  { icon: '🎓', text: 'IIT & IIM certified', sub: '500+ Programs' },
  { icon: '⚡', text: 'Go live in 2 weeks', sub: 'Fast deployment' },
  { icon: '📊', text: 'Real-time analytics', sub: 'Live dashboards' },
]

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const items = el.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 100)
        }
      })
    }, { threshold: 0.1 })
    items.forEach((item) => obs.observe(item))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-indigo-500/8 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Trust badge */}
            <div className="reveal mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand-500/30 text-brand-300 text-sm font-medium">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
              Trusted by 500+ Enterprise Organizations
            </div>

            {/* Headline */}
            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="reveal text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
            >
              Build the Skills
              <br />
              <span className="gradient-text">Your Enterprise</span>
              <br />
              Needs to Win.
            </h1>

            <p className="reveal text-white/60 text-lg leading-relaxed mb-8 max-w-xl">
              India&apos;s most trusted enterprise learning platform. Partner with IITs, IIMs, and global universities to upskill your teams at scale — with measurable outcomes.
            </p>

            {/* CTA row */}
            <div className="reveal flex flex-wrap gap-4 mb-10">
              <a href="#contact" className="btn-primary text-base px-8 py-4">
                Schedule a Free Demo
                <ArrowRight size={18} />
              </a>
              <a href="#process" className="btn-secondary text-base px-8 py-4">
                <Play size={16} className="fill-white" />
                See Platform Tour
              </a>
            </div>

            {/* Badges */}
            <div className="reveal flex flex-wrap gap-3">
              {badges.map((b) => (
                <div key={b.text} className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-white/8">
                  <span className="text-lg">{b.icon}</span>
                  <div>
                    <p className="text-white text-xs font-semibold">{b.text}</p>
                    <p className="text-white/40 text-xs">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard mockup */}
          <div className="reveal relative">
            <div className="glass border border-white/10 rounded-2xl p-5 shadow-2xl glow-indigo">
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-white/50 text-xs mb-1">Enterprise Dashboard</p>
                  <p className="text-white font-semibold text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                    Q4 Learning Report
                  </p>
                </div>
                <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
                  <TrendingUp size={16} />
                  ↑ 34% YoY
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {stats.map((s) => (
                  <div key={s.label} className="bg-white/5 rounded-xl p-3">
                    <p className="text-white/50 text-xs mb-1">{s.label}</p>
                    <p className="text-white font-bold text-xl" style={{ fontFamily: 'var(--font-display)' }}>{s.value}</p>
                    <p className={`text-xs font-medium ${s.color}`}>{s.change}</p>
                  </div>
                ))}
              </div>

              {/* Progress bars */}
              <div className="space-y-3 mb-5">
                {[
                  { label: 'Data Science & AI', pct: 89, color: 'bg-brand-500' },
                  { label: 'Product Management', pct: 76, color: 'bg-amber-500' },
                  { label: 'Leadership & Strategy', pct: 92, color: 'bg-emerald-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>{item.label}</span>
                      <span>{item.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Learner avatars */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {['A','B','C','D','E'].map((l, i) => (
                    <div
                      key={l}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-[#0a0a0f]"
                      style={{
                        background: `hsl(${220 + i * 30}, 70%, 55%)`,
                        marginLeft: i > 0 ? '-8px' : 0,
                        zIndex: 5 - i,
                      }}
                    >
                      {l}
                    </div>
                  ))}
                  <span className="text-white/40 text-xs ml-2">+2,842 learners enrolled</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  <span className="text-white/60 text-xs">98% Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 glass border border-brand-500/30 rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-lg">
              <Zap size={16} className="text-brand-400" />
              <div>
                <p className="text-white text-xs font-semibold">IIT Certified</p>
                <p className="text-white/40 text-xs">✓ 98% Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
