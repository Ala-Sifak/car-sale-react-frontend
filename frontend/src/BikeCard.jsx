const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function BikeCard({ bike, index, onSelect }) {
  return (
    <article className="car-card">
      <div className="car-image-wrap">
        <img className="car-image" src={bike.image} alt={bike.name} />
        <span className="car-number">0{index + 1}</span>
        {bike.year && <span className="car-year">{bike.year}</span>}
      </div>
      <div className="car-info">
        <div className="car-title-row">
          <h3>{bike.name}</h3>
          <span className="car-price">{priceFormatter.format(bike.price)}</span>
        </div>
        <button className="details-button" onClick={() => onSelect(bike)}>
          <span>View Details</span>
          <span className="button-arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  )
}

export default BikeCard
