const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')

function normalizeImages(images, baseUrl) {
  const media = images?.data ?? images
  const entries = Array.isArray(media) ? media : media ? [media] : []

  return entries.flatMap((entry) => {
    const file = entry?.attributes ?? entry
    if (!file?.url) return []

    let url = file.url
    if (url.startsWith('/')) {
      url = `${baseUrl}${url}`
    } else if (!url.startsWith('http')) {
      url = new URL(url, `${baseUrl}/`).href
    }

    return [{ url, name: file.name ?? '' }]
  })
}

export async function fetchBikes(signal) {
  if (!apiUrl) {
    throw new Error('VITE_API_URL is missing. Set it in the root .env file and restart the app.')
  }

  // Strapi v5 flattens fields onto each item; older responses nest them under attributes.
  const response = await fetch(`${apiUrl}/api/bikes?populate=*`, { signal })
  if (!response.ok) {
    throw new Error(`Strapi returned ${response.status} ${response.statusText}`)
  }

  const payload = await response.json()
  if (!Array.isArray(payload.data)) {
    throw new Error('Strapi returned an invalid bikes collection.')
  }

  return payload.data.map((entry) => {
    const fields = entry.attributes ?? entry
    const price = Number(fields.price)

    if (
      !fields.name ||
      fields.price === null ||
      fields.price === undefined ||
      fields.price === '' ||
      !Number.isFinite(price)
    ) {
      throw new Error('A bike is missing its name or a valid price.')
    }

    return {
      id: entry.documentId ?? entry.id,
      name: fields.name,
      price,
      year: fields.year ? Number(fields.year) : null,
      description: fields.description ?? '',
      images: normalizeImages(fields.images, apiUrl),
      sold: fields.sold === true,
    }
  })
}
