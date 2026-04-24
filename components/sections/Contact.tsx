'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, CheckCircle, AlertCircle, Mail, Users, Building2 } from 'lucide-react'

const teamSizes = [
  '1 – 10 employees',
  '11 – 50 employees',
  '51 – 200 employees',
  '201 – 500 employees',
  '501 – 1,000 employees',
  '1,000+ employees',
]

const benefits = [
  'Free 30-min platform walkthrough with your use case',
  'Custom program recommendation for your industry',
  'Pricing tailored to your team size and scope',
  'No commitment, no spam — just a conversation',
]

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    teamSize: '',
    message: '',
  })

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!form.fullName.trim() || !form.workEmail.trim() || !form.companyName.trim() || !form.teamSize) {
      setError('Please fill in all required fields.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail)) {
      setError('Please enter a valid work email address.')
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setStatus('success')
      setForm({ fullName: '', workEmail: '', companyName: '', teamSize: '', message: '' })
    } catch (err: any) {
      setStatus('error')
      setError(err.message || 'Submission failed. Please try again.')
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/8 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="section-tag mb-4">
            <span className="w-8 h-px bg-brand-500" />
            Get in Touch
            <span className="w-8 h-px bg-brand-500" />
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Let&apos;s build your
            <br />
            <span className="gradient-text">learning future together.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Fill in the form and one of our enterprise L&D consultants will reach out within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Benefits */}
          <div className="reveal">
            <div className="space-y-4 mb-10">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                  </div>
                  <p className="text-white/70 text-sm">{b}</p>
                </div>
              ))}
            </div>

            <div className="glass border border-white/10 rounded-2xl p-6">
              <p className="text-white/40 text-xs uppercase tracking-wider mb-4">Or reach us directly</p>
              <a
                href="mailto:enterprise@accredian.com"
                className="flex items-center gap-3 text-brand-400 hover:text-brand-300 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                  <Mail size={18} className="text-brand-400" />
                </div>
                <span className="font-medium">enterprise@accredian.com</span>
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal">
            <div className="glass border border-white/10 rounded-2xl p-6 sm:p-8">
              {status === 'success' ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-white text-xl font-bold mb-2">
                    Request Received!
                  </h3>
                  <p className="text-white/50 text-sm">
                    Our team will reach out within 24 hours. Check your inbox!
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-brand-400 text-sm hover:text-brand-300 transition-colors"
                  >
                    Submit another request →
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Priya Sharma"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Work Email *</label>
                      <input
                        type="email"
                        name="workEmail"
                        value={form.workEmail}
                        onChange={handleChange}
                        placeholder="priya@company.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">
                        <Building2 size={12} className="inline mr-1" />
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Acme Corp"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">
                        <Users size={12} className="inline mr-1" />
                        Team Size *
                      </label>
                      <select
                        name="teamSize"
                        value={form.teamSize}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="" className="bg-[#1a1a2e]">Select team size</option>
                        {teamSizes.map((s) => (
                          <option key={s} value={s} className="bg-[#1a1a2e]">{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Message (optional)</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell us about your upskilling goals..."
                      className="form-input resize-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 px-4 py-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                      <AlertCircle size={16} className="text-rose-400 flex-shrink-0" />
                      <p className="text-rose-400 text-sm">{error}</p>
                    </div>
                  )}

                  <button
                    onClick={handleSubmit}
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Request a Free Demo
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-white/30 text-xs text-center">
                    By submitting, you agree to our{' '}
                    <a href="#" className="text-brand-400 hover:underline">Privacy Policy</a>.
                    No spam, ever.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
