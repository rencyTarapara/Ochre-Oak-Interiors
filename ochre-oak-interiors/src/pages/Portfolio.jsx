import { useState } from 'react'
import { Link } from 'react-router-dom'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import { portfolioProjects, portfolioCategories } from '../data/content'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter)

  return (
    <div>
      {/* ---------------- PAGE HEADER ---------------- */}
      <section className="section section-tight" style={{ paddingTop: '7rem' }}>
        <div className="container">
          <p className="eyebrow mb-3">Portfolio</p>
          <h1 className="display-4 mb-4" style={{ maxWidth: '22ch' }}>
            Drag each slider to see the room before we arrived.
          </h1>
          <p style={{ color: 'var(--color-ink-soft)', maxWidth: '58ch', fontSize: '1.05rem' }}>
            A selection of recent projects across London, each shown as it was found and as it
            was handed back.
          </p>
        </div>
      </section>

      {/* ---------------- FILTERS ---------------- */}
      <section className="pt-0 pb-4">
        <div className="container">
          <div className="d-flex flex-wrap gap-2">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY ---------------- */}
      <section className="section pt-4">
        <div className="container">
          <div className="row g-5">
            {filteredProjects.map((project) => (
              <div className="col-md-6" key={project.id}>
                <BeforeAfterSlider {...project} />
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="text-center" style={{ color: 'var(--color-ink-soft)' }}>
              No projects in this category yet — check back soon.
            </p>
          )}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="section-ink section">
        <div className="container text-center">
          <p className="eyebrow eyebrow--light mb-3">Your Project Next</p>
          <h2 className="display-5 mb-4">Have a space in mind? Let&rsquo;s talk about it.</h2>
          <Link to="/contact" className="btn btn-outline-light-custom">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
