# Mikems Hair Website

A responsive four-page React + Vite website for Mikems Hair, Owerri. The supplied storefront photo is used as the homepage hero background and is also reused on the About and brand sections.

## Run locally

1. Install Node.js (18 or newer recommended).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown by Vite.
5. Run `npm run build` to create the production site in `dist/`.

## Deploy to Vercel

1. Create a GitHub repository and upload the contents of this folder (not the enclosing zip folder).
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically. Use build command `npm run build` and output directory `dist`.
4. Deploy. The included `vercel.json` supports client-side routes.

## Edit the catalogue

Edit `src/data/products.js`. The current catalogue names are sample categories only; confirm actual stock, product descriptions and prices with Mikems Hair before publishing. Replace the sample image URLs with approved product photographs when available.

## Business details used

- Phone / WhatsApp: +234 813 507 9396
- Facebook: Mikemshair (`https://www.facebook.com/Mikemshair`)
- Address: Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria
- Maps search: G22R+PP Owerri
- Business hours: closes at 7:00 PM (no opening days or start time have been assumed)

The contact form validates the fields and opens WhatsApp with a prefilled message. It does not claim to store or submit data to a server. There is no checkout or payment flow.

## Before going live

- Confirm which catalogue items are actually available.
- Replace sample product photography and edit product descriptions/prices.
- Confirm the Facebook page URL and business hours.
- Test WhatsApp, maps and phone links on a mobile device.
