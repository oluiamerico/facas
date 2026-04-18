# Fritadeira

A React + Vite e-commerce landing page for an air fryer product, targeting the Portuguese market.

## Tech Stack

- **Frontend:** React 19 with Vite 8
- **Styling:** Plain CSS (`App.css`, `index.css`)
- **Backend:** PHP (in `/api/`) for payment processing
- **Package Manager:** npm

## Project Structure

```
fritadeira/
├── api/                  # PHP backend (payment processing)
│   └── payment.php
├── public/               # Static assets (payment logos, product images)
├── src/
│   ├── components/       # React UI components
│   │   ├── TopSections.jsx
│   │   ├── MiddleSections.jsx
│   │   ├── BottomSections.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── *Modal.jsx
│   ├── assets/           # Images and SVGs
│   ├── App.jsx           # Root component / routing state
│   ├── main.jsx          # React entry point
│   ├── App.css
│   └── index.css
├── index.html
├── vite.config.js        # Vite config (host: 0.0.0.0, port: 5000)
└── package.json
```

## Development

```bash
npm install
npm run dev   # Starts Vite dev server on port 5000
```

## Key Features

- Product landing page with pricing, reviews, and specifications
- Shopping cart and multi-step checkout flow
- Portuguese payment methods: MBWay and Multibanco (via waymb.com API)
- Portuguese postal code (CP) lookup via geoapi.pt / zippopotam.us
- NIF (Portuguese Tax ID) validation

## Workflow

- **Start application:** `npm run dev` on port 5000 (webview)
