# AnimeFlow

Build and share your anime universe, powered by Remix and on-chain.

## Overview

AnimeFlow is a no-code/low-code platform for individuals to easily create and manage their own anime streaming websites using Remix, with optional on-chain features.

## Features

### Drag-and-Drop Anime Site Builder
An intuitive no-code/low-code interface allowing users to select pre-designed templates, customize layouts, add sections, and integrate content without writing code. Supports drag-and-drop functionality for elements.

### Remix Starter Kit for Anime Sites
A pre-configured Remix project optimized for anime websites. Includes essential boilerplate code, routing, SEO configurations, and deployment guides to get users started rapidly.

### Anime Data Integration
A tool or integrated API to automatically fetch and update anime metadata (titles, synopses, genres, posters, trailers) from reliable sources. Includes options for manual input or updates.

### User Watchlist & Rating System
Core user engagement features enabling users of the created anime sites to create personal watchlists, rate episodes/series, and leave comments.

## Tech Stack

- **Frontend**: Remix, React, Tailwind CSS, Framer Motion
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **APIs**: Jikan API (MyAnimeList), Stripe
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account
- Stripe account (for subscription features)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/animeflow.git
cd animeflow
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
animeflow-remix/
├── app/
│   ├── routes/
│   ├── components/
│   │   ├── ui/
│   │   ├── anime/
│   │   ├── templates/
│   │   └── builder/
│   ├── services/
│   ├── models/
│   ├── hooks/
│   ├── styles/
│   └── utils/
├── supabase/
│   └── migrations/
└── public/
```

## Subscription Plans

- **Free**: Basic features for personal use
- **Pro**: Everything you need for a professional anime site
- **Enterprise**: Advanced features for large organizations

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [Jikan API](https://jikan.moe/) for anime data
- [Supabase](https://supabase.io/) for backend services
- [Remix](https://remix.run/) for the web framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations

