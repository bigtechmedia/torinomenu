# Torino Social Landing Page - PRD

## Problem Statement
Create a Landing page for Torino Social restaurant using the uploaded menu document. Each menu item has an eye icon that expands inline to show ingredients, calories, and health advantages.

## Architecture
- **Frontend**: React + Tailwind CSS + Framer Motion (landing page only, no backend needed)
- **Backend**: FastAPI (minimal, serves static health check)
- **Database**: MongoDB (not used for this landing page)
- **Styling**: Deep teal (#1A3A3A), Gold (#D4AF37), Cream (#FDFBF7)
- **Fonts**: Playfair Display (headings), Dancing Script (accents), Outfit (body)

## User Personas
- Restaurant visitors browsing the menu online
- Health-conscious diners checking ingredients/calories before visiting
- Potential customers discovering Torino Social

## Core Requirements
- [x] Hero section with brand identity (TORINO SOCIAL, tagline, CTA)
- [x] Sticky glassmorphism navbar
- [x] 24 menu categories with tab-based navigation
- [x] Search/filter functionality across items
- [x] Eye icon on each item for inline ingredient/calorie/health info expansion
- [x] 160 menu items with accurate nutritional data
- [x] Responsive design (mobile-first)
- [x] Footer with location (Khanpur, Vadodara, Gujarat)

## What's Implemented (Dec 2025)
- Full landing page with hero, menu, footer
- 160 menu items across 24 categories with detailed ingredients, calories, health advantages
- Eye icon inline expand/collapse with framer-motion animations
- Category tabs with horizontal scroll
- Search filtering by name, description, ingredients
- Glassmorphism sticky navbar
- Mobile responsive (1-column stacking)
- Food photography banners for all 24 categories
- Share feature with deep-linking (Copy Link, WhatsApp, X, Facebook)
- Dietary filters (Vegan, Gluten-Free, Nut-Free) with AND logic
- **Full Admin Panel** at /admin with:
  - Menu Items CRUD (add, edit, delete, hide/unhide)
  - Site Branding editor (logo, tagline, hero text, footer address)
  - Categories editor (name, subtitle)
  - Auto-seeding from static data on first visit
  - MongoDB-backed persistence
  - Responsive mobile admin layout

## Prioritized Backlog
- ~~P1: Add high-quality food images per category~~ DONE (Dec 2025)
- ~~P2: Add menu item sharing functionality~~ DONE (Dec 2025)
- P1: Add online reservation/contact form
- P2: Add dark mode toggle
- P3: Add reviews/testimonials section
- ~~P3: Add dietary filters (Vegan, Gluten-Free, Nut-Free)~~ DONE (Dec 2025)
