import { Link } from 'react-router-dom'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer-custom">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4">
            <p className="brand-mark" style={{ color: 'var(--color-plaster)' }}>
              Ochre <em>&amp;</em> Oak
            </p>
            <p className="mt-3 mb-0" style={{ color: 'rgba(250,246,236,0.7)', maxWidth: '32ch' }}>
              A material-led interior design studio working across London and the home counties.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <p className="eyebrow eyebrow--light mb-3">Studio</p>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <p className="eyebrow eyebrow--light mb-3">Contact</p>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ color: 'rgba(250,246,236,0.8)' }}>
              <li>hello@ochreandoak.studio</li>
              <li>+44 20 7946 0192</li>
              <li>14 Denbigh Mews, London SW1V</li>
            </ul>
          </div>

          <div className="col-lg-3">
            <p className="eyebrow eyebrow--light mb-3">Follow</p>
            <div className="d-flex gap-3">
              <a href="#" aria-label="Instagram"><i className="bi bi-instagram fs-5"></i></a>
              <a href="#" aria-label="Pinterest"><i className="bi bi-pinterest fs-5"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin fs-5"></i></a>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(250,246,236,0.15)' }} className="my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <small style={{ color: 'rgba(250,246,236,0.55)' }}>
            &copy; {year} Ochre &amp; Oak Interiors. All rights reserved.
          </small>
          <small style={{ color: 'rgba(250,246,236,0.55)' }}>
            Built with React &amp; Bootstrap.
          </small>
        </div>
      </div>
    </footer>
  )
}

export default Footer
