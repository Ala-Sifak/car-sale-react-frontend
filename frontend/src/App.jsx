import { useEffect, useState } from 'react'
import CarCard from './CarCard.jsx'
import { fetchCars } from './api/cars.js'

function App() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCar, setSelectedCar] = useState(null)

  useEffect(() => {
    let active = true
    let requestInFlight = false
    const controller = new AbortController()

    const refreshCars = async () => {
      if (requestInFlight) return
      requestInFlight = true

      try {
        const latestCars = await fetchCars(controller.signal)
        if (active) {
          setCars(latestCars)
          setError('')
        }
      } catch (fetchError) {
        if (active && fetchError.name !== 'AbortError') {
          setError(fetchError.message)
        }
      } finally {
        requestInFlight = false
        if (active) setLoading(false)
      }
    }

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refreshCars()
    }

    refreshCars()
    const intervalId = window.setInterval(refreshCars, 30000)
    document.addEventListener('visibilitychange', refreshWhenVisible)

    return () => {
      active = false
      controller.abort()
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', refreshWhenVisible)
    }
  }, [])

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Apex Atelier home">
          <span className="brand-mark">A</span>
          <span>APEX <span className="brand-light">ATELIER</span></span>
        </a>
        <a className="topbar-link" href="#collection">
          THE COLLECTION <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> THE ART OF THE DRIVE</p>
          <h1 id="hero-title">Made to<br /><em>move you.</em></h1>
          <p className="hero-description">
            A considered collection of extraordinary machines.<br className="desktop-break" />
            For the moments that stay with you.
          </p>
          <a className="hero-cta" href="#collection">
            EXPLORE THE COLLECTION <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-aside" aria-hidden="true">
          <span className="aside-line" />
          <span>CURATED WITHOUT COMPROMISE</span>
          <span className="aside-index">01 — 03</span>
        </div>
        <div className="hero-watermark" aria-hidden="true">A</div>
      </section>

      <section className="collection" id="collection" aria-labelledby="collection-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / THE LINEUP</p>
            <h2 id="collection-title">The collection<span>.</span></h2>
          </div>
          <p className="section-note">THREE ICONS. ONE STANDARD.</p>
        </div>

        <div className="car-grid" aria-live="polite">
          {cars.map((car, index) => (
            <CarCard
              key={car.documentId}
              car={car}
              index={index}
              onSelect={setSelectedCar}
            />
          ))}
          {loading && cars.length === 0 && (
            <p className="collection-message">Loading the collection...</p>
          )}
          {!loading && cars.length === 0 && !error && (
            <p className="collection-message">
              No published cars yet. Add and publish three cars in Strapi.
            </p>
          )}
          {error && (
            <p className="collection-message collection-error" role="alert">
              Could not load the collection: {error}
            </p>
          )}
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#" aria-label="Apex Atelier home">
          <span className="brand-mark">A</span>
          <span>APEX <span className="brand-light">ATELIER</span></span>
        </a>
        <span>EXCEPTIONAL BY NATURE.</span>
        <span>© 2024 APEX ATELIER</span>
      </footer>

      {selectedCar && (
        <div className="dialog-backdrop" onClick={() => setSelectedCar(null)}>
          <section
            className="car-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="dialog-close"
              onClick={() => setSelectedCar(null)}
              aria-label="Close vehicle details"
            >
              ×
            </button>
            <p className="eyebrow">
              A CLOSER LOOK{selectedCar.year ? ` / ${selectedCar.year}` : ''}
            </p>
            <h2 id="dialog-title">{selectedCar.name}</h2>
            {selectedCar.description && (
              <p className="dialog-spec">{selectedCar.description}</p>
            )}
            <p className="dialog-price">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(selectedCar.price)}
            </p>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
