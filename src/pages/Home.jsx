import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import { services, testimonials, portfolioProjects, process } from '../data/content'

const Home = () => {
  const featuredServices = services.slice(0, 3)
  const featuredProject = portfolioProjects[0]

  return (
    <div>
      {/* ---------------- HERO ---------------- */}
      <section
        className="d-flex align-items-center"
        style={{
          minHeight: '92vh',
          backgroundImage:
            "linear-gradient(120deg, rgba(43,36,28,0.72), rgba(43,36,28,0.42)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=70')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-8">
              <p className="eyebrow eyebrow--light mb-4">Interior Design Studio — London</p>
              <h1
                className="display-3 mb-4"
                style={{ color: 'var(--color-plaster)', lineHeight: 1.08 }}
              >
                Rooms built around <em style={{ fontStyle: 'italic', color: 'var(--color-ochre)' }}>how you live</em>, not how they photograph.
              </h1>
              <p
                className="mb-5"
                style={{ color: 'rgba(250,246,236,0.85)', maxWidth: '52ch', fontSize: '1.1rem' }}
              >
                We plan, source and style considered interiors — from a single room to a full renovation — grounded in material honesty and daily use.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-ochre">
                  Book a Consultation
                </Link>
                <Link to="/portfolio" className="btn btn-outline-light-custom">
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- INTRO / MATERIAL SWATCHES ---------------- */}
      <section className="section">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <p className="eyebrow mb-3">The Studio</p>
              <h2 className="display-6 mb-4">
                Every project starts on the material board, not the mood board.
              </h2>
              <div className="divider-swatch mb-4">
                <span style={{ backgroundColor: 'var(--color-oak)' }}></span>
                <span style={{ backgroundColor: 'var(--color-ochre)' }}></span>
                <span style={{ backgroundColor: 'var(--color-sage)' }}></span>
              </div>
              <p style={{ color: 'var(--color-ink-soft)' }}>
                Founded in 2014, Ochre &amp; Oak works across London and the home counties, pairing
                spatial planning with a restrained, material-led palette — plaster, oak, stone and
                ochre pigment — chosen to age well and suit how a home is actually used.
              </p>
              <Link to="/services" className="btn btn-outline-ink mt-2">
                Our Services
              </Link>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                <div className="col-7">
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=70"
                    alt="Considered bedroom interior with natural materials"
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', borderRadius: 'var(--radius)' }}
                  />
                </div>
                <div className="col-5 d-flex flex-column gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=70"
                    alt="Warm living room with oak furniture"
                    style={{ objectFit: 'cover', borderRadius: 'var(--radius)', height: '48%' }}
                    className="w-100"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1556909114-44e3e70034e2?auto=format&fit=crop&w=500&q=70"
                    alt="Minimal kitchen detail"
                    style={{ objectFit: 'cover', borderRadius: 'var(--radius)', height: '48%' }}
                    className="w-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-6">
              <p className="eyebrow mb-3">How We Work</p>
              <h2 className="display-6">A four-stage process, the same for every scale of project.</h2>
            </div>
          </div>
          <div className="row g-4">
            {process.map((step) => (
              <div className="col-sm-6 col-lg-3" key={step.step}>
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

      {/* ---------------- SERVICES PREVIEW ---------------- */}
      <section className="section">
        <div className="container">
          <div className="row mb-5 align-items-end">
            <div className="col-lg-7">
              <p className="eyebrow mb-3">What We Offer</p>
              <h2 className="display-6">Services built around your project, from planning to final styling.</h2>
            </div>
            <div className="col-lg-5 text-lg-end mt-4 mt-lg-0">
              <Link to="/services" className="btn-outline-ink btn d-inline-block">
                All Services
              </Link>
            </div>
          </div>
          <div className="row g-4">
            {featuredServices.map((s) => (
              <div className="col-md-4" key={s.index}>
                <ServiceCard {...s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BEFORE / AFTER PREVIEW ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <p className="eyebrow mb-3">See the Transformation</p>
              <h2 className="display-6 mb-4">Drag the handle. See the room before we arrived.</h2>
              <p style={{ color: 'var(--color-ink-soft)' }}>
                Every project is documented from first walkthrough to final styling. This is the
                Kensington townhouse living room — six weeks, one material palette.
              </p>
              <Link to="/portfolio" className="btn btn-ochre mt-2">
                View Full Portfolio
              </Link>
            </div>
            <div className="col-lg-7">
              <BeforeAfterSlider {...featuredProject} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-6">
              <p className="eyebrow mb-3">Client Words</p>
              <h2 className="display-6">Considered, not decorated — in their own words.</h2>
            </div>
          </div>
          <div className="row g-4">
            {testimonials.map((t) => (
              <div className="col-md-6 col-lg-4" key={t.id}>
                <TestimonialCard {...t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="section-ink section">
        <div className="container text-center">
          <p className="eyebrow eyebrow--light mb-3">Start Your Project</p>
          <h2 className="display-5 mb-4">Let&rsquo;s make your next room the one you don&rsquo;t want to leave.</h2>
          <Link to="/contact" className="btn btn-outline-light-custom">
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
