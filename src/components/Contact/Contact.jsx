import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineClipboard, HiOutlineCheck, HiOutlineEnvelope, HiOutlinePhone } from 'react-icons/hi2'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

const initialForm = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!form.email.trim()) errors.email = 'Enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email.'
  if (!form.message.trim()) errors.message = 'Write a short message.'
  else if (form.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sent
  const [copied, setCopied] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    // Wire an EmailJS (or similar) call here in place of the mailto fallback,
    // e.g. emailjs.send(serviceId, templateId, form, publicKey)
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setStatus('sent')
    setForm(initialForm)
    setTimeout(() => setStatus('idle'), 4000)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable — silently ignore
    }
  }

  return (
    <section id="contact" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          eyebrow="~/contact"
          title="Let's talk security, frontend, or where they meet."
          description="Open to internships, collaborations, and CTF teams. The fastest way to reach me is email."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal delay={0.1}>
            <div className="space-y-4">
              <button
                onClick={copyEmail}
                className="card flex w-full items-center justify-between p-5 text-left transition-colors hover:border-accent/40"
              >
                <span className="flex items-center gap-3">
                  <HiOutlineEnvelope size={18} className="text-accent" />
                  <span className="font-mono text-sm text-text">{profile.email}</span>
                </span>
                {copied ? (
                  <HiOutlineCheck size={16} className="text-accent" />
                ) : (
                  <HiOutlineClipboard size={16} className="text-text-tertiary" />
                )}
              </button>

              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="card flex items-center gap-3 p-5 transition-colors hover:border-accent/40">
                <HiOutlinePhone size={18} className="text-accent" />
                <span className="font-mono text-sm text-text">{profile.phone}</span>
              </a>

              <a href={profile.github} target="_blank" rel="noreferrer" className="card flex items-center gap-3 p-5 transition-colors hover:border-accent/40">
                <FiGithub size={18} className="text-accent" />
                <span className="font-mono text-sm text-text">github.com/niranjanmardi</span>
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="card flex items-center gap-3 p-5 transition-colors hover:border-accent/40">
                <FiLinkedin size={18} className="text-accent" />
                <span className="font-mono text-sm text-text">linkedin.com/in/niranjanv-cybersec</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <form onSubmit={handleSubmit} noValidate className="card p-6 md:p-8">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />
              <div className="mb-2">
                <label htmlFor="message" className="font-mono text-xs text-text-tertiary">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  className="mt-2 w-full resize-none rounded-lg border border-border-c bg-bg-elevated px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
                  placeholder="What are you building or hiring for?"
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="mt-4 w-full rounded-full bg-text px-6 py-3 font-mono text-xs font-medium text-bg transition-opacity hover:opacity-90"
              >
                Send message
              </motion.button>

              {status === 'sent' && (
                <p className="mt-3 text-center font-mono text-xs text-accent">
                  Opening your mail client — thanks for reaching out.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, value, onChange, error, type = 'text' }) {
  return (
    <div className="mb-5">
      <label htmlFor={name} className="font-mono text-xs text-text-tertiary">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        className="mt-2 w-full rounded-lg border border-border-c bg-bg-elevated px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
        placeholder={label === 'Name' ? 'Jane Doe' : 'jane@company.com'}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
