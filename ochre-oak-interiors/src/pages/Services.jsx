import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import { services, process } from '../data/content'

const Services = () => {
  return (
    <div>
      {/* ---------------- PAGE HEADER ---------------- */}
      <section className="section section-tight" style={{ paddingTop: '7rem' }}>
        <div className="container">
          <p className="eyebrow mb-3">Services</p>
          <h1 className="display-4 mb-4" style={{ maxWidth: '20ch' }}>
            Six ways we help a house become a home.
          </h1>
          <p style={{ color: 'var(--color-ink-soft)', maxWidth: '58ch', fontSize: '1.05rem' }}>
            Every service can stand alone or combine into a single, fully managed project — we
            scope it to what your space and budget actually need.
          </p>
        </div>
      </section>

      {/* ---------------- SERVICE CARDS ---------------- */}
      <section className="section pt-0">
        <div className="container">
          <div className="row g-4">
            {services.map((s) => (
              <div className="col-md-6 col-lg-4" key={s.index}>
                <ServiceCard {...s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS DETAIL ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-6">
              <p className="eyebrow mb-3">Engagement</p>
              <h2 className="display-6">How a project actually runs, stage by stage.</h2>
            </div>
          </div>
          <div className="row g-0 border-top" style={{ borderColor: 'var(--color-line)' }}>
            {process.map((step, i) => (
              <div
                className="col-md-6 col-lg-3 py-4 px-3 border-bottom border-lg-end"
                style={{ borderColor: 'var(--color-line)' }}
                key={step.step}
              >
                <span className="service-index d-block mb-3">{step.step}</span>
                <h3 className="h6 mb-2">{step.title}</h3>
                <p className="mb-0" style={{ color: 'var(--color-ink-soft)', fontSize: '0.92rem' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PRICING NOTE ---------------- */}
      <section className="section">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-7">
              <p className="eyebrow mb-3">Investment</p>
              <h2 className="display-6 mb-3">Design fees from &pound;95/hr, project fees quoted after consultation.</h2>
              <p style={{ color: 'var(--color-ink-soft)', maxWidth: '60ch' }}>
                Every project begins with a paid 90-minute consultation, which is credited toward
                your design fee if you proceed. We&rsquo;ll always give you a written scope before
                any sourcing begins.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <Link to="/contact" className="btn btn-ochre">
                Book Your Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
