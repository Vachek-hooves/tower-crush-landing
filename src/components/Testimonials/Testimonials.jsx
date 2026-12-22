import { useEffect, useState } from 'react'
import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore'
import { db } from '../../config/firebase.js'
import Reveal from '../Reveal/Reveal.jsx'
import './Testimonials.css'

const SAMPLE_REVIEWS = [
  {
    quote:
      'Tower Crush has a distinctive visual direction and a concept that is easy to understand. It was an interesting project to explore from a publishing perspective.',
    name: 'Partner Name',
    role: 'Publishing Partner',
    isSample: true,
  },
  {
    quote:
      'The visual identity feels consistent across the product. The presentation and art direction make the game immediately recognizable.',
    name: 'Partner Name',
    role: 'Business Development',
    isSample: true,
  },
  {
    quote:
      'We appreciate the team’s collaborative approach and the clear positioning of the project.',
    name: 'Partner Name',
    role: 'Industry Partner',
    isSample: true,
  },
]

function Testimonials() {
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS)
  const [start, setStart] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    async function loadApproved() {
      try {
        const q = query(collection(db, 'testimonials'), where('approved', '==', true))
        const snap = await getDocs(q)
        const approved = snap.docs
          .map((doc) => {
            const data = doc.data()
            return {
              quote: data.message,
              name: data.name,
              role: data.role,
              createdAtMs: data.createdAt?.toMillis?.() ?? 0,
            }
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs)
        if (approved.length > 0) {
          setReviews([...approved, ...SAMPLE_REVIEWS])
        }
      } catch {
        // Keep the sample reviews if the read fails for any reason.
      }
    }
    loadApproved()
  }, [])

  const visible = [
    reviews[start % reviews.length],
    reviews[(start + 1) % reviews.length],
    reviews[(start + 2) % reviews.length],
  ]

  async function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.target))
    setStatus('sending')
    try {
      await addDoc(collection(db, 'testimonials'), {
        name: data.name,
        role: data.role,
        message: data.message,
        approved: false,
        createdAt: serverTimestamp(),
      })
      setStatus('sent')
      event.target.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="testimonials" id="reviews">
      <div className="container">
        <Reveal as="div" className="testimonials__head">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 className="section-title">
              What our partners <span className="accent">say</span>
            </h2>
          </div>
          <div className="testimonials__head-actions">
            <button
              type="button"
              className="btn btn-outline testimonials__leave-btn"
              onClick={() => setShowForm((s) => !s)}
            >
              {showForm ? 'Close' : 'Leave a review'}
            </button>
            <div className="testimonials__nav">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => setStart((s) => (s - 1 + reviews.length) % reviews.length)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setStart((s) => (s + 1) % reviews.length)}
              >
                →
              </button>
            </div>
          </div>
        </Reveal>

        {showForm && (
          <form className="review-form" onSubmit={handleSubmit}>
            {status === 'sent' ? (
              <p className="review-form__success">
                Thanks for your review! It will appear here once approved.
              </p>
            ) : (
              <>
                <div className="review-form__row">
                  <label>
                    Your name <span>*</span>
                    <input type="text" name="name" required />
                  </label>
                  <label>
                    Role / Company <span>*</span>
                    <input type="text" name="role" required />
                  </label>
                </div>
                <label>
                  Your review <span>*</span>
                  <textarea name="message" rows={3} required />
                </label>
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Submitting…' : 'Submit review'}
                </button>
                {status === 'error' && (
                  <p className="review-form__error">Something went wrong. Please try again.</p>
                )}
              </>
            )}
          </form>
        )}

        <div className="testimonials__grid">
          {visible.map((review, i) => (
            <article
              className="review-card"
              key={`${review.name}-${i}-${start}`}
              style={{ '--card-delay': `${i * 90}ms` }}
            >
              <span className="review-card__quote">“</span>
              {review.isSample && <p className="review-card__label">Sample review</p>}
              <p className="review-card__text">{review.quote}</p>
              <p className="review-card__name">{review.name}</p>
              <p className="review-card__role">{review.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
