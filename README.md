# Apex Atelier

The React/Vite storefront reads its three homepage listings from the Strapi Bike collection. Names, prices, photos, display order, and optional year/description are managed in Strapi; the frontend contains no catalog data.

## Run Strapi

Start the Strapi project in `backend`:

```powershell
Set-Location backend
npm install
npm run develop
```

Open [http://localhost:1337/admin](http://localhost:1337/admin) and create an administrator account if needed. In **Settings → Users & Permissions plugin → Roles → Public**, enable **Bike → find** so the homepage can read published bikes. Do not enable public create, update, or delete permissions.

In **Content Manager → Bike**, create and publish exactly three entries. Each requires:

- **Name**: the bike name shown on the card
- **Price**: a number; shown in USD
- **Image**: one image from the Strapi Media Library
- **Sort order**: an integer that controls the card position

Year and description are optional. The first three published bikes are displayed.

## Run the React frontend

From this project directory:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

The app uses the configured Strapi origin in `VITE_API_URL` when provided; otherwise it uses the public Railway Strapi origin from `.env.example`. Set `VITE_API_URL` in the root `.env` for local development or in the live frontend host's build environment to override the default. Vite embeds this value at build time.

The Strapi backend includes the Bike collection type. After deploying or updating the backend, allow public reads in **Settings → Users & Permissions plugin → Roles → Public** by enabling **Bike → find**. On the Strapi host, set `FRONTEND_URLS` to the exact frontend origin (for example, `https://www.example.com`; use comma-separated origins if there is more than one), or `*` for this public catalog API, then restart Strapi. This allows the browser to read the API across origins.

The storefront fetches the latest published bikes on load, every 30 seconds, and when a background tab becomes visible. It requests up to three bikes and their image media from Strapi. Image uploads are served by Strapi.

## Build and lint

```powershell
npm run build
npm run lint
```
