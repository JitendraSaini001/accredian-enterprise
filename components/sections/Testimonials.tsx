'use client'

import { useEffect, useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved by 40%. The ROI is undeniable.",
    name: 'Priya Sharma',
    role: 'Chief People Officer',
    company: 'Razorpay',
    initials: 'PS',
    color: 'from-brand-500 to-indigo-600',
  },
  {
    quote: "The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers are now capable of leading ML projects independently.",
    name: 'Vikram Nair',
    role: 'VP of Engineering',
    company: 'PhonePe',
    initials: 'VN',
    color: 'from-amber-500 to-orange-600',
  },
  {
    quote: "We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking trivially easy. Completion rates hit 96% — unprecedented for us.",
    name: 'Ananya Krishnan',
    role: 'Head of Learning & Development',
    company: 'Infosys BPM',
    initials: 'AK',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    quote: "We've tried multiple enterprise learning platforms. None came close to Accredian's combination of institutional credibility, live support, and measurable outcomes.",
    name: 'Rohit Mehta',
    role: 'CHRO',
    company: 'Flipkart',
    initials: 'RM',
    color: 'from-rose-500 to-pink-600',
  },
  {
    quote: "Onboarding was seamless — SSO integration done in a day. The dedicated account manager proactively tracks our cohorts. This is what enterprise-grade really means.",
    name: 'Deepa Iyer',
    role: 'Director, People Operations',
    company: 'Swiggy',
    initials: 'DI',
    color: 'from-purple-500 to-violet-600',
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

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

  // Auto-rotate
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  const t = testimonials[active]

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-brand-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="section-tag mb-4">
            <span className="w-8 h-px bg-brand-500" />
            Client Stories
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl font-bold text-white mt-4">
            Trusted by India&apos;s
            <br />
            <span className="gradient-text">fastest-growing companies.</span>
          </h2>
        </div>

        {/* Main testimonial */}
        <div className="reveal max-w-3xl mx-auto mb-10">
          <div className="glass border border-white/10 rounded-3xl p-8 sm:p-12 relative">
            <Quote size={40} className="absolute top-8 right-8 text-white/5" />
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8 italic">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                {t.initials}
              </div>
              <div>
                <p className="text-white font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t.name}</p>
                <p className="text-white/50 text-sm">{t.role} · {t.company}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="reveal flex items-center justify-center gap-4">
          <button
            onClick={() => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)}
            className="w-10 h-10 glass border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-brand-500' : 'w-2.5 bg-white/20'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setActive((a) => (a + 1) % testimonials.length)}
            className="w-10 h-10 glass border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Other testimonials mini */}
        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {testimonials.filter((_, i) => i !== active).slice(0, 4).map((tt) => (
            <div key={tt.name} className="glass border border-white/8 rounded-2xl p-4 card-hover cursor-pointer" onClick={() => setActive(testimonials.indexOf(tt))}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${tt.color} flex items-center justify-center text-white text-xs font-bold`}>
                  {tt.initials}
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">{tt.name}</p>
                  <p className="text-white/40 text-xs">{tt.company}</p>
                </div>
              </div>
              <p className="text-white/50 text-xs leading-relaxed line-clamp-3">&ldquo;{tt.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
