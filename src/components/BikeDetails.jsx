import { useState } from 'react'

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function BikeDetails({ bike, onClose }) {
  const [activeImage, setActiveImage] = useState(0)
  const selectedImage = bike.images[activeImage]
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
            {selectedImage ? (
              <img src={selectedImage.url} alt={selectedImage.name || bike.name} />
            ) : (
              <div className="image-placeholder">IMAGE UNAVAILABLE</div>
            )}
            {bike.sold && <span className="sold-badge">SOLD</span>}
          </div>

          {bike.images.length > 1 && (
            <div className="thumbnail-list" aria-label="Image gallery">
              {bike.images.map((image, index) => (
                <button
                  className={`thumbnail${activeImage === index ? ' is-active' : ''}`}
                  key={`${image.url}-${index}`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={activeImage === index}
                >
                  <img src={image.url} alt="" />
                </button>
              ))}
            </div>
          )}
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
