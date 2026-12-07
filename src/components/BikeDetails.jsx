const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function BikeDetails({ bike, onClose }) {
  const message = encodeURIComponent(`I am interested in ${bike.name}`)
  const whatsAppUrl = `https://wa.me/94XXXXXXXXX?text=${message}`

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="bike-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bike-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close details">
          ×
        </button>

        <div className="modal-gallery">
          <div className="modal-main-image">
            {bike.image ? (
              <img src={bike.image} alt={bike.name} />
            ) : (
              <div className="image-placeholder">IMAGE UNAVAILABLE</div>
            )}
            {bike.sold && <span className="sold-badge">SOLD</span>}
          </div>
        </div>

        <div className="modal-content">
          <p className="eyebrow">
            {bike.year ? `MODEL YEAR / ${bike.year}` : 'SUPER CAR SALE'}
          </p>
          <h2 id="bike-modal-title">{bike.name}</h2>
          <p className="modal-price">{priceFormatter.format(bike.price)}</p>
          {bike.description && <p className="modal-description">{bike.description}</p>}
          <a className="whatsapp-button" href={whatsAppUrl} target="_blank" rel="noreferrer">
            Contact on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  )
}

export default BikeDetails
