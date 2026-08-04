const TestimonialCard = ({ quote, name, role, avatar }) => {
  return (
    <div className="testimonial-card">
      <i className="bi bi-quote fs-2 mb-2 d-block" style={{ color: 'var(--color-ochre)' }}></i>
      <p className="testimonial-quote mb-4">&ldquo;{quote}&rdquo;</p>
      <div className="d-flex align-items-center gap-3">
        <img src={avatar} alt={name} className="testimonial-avatar" />
        <div>
          <p className="mb-0 fw-semibold" style={{ fontSize: '0.92rem' }}>{name}</p>
          <p className="mb-0" style={{ fontSize: '0.8rem', color: 'var(--color-ink-soft)' }}>{role}</p>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
