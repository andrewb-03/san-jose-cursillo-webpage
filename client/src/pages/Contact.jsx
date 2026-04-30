import { useState } from 'react'
import PageHero from '../components/PageHero'

const SUBJECTS = [
  'General Question',
  'Make My Weekend',
  'Serve a Weekend',
  'Weekend Payments',
  'Newsletter / Facebook Group',
  'Donations',
  'Other',
]

function Label({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block text-[16px] font-semibold text-[#1a1a1a] mb-2">
      {children}
    </label>
  )
}

const inputClass =
  'w-full border border-gray-300 rounded-lg px-4 py-3 text-[18px] text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:border-[#2D5A27] focus:ring-1 focus:ring-[#2D5A27] transition-colors'

export default function Contact() {
  const [form, setForm]         = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim())    e.name    = 'Please enter your name.'
    if (!form.email.trim())   e.email   = 'Please enter your email address.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Please enter a valid email address.'
    if (!form.subject)        e.subject = 'Please select a subject.'
    if (!form.message.trim()) e.message = 'Please enter a message.'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fade-in">
      <PageHero
        label="Get in Touch"
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out with any questions or to get connected with our community."
      />

      <div className="max-w-[1100px] mx-auto px-6 py-14 md:py-18">

        {submitted ? (
          /* ── Success state ───────────────────────────────────────────── */
          <div className="max-w-[560px] border border-gray-200 rounded-2xl p-10 text-center mx-auto">
            <div className="text-5xl mb-5" aria-hidden="true">✅</div>
            <h2 className="font-['Lora'] text-[26px] font-bold text-[#2D5A27] mb-3">
              Message Sent!
            </h2>
            <p className="text-[18px] text-gray-600 leading-[1.7] mb-6">
              Thank you for reaching out. We will get back to you as soon as possible.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
              className="px-6 py-3 border-2 border-[#2D5A27] text-[#2D5A27] font-bold text-[16px] rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-[1fr_1.6fr] gap-14 items-start">

            {/* ── Left: Contact info ───────────────────────────────────── */}
            <div className="space-y-8">
              <div>
                <h2 className="font-['Lora'] text-[22px] font-bold text-[#1a1a1a] mb-4">
                  San Jose Cursillo
                </h2>
                <dl className="space-y-3 text-[17px] text-gray-600">
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">Mailing Address</dt>
                    <dd>P.O. Box 6648<br />San Jose, CA 95150</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">Tax ID</dt>
                    <dd>#94-2734503</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">Retreat Location</dt>
                    <dd>
                      <a
                        href="https://stclaresretreat.org"
                        target="_blank" rel="noopener noreferrer"
                        className="text-[#2D5A27] hover:underline"
                      >
                        Saint Clare's Retreat House
                      </a>
                      <br />Soquel, California
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">Diocese</dt>
                    <dd>
                      <a
                        href="https://www.dsj.org"
                        target="_blank" rel="noopener noreferrer"
                        className="text-[#2D5A27] hover:underline"
                      >
                        Roman Catholic Diocese of San Jose
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <h3 className="font-['Lora'] text-[18px] font-bold text-[#1a1a1a] mb-2">
                  Newsletter & Facebook Group
                </h3>
                <p className="text-[16px] text-gray-600 leading-[1.7] mb-4">
                  Already made your weekend? Contact the Communications Coordinator to join
                  our newsletter or private Facebook group.
                </p>
                <a
                  href="https://forms.gle/Tj2BFp9Tus7RQ5SV7"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-block px-5 py-2.5 border border-[#2D5A27] text-[#2D5A27] font-semibold text-[15px] rounded-lg hover:bg-[#2D5A27] hover:text-white transition-colors"
                >
                  Contact the Entire Secretariat ↗
                </a>
              </div>
            </div>

            {/* ── Right: Contact form ──────────────────────────────────── */}
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <input
                  id="name" name="name" type="text" autoComplete="name"
                  placeholder="Your full name"
                  value={form.name} onChange={handleChange}
                  className={inputClass}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-[15px] text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <input
                  id="email" name="email" type="email" autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email} onChange={handleChange}
                  className={inputClass}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-[15px] text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="subject">Subject</Label>
                <select
                  id="subject" name="subject"
                  value={form.subject} onChange={handleChange}
                  className={inputClass}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                >
                  <option value="">Select a subject…</option>
                  {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-[15px] text-red-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <textarea
                  id="message" name="message" rows={6}
                  placeholder="Write your message here…"
                  value={form.message} onChange={handleChange}
                  className={`${inputClass} resize-y`}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-[15px] text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-4 bg-[#2D5A27] text-white font-bold text-[18px] rounded-lg hover:bg-[#1a3a16] active:scale-[0.98] transition-all min-h-[56px]"
              >
                Send Message
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
