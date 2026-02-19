import { useState } from 'react'
import { submitContact } from '../api.js'

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState({
    sending: false,
    error: null,
    success: false,
  })

  async function handleSubmit(event) {
    event.preventDefault()
    setFormStatus({ sending: true, error: null, success: false })
    try {
      await submitContact(formState)
      setFormStatus({ sending: false, error: null, success: true })
      setFormState({ name: '', email: '', message: '' })
    } catch (err) {
      setFormStatus({
        sending: false,
        error: err.message || 'Unable to send message.',
        success: false,
      })
    }
  }

  return (
    <section className="section contact contact-page">
      <div className="contact-shell">
        <div className="contact-left">
          <p className="eyebrow">Let’s build something thoughtful</p>
          <h2>Contact</h2>
          <p className="lead">
            Tell me about your goals, timeline, and what success looks like.
            I’ll reply within 24–48 hours.
          </p>
          <div className="contact-highlights">
            <div>
              <span className="label">Based in</span>
              <p>United States</p>
            </div>
            <div>
              <span className="label">Focus</span>
              <p>Fullstack web, product UX, API engineering</p>
            </div>
            <div>
              <span className="label">Email</span>
              <p>hello@example.com</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <form className="form contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                required
                type="text"
                value={formState.name}
                onChange={(event) =>
                  setFormState({ ...formState, name: event.target.value })
                }
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                value={formState.email}
                onChange={(event) =>
                  setFormState({ ...formState, email: event.target.value })
                }
              />
            </label>
            <label>
              Message
              <textarea
                required
                rows="5"
                value={formState.message}
                onChange={(event) =>
                  setFormState({ ...formState, message: event.target.value })
                }
              />
            </label>
            <button className="button primary" disabled={formStatus.sending}>
              {formStatus.sending ? 'Sending...' : 'Send message'}
            </button>
            {formStatus.success && (
              <p className="hint success">Message sent. Thank you!</p>
            )}
            {formStatus.error && (
              <p className="hint warning">{formStatus.error}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
