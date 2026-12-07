const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')

function getImageUrl(image) {
  if (!image || !image.url) return ''
  if (image.url.startsWith('http')) return image.url
  return `${apiUrl}${image.url}`
}

export async function fetchCars(signal) {
  if (!apiUrl) {
    throw new Error('VITE_API_URL is missing. Set it in the root .env file and restart the app.')
  }

  // Populate the single media field; Strapi v5 returns the other fields flat on each item.
  const response = await fetch(`${apiUrl}/api/cars?populate=*`, { signal })
  if (!response.ok) {
    throw new Error(`Strapi returned ${response.status} ${response.statusText}`)
  }

  const payload = await response.json()
  if (!Array.isArray(payload.data)) {
    throw new Error('Strapi returned an invalid cars collection.')
  }

  return payload.data
    .map((item) => {
      const price = Number(item.price)

      if (
        !item.name ||
        item.price === null ||
        item.price === undefined ||
        item.price === '' ||
        !Number.isFinite(price)
      ) {
        throw new Error('A car is missing its name or a valid price.')
      }

      return {
        id: item.id,
        name: item.name,
        price,
        year: item.year ?? null,
        description: item.description ?? '',
        sortOrder: item.sortOrder ?? 0,
        image: getImageUrl(item.image),
      }
    })
    .sort((first, second) => first.sortOrder - second.sortOrder)
}
