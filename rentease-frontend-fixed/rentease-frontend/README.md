# RentEase frontend starter

A responsive React + Vite frontend prototype for a property rental marketplace. It includes eight screens: homepage, property search, property details, login/register, add-property flow, owner dashboard, tenant dashboard and admin dashboard.

## Requirements
- Node.js LTS (npm included)
- VS Code (recommended)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Main routes
- `/` – Homepage
- `/properties` – Browse and filter listings
- `/properties/:id` – Property details
- `/login` – Login / registration UI
- `/add-property` – Multi-step property listing form
- `/owner` – Owner dashboard
- `/tenant` – Tenant dashboard
- `/admin` – Admin dashboard

## Project structure

```text
src/
  components/Shared.jsx   Shared navbar, footer, search panel and property card
  data/properties.js      Temporary sample property data
  pages/                  Page-level React components
  App.jsx                 Route configuration
  main.jsx                Application entry point
  styles.css              Responsive design system and page styles
```

## Important implementation notes
- This is a frontend-only prototype. Login, registration, enquiry submission, property publishing, approvals and dashboard figures are demonstration interactions, not secure or persistent backend features.
- Replace sample data in `src/data/properties.js` with API responses when the Django backend is ready.
- Property photos use remote Unsplash image URLs and require an internet connection.
- Before production, implement real authentication, role-based authorization, server-side validation, image uploads, moderation, privacy controls and secure enquiry handling in the backend.
