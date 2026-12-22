import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../../config/firebase.js'
import Reveal from '../Reveal/Reveal.jsx'
import './ContactForm.css'

const PARTNERSHIP_TYPES = ['Publishing', 'Distribution', 'Co-development', 'Other']

function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.target))
    setStatus('sending')
    try {
      await addDoc(collection(db, 'inquiries'), {
        name: data.name,
        company: data.company,
        email: data.email,
        partnershipType: data.partnershipType,
        message: data.message,
        createdAt: serverTimestamp(),
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container contact__inner">
        <Reveal className="contact__intro">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">
            Let's <span className="accent">connect</span>
          </h2>
          <p className="section-desc">
            Tell us a little about your company and how we can collaborate.
          </p>
        </Reveal>

        {status === 'sent' ? (
          <div className="contact__success">
            <h3>Thanks for reaching out!</h3>
            <p>We've received your inquiry and will get back to you soon.</p>
          </div>
        ) : (
          <Reveal as="form" className="contact__form" delay={120} onSubmit={handleSubmit}>
            <div className="contact__row">
              <label>
                Full Name <span>*</span>
                <input type="text" name="name" required />
              </label>
              <label>
                Company Name <span>*</span>
                <input type="text" name="company" required />
              </label>
            </div>
            <div className="contact__row">
              <label>
                Business Email <span>*</span>
                <input type="email" name="email" required />
              </label>
              <label>
                Partnership Type <span>*</span>
                <select name="partnershipType" defaultValue="" required>
                  <option value="" disabled>
                    Select a type
                  </option>
                  {PARTNERSHIP_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Message <span>*</span>
              <textarea name="message" rows={5} required />
            </label>
            <div className="contact__submit">
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send inquiry ↗'}
              </button>
              {status === 'error' && (
                <p className="contact__note contact__note--error">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default ContactForm
