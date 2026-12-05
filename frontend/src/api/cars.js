const strapiUrl = (import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337').replace(/\/+$/, '')

export async function fetchCars(signal) {
  const query = new URLSearchParams({
    'populate[image]': 'true',
    'sort[0]': 'sortOrder:asc',
    'pagination[pageSize]': '3',
  })
  const response = await fetch(`${strapiUrl}/api/cars?${query}`, {
    signal,
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Strapi returned ${response.status} ${response.statusText}`)
  }

  const payload = await response.json()
  if (!Array.isArray(payload.data)) {
    throw new Error('Strapi returned an invalid car collection')
  }

  return payload.data.slice(0, 3).map((car) => {
    const image = car.image?.url || car.image?.data?.attributes?.url
    const price = Number(car.price)

    if (!car.documentId || !car.name || !image || !Number.isFinite(price)) {
      throw new Error('A published car is missing its name, price, or image')
    }

    return {
      documentId: car.documentId,
      name: car.name,
      price,
      image: new URL(image, `${strapiUrl}/`).href,
      year: car.year,
      description: car.description,
    }
  })
}
