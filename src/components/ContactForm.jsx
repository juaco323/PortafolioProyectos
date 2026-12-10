import { useRef, useState } from 'react'
import { profile } from '../data/profile'

// La clave de Web3Forms se lee de una variable de entorno (Netlify / .env.local),
// no del repositorio. Web3Forms solo envía a tu correo, así que la clave no permite
// leer mensajes, pero mantenerla fuera de GitHub evita que bots la recolecten.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const ENDPOINT = 'https://api.web3forms.com/submit'

const LIMITS = { name: 80, email: 254, subject: 120, message: 3000 }
const MIN_MESSAGE = 15
const MIN_FILL_MS = 3000 // un humano tarda más de 3 s en llenar el formulario
const COOLDOWN_MS = 60_000 // un envío por minuto desde el mismo navegador
const COOLDOWN_KEY = 'contact:last-sent'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const oneLine = (s) => s.replace(/[\r\n\t]+/g, ' ').trim()

const readLastSent = () => {
  try { return Number(localStorage.getItem(COOLDOWN_KEY)) || 0 } catch { return 0 }
}
const writeLastSent = () => {
  try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())) } catch { /* sin almacenamiento */ }
}

const validate = ({ name, email, message }) => {
  const errors = {}
  if (name.length < 2) errors.name = 'Escribe tu nombre.'
  if (!EMAIL_RE.test(email)) errors.email = 'Escribe un correo válido.'
  if (message.length < MIN_MESSAGE) errors.message = `El mensaje debe tener al menos ${MIN_MESSAGE} caracteres.`
  return errors
}

const Field = ({ label, error, children, id }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
    {children}
    {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-500">{error}</p>}
  </div>
)

const inputClass =
  'w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

const ContactForm = () => {
  const startedAt = useRef(Date.now())
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  if (!ACCESS_KEY) {
    return (
      <p className="text-sm text-muted">
        El formulario no está disponible en este momento. Escríbeme a{' '}
        <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
    )
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value.slice(0, LIMITS[name]) }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status.state === 'sending') return

    const form = e.currentTarget
    const clean = {
      name: oneLine(values.name),
      email: oneLine(values.email),
      subject: oneLine(values.subject),
      message: values.message.trim(),
    }
    const found = validate(clean)
    setErrors(found)
    if (Object.keys(found).length) return

    // Trampas antispam: campo oculto (honeypot) y envío demasiado rápido.
    // A un bot se le muestra "enviado" para no darle pistas.
    const honeypot = form.elements.botcheck?.checked
    if (honeypot || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus({ state: 'ok', text: '¡Gracias! Tu mensaje fue enviado.' })
      return
    }

    const wait = COOLDOWN_MS - (Date.now() - readLastSent())
    if (wait > 0) {
      setStatus({ state: 'error', text: `Ya enviaste un mensaje hace poco. Intenta de nuevo en ${Math.ceil(wait / 1000)} segundos.` })
      return
    }

    setStatus({ state: 'sending', text: 'Enviando…' })
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15_000)

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portafolio: ${clean.subject || 'Nuevo mensaje de contacto'}`,
          from_name: 'Formulario del portafolio',
          name: clean.name,
          email: clean.email,
          message: clean.message,
          botcheck: false,
        }),
        signal: controller.signal,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`)

      writeLastSent()
      setValues({ name: '', email: '', subject: '', message: '' })
      startedAt.current = Date.now()
      setStatus({ state: 'ok', text: '¡Gracias! Tu mensaje fue enviado; te responderé pronto.' })
    } catch {
      setStatus({ state: 'error', text: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por correo.' })
    } finally {
      clearTimeout(timer)
    }
  }

  const sending = status.state === 'sending'
  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `cf-${k}-error` } : {})

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Honeypot: invisible para personas, los bots suelen marcarlo */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0" />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" id="cf-name" error={errors.name}>
          <input id="cf-name" name="name" type="text" autoComplete="name" required
            maxLength={LIMITS.name} value={values.name} onChange={onChange} className={inputClass} {...err('name')} />
        </Field>
        <Field label="Correo" id="cf-email" error={errors.email}>
          <input id="cf-email" name="email" type="email" autoComplete="email" required
            maxLength={LIMITS.email} value={values.email} onChange={onChange} className={inputClass} {...err('email')} />
        </Field>
      </div>

      <Field label="Asunto (opcional)" id="cf-subject">
        <input id="cf-subject" name="subject" type="text"
          maxLength={LIMITS.subject} value={values.subject} onChange={onChange} className={inputClass} />
      </Field>

      <Field label="Mensaje" id="cf-message" error={errors.message}>
        <textarea id="cf-message" name="message" rows={5} required
          maxLength={LIMITS.message} value={values.message} onChange={onChange}
          className={`${inputClass} resize-y`} {...err('message')} />
        <p className="mt-1 text-right text-xs text-muted">{values.message.length} / {LIMITS.message}</p>
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">
          {sending ? 'Enviando…' : 'Enviar mensaje'}
        </button>
        <p role="status" aria-live="polite"
          className={`text-sm ${status.state === 'error' ? 'text-red-500' : status.state === 'ok' ? 'text-green-500' : 'text-muted'}`}>
          {status.state !== 'sending' && status.text}
        </p>
      </div>
      <p className="text-xs text-muted">Tus datos solo se usan para responder tu mensaje.</p>
    </form>
  )
}

export default ContactForm
