const configuredApiUrl = import.meta.env.VITE_API_URL
  ?.trim()
  .replace(/^(https?:\/\/)(?:https?:\/\/)+/i, '$1')
const apiUrl = (configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:1337' : '')).replace(/\/+$/, '')

export async function fetchBikes(signal) {
  if (!apiUrl) {
    throw new Error('VITE_API_URL is not configured for this deployment. Set it to the public Strapi origin and rebuild the frontend.')
  }

  const response = await fetch(`${apiUrl}/api/bikes?populate=*`, {
    signal,
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Strapi returned ${response.status} ${response.statusText}`)
  }

  const payload = await response.json()
  if (!Array.isArray(payload.data)) {
    throw new Error('Strapi returned an invalid bike collection')
  }

  return payload.data.slice(0, 3).map((bike) => {
    const image = bike.image?.url || bike.image?.data?.attributes?.url
    const price = Number(bike.price)

    if (!bike.documentId || !bike.name || !image || !Number.isFinite(price)) {
      throw new Error('A published bike is missing its name, price, or image')
    }

    return {
      documentId: bike.documentId,
      name: bike.name,
      price,
      image: new URL(image, `${apiUrl}/`).href,
      year: bike.year,
      description: bike.description,
    }
  })
}
