const ServiceCard = ({ index, title, description, icon }) => {
  return (
    <div className="card-custom hover-lift">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <span className="service-index">{index}</span>
        <i className={`bi ${icon} fs-3`} style={{ color: 'var(--color-ochre)' }}></i>
      </div>
      <h3 className="h5 mb-3">{title}</h3>
      <p className="mb-0" style={{ color: 'var(--color-ink-soft)' }}>
        {description}
      </p>
    </div>
  )
}

export default ServiceCard
