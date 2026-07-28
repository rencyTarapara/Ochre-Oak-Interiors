import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  projectType: 'Full Interior Design',
  message: '',
}

const Contact = () => {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Static-site placeholder: wire this up to Formspree, Netlify Forms,
    // or your own API endpoint to actually receive submissions.
    console.log('Contact form submitted:', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <div>
      {/* ---------------- PAGE HEADER ---------------- */}
      <section className="section section-tight" style={{ paddingTop: '7rem' }}>
        <div className="container">
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="display-4 mb-4" style={{ maxWidth: '20ch' }}>
            Tell us about the room that isn&rsquo;t working yet.
          </h1>
          <p style={{ color: 'var(--color-ink-soft)', maxWidth: '58ch', fontSize: '1.05rem' }}>
            Send a few details and we&rsquo;ll reply within two working days to arrange your
            consultation.
          </p>
        </div>
      </section>

      {/* ---------------- FORM + INFO ---------------- */}
      <section className="section pt-0">
        <div className="container">
          <div className="row g-5">
            {/* Form */}
            <div className="col-lg-7">
              <div className="card-custom">
                {submitted && (
                  <div
                    className="mb-4 p-3 d-flex align-items-center gap-2"
                    style={{
                      backgroundColor: 'rgba(109,115,87,0.12)',
                      border: '1px solid var(--color-sage)',
                      borderRadius: 'var(--radius)',
                      color: 'var(--color-sage)',
                    }}
                    role="status"
                  >
                    <i className="bi bi-check-circle fs-5"></i>
                    <span>Thank you — your message has been noted. We&rsquo;ll be in touch shortly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label-custom d-block">Full name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control form-control-custom"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label-custom d-block">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control form-control-custom"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label-custom d-block">Phone (optional)</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-control form-control-custom"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="projectType" className="form-label-custom d-block">Project type</label>
                      <select
                        id="projectType"
                        name="projectType"
                        className="form-select form-control-custom"
                        value={form.projectType}
                        onChange={handleChange}
                      >
                        <option>Full Interior Design</option>
                        <option>Space Planning</option>
                        <option>Renovation Consulting</option>
                        <option>Furniture & Sourcing</option>
                        <option>Colour & Material Palette</option>
                        <option>Styling & Staging</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label htmlFor="message" className="form-label-custom d-block">Tell us about your space</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        className="form-control form-control-custom"
                        value={form.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-ochre">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Studio info */}
            <div className="col-lg-5">
              <div className="mb-5">
                <p className="eyebrow mb-3">Studio</p>
                <h2 className="h4 mb-4">Ochre &amp; Oak Interiors</h2>
                <ul className="list-unstyled d-flex flex-column gap-3">
                  <li className="d-flex gap-3">
                    <i className="bi bi-geo-alt" style={{ color: 'var(--color-ochre)' }}></i>
                    <span style={{ color: 'var(--color-ink-soft)' }}>14 Denbigh Mews, London SW1V, UK</span>
                  </li>
                  <li className="d-flex gap-3">
                    <i className="bi bi-envelope" style={{ color: 'var(--color-ochre)' }}></i>
                    <span style={{ color: 'var(--color-ink-soft)' }}>hello@ochreandoak.studio</span>
                  </li>
                  <li className="d-flex gap-3">
                    <i className="bi bi-telephone" style={{ color: 'var(--color-ochre)' }}></i>
                    <span style={{ color: 'var(--color-ink-soft)' }}>+44 20 7946 0192</span>
                  </li>
                  <li className="d-flex gap-3">
                    <i className="bi bi-clock" style={{ color: 'var(--color-ochre)' }}></i>
                    <span style={{ color: 'var(--color-ink-soft)' }}>Mon&ndash;Fri, 9:00&ndash;18:00</span>
                  </li>
                </ul>
              </div>

              <div
                style={{
                  aspectRatio: '4/3',
                  backgroundColor: 'var(--color-plaster-deep)',
                  border: '1px solid var(--color-line)',
                  borderRadius: 'var(--radius)',
                }}
                className="d-flex align-items-center justify-content-center text-center p-4"
              >
                <div>
                  <i className="bi bi-map fs-2 d-block mb-2" style={{ color: 'var(--color-oak)' }}></i>
                  <p className="mb-0" style={{ color: 'var(--color-ink-soft)', fontSize: '0.9rem' }}>
                    Map embed placeholder — drop in a Google Maps or Mapbox iframe here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
