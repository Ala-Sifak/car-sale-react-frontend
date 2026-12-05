const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function CarCard({ car, index, onSelect }) {
  return (
    <article className="car-card">
      <div className="car-image-wrap">
        <img className="car-image" src={car.image} alt={car.name} />
        <span className="car-number">0{index + 1}</span>
        {car.year && <span className="car-year">{car.year}</span>}
      </div>
      <div className="car-info">
        <div className="car-title-row">
          <h3>{car.name}</h3>
          <span className="car-price">{priceFormatter.format(car.price)}</span>
        </div>
        <button className="details-button" onClick={() => onSelect(car)}>
          <span>View Details</span>
          <span className="button-arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  )
}

export default CarCard
