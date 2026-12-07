const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function BikeCard({ bike, index, onViewDetails }) {
  const firstImage = bike.images[0]

  return (
    <article className="bike-card">
      <div className="bike-card-image">
        {firstImage ? (
          <img src={firstImage.url} alt={bike.name} loading="lazy" />
        ) : (
          <div className="image-placeholder" aria-label="No image available">
            IMAGE UNAVAILABLE
          </div>
        )}
        <span className="number-badge">{String(index + 1).padStart(2, '0')}</span>
        {bike.sold && <span className="sold-badge">SOLD</span>}
      </div>

      <div className="bike-card-content">
        <div className="bike-card-heading">
          <div>
            <h2>{bike.name}</h2>
            {bike.year && <p className="bike-year">{bike.year}</p>}
          </div>
          <p className="bike-price">{priceFormatter.format(bike.price)}</p>
        </div>
        <button className="details-button" onClick={() => onViewDetails(bike)}>
          <span>View Details</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  )
}

export default BikeCard
