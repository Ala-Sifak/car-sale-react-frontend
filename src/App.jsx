import { useEffect, useState } from 'react'
import BikeCard from './components/BikeCard.jsx'
import BikeDetails from './components/BikeDetails.jsx'
import { fetchBikes } from './api/bikes.js'

function App() {
  const [bikes, setBikes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedBike, setSelectedBike] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadBikes() {
      setLoading(true)
      setError('')

      try {
        const collection = await fetchBikes(controller.signal)
        if (active) setBikes(collection)
      } catch (requestError) {
        if (active && requestError.name !== 'AbortError') {
          setError(requestError.message || 'Unable to load bikes. Please try again.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadBikes()

    return () => {
      active = false
      controller.abort()
    }
  }, [retryCount])

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Super Car Sale home">
          <span className="brand-mark">S</span>
          <span>SUPER <span className="brand-light">CAR SALE</span></span>
        </a>
        <a className="header-link" href="#collection">THE COLLECTION <span>↘</span></a>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">CURATED WITHOUT COMPROMISE</p>
          <h1>Find your next<br /><em>great ride.</em></h1>
          <p className="hero-description">
            A considered collection of remarkable machines, ready for the road ahead.
          </p>
          <a className="hero-link" href="#collection">EXPLORE THE COLLECTION <span>↓</span></a>
          <span className="hero-index" aria-hidden="true">01 — 03</span>
        </section>

        <section className="collection section-width" id="collection" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / THE LINEUP</p>
              <h2 id="collection-title">The collection<span>.</span></h2>
            </div>
            <p className="section-note">THREE ICONS. ONE STANDARD.</p>
          </div>

          {error && (
            <div className="collection-message error-message" role="alert">
              <p>Could not load the collection: {error}</p>
              <button className="retry-button" onClick={() => setRetryCount((count) => count + 1)}>
                Retry
              </button>
            </div>
          )}

          {loading && (
            <div className="bike-grid" aria-label="Loading bikes" aria-busy="true">
              {Array.from({ length: 6 }, (_, index) => (
                <div className="bike-skeleton" key={index}>
                  <div className="skeleton-image" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                </div>
              ))}
            </div>
          )}

          {!loading && !error && bikes.length === 0 && (
            <div className="collection-message">No vehicles available.</div>
          )}

          {!loading && bikes.length > 0 && (
            <div className="bike-grid">
              {bikes.map((bike, index) => (
                <BikeCard
                  key={bike.id ?? `${bike.name}-${index}`}
                  bike={bike}
                  index={index}
                  onViewDetails={setSelectedBike}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#" aria-label="Super Car Sale home">
          <span className="brand-mark">S</span>
          <span>SUPER <span className="brand-light">CAR SALE</span></span>
        </a>
        <span>EXCEPTIONAL BY NATURE.</span>
        <span>© {new Date().getFullYear()} SUPER CAR SALE</span>
      </footer>

      {selectedBike && (
        <BikeDetails
          key={selectedBike.id ?? selectedBike.name}
          bike={selectedBike}
          onClose={() => setSelectedBike(null)}
        />
      )}
    </div>
  )
}

export default App
