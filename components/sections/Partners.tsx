'use client'

import { useEffect, useRef } from 'react'

const academicPartners = [
  { abbr: 'IIT', name: 'IIT Delhi', type: 'IIT', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { abbr: 'IIT', name: 'IIT Bombay', type: 'IIT', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { abbr: 'IIT', name: 'IIT Kanpur', type: 'IIT', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { abbr: 'IIT', name: 'IIT Madras', type: 'IIT', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { abbr: 'IIT', name: 'IIT Roorkee', type: 'IIT', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { abbr: 'IIM', name: 'IIM Bangalore', type: 'IIM', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  { abbr: 'IIM', name: 'IIM Kozhikode', type: 'IIM', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  { abbr: 'IIM', name: 'IIM Lucknow', type: 'IIM', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  { abbr: 'GL', name: 'Great Lakes', type: 'Global', color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
  { abbr: 'NUS', name: 'NUS Singapore', type: 'Global', color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
  { abbr: 'MIT', name: 'MIT xPRO', type: 'Global', color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
]

const industryPartners = [
  { abbr: 'GGL', name: 'Google', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  { abbr: 'MSF', name: 'Microsoft', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  { abbr: 'AWS', name: 'Amazon AWS', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  { abbr: 'IBM', name: 'IBM', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  { abbr: 'TBL', name: 'Tableau', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
]

const allPartners = [...academicPartners, ...industryPartners]

function PartnerCard({ partner }: { partner: typeof allPartners[0] }) {
  return (
    <div className={`flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-xl border glass ${partner.color}`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${partner.color}`}>
        {partner.abbr}
      </div>
      <span className="text-sm font-medium whitespace-nowrap">{partner.name}</span>
    </div>
  )
}

export default function Partners() {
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

  const doubled = [...allPartners, ...allPartners]

  return (
    <section ref={sectionRef} id="partners" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="section-tag mb-4">
            <span className="w-8 h-px bg-brand-500" />
            Academic & Industry Partners
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-5">
            Built on world-class
            <br />
            <span className="gradient-text">institutions.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Our programs are co-designed and certified by India&apos;s most prestigious academic institutions and global technology leaders.
          </p>
        </div>
      </div>

      {/* Marquee - full width */}
      <div className="reveal relative w-full overflow-hidden mb-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
        <div className="marquee-track px-4" style={{ gap: '1rem' }}>
          {doubled.map((p, i) => (
            <PartnerCard key={i} partner={p} />
          ))}
        </div>
      </div>

      {/* Second row reversed */}
      <div className="reveal relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
        <div className="marquee-track px-4" style={{ gap: '1rem', animationDirection: 'reverse' }}>
          {[...doubled].reverse().map((p, i) => (
            <PartnerCard key={i} partner={p} />
          ))}
        </div>
      </div>

      {/* Bottom copy */}
      <div className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="glass border border-white/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-white text-xl font-bold mb-2">
              Academic excellence meets industry relevance.
            </h3>
            <p className="text-white/50 text-sm">
              Every program carries the credential of a top-tier institution. Real university partnerships, real accreditation.
            </p>
          </div>
          <div className="flex gap-8 flex-shrink-0">
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>50+</p>
              <p className="text-white/40 text-xs">Partner Institutions</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>200+</p>
              <p className="text-white/40 text-xs">Certified Programs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
