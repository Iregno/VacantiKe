# VacantiKe

VacantiKe is a Nairobi-focused rental listing map built with React, Vite, Leaflet, and Supabase. It lets users browse vacant houses by location, filter by price and bedrooms, search Nairobi areas, save favourites locally, and post new listings with a map pin.

## Features

- Interactive Nairobi map with rental price markers
- Supabase-backed listings table
- Price and bedroom filters
- Area search with popular Nairobi suggestions and OpenStreetMap geocoding
- Listing popup cards with WhatsApp contact links
- Local favourites saved in `localStorage`
- Post-listing modal with map-based pin selection
- iOS-inspired glass UI styling

## Tech Stack

- React 19
- Vite 8
- React Leaflet and Leaflet
- Supabase JavaScript client
- ESLint

## Getting Started

Install dependencies:

```powershell
npm install
```

Create a local `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Run the development server:

```powershell
npm.cmd run dev
```

On Windows PowerShell, use `npm.cmd` if `npm run ...` is blocked by execution policy.

## Supabase

The app expects a `listings` table with fields similar to:

```text
id
title
location
price
rooms
bathrooms
contact
features
available
lat
lng
created_at
```

`features` should be stored as an array-compatible field, such as `text[]` or JSON, depending on your Supabase schema.

## Scripts

```powershell
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
npm.cmd run preview
```

## Deployment

This project is ready for Vercel deployment from GitHub.

Add these environment variables in the Vercel project settings:

```env
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Do not commit `.env`. It is ignored by Git and should stay local.

## Repository

GitHub: https://github.com/Iregno/VacantiKe
