import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile, ui } from '../data/content.js'

// Configuração do EmailJS vem do arquivo .env (veja .env.example)
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

export default function ContactForm() {
  const { t } = useLanguage()
  const [status, setStatus] = useState(null) // 'success' | 'error' | 'fallback' | null
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: '', email: '', message: '' } })

  const onSubmit = async (data) => {
    setStatus(null)

    // Sem EmailJS configurado: abre o cliente de e-mail do visitante
    if (!isConfigured) {
      const subject = encodeURIComponent(`Contato pelo portfólio: ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`)
      window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`)
      setStatus('fallback')
      return
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: data.name,
          reply_to: data.email,
          message: data.message,
        },
        { publicKey: PUBLIC_KEY },
      )
      setStatus('success')
      reset()
    } catch (error) {
      console.error('Falha ao enviar e-mail:', error)
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field">
        <label htmlFor="name">{t(ui.form.name)}</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name', {
            required: t(ui.form.required),
            minLength: { value: 2, message: t(ui.form.required) },
          })}
        />
        {errors.name && (
          <span id="name-error" className="field__error" role="alert">
            {errors.name.message}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">{t(ui.form.email)}</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email', {
            required: t(ui.form.required),
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t(ui.form.invalidEmail) },
          })}
        />
        {errors.email && (
          <span id="email-error" className="field__error" role="alert">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="message">{t(ui.form.message)}</label>
        <textarea
          id="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message', {
            required: t(ui.form.required),
            minLength: { value: 10, message: t(ui.form.minLength) },
          })}
        />
        {errors.message && (
          <span id="message-error" className="field__error" role="alert">
            {errors.message.message}
          </span>
        )}
      </div>

      <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
        {isSubmitting ? t(ui.form.sending) : t(ui.form.send)}
      </button>

      {status === 'success' && (
        <p className="form-status form-status--ok" role="status">
          {t(ui.form.success)}
        </p>
      )}
      {status === 'error' && (
        <p className="form-status form-status--error" role="alert">
          {t(ui.form.error)}
        </p>
      )}
      {status === 'fallback' && (
        <p className="form-status" role="status">
          {t(ui.form.notConfigured)}
        </p>
      )}
    </form>
  )
}
