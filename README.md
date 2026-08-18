# VidTube

A full-stack YouTube-style video platform frontend built with React, Redux Toolkit, React Router, Axios, and Tailwind CSS.

## Features

- User registration and login
- Authentication with protected and public-only routes
- Automatic access-token refresh through an Axios interceptor
- Browse videos with pagination / load more
- Video watch page
- Search videos
- Channel profiles
- Subscribe / unsubscribe
- Like videos
- Watch history
- Playlists and playlist management
- Comments
- Channel posts / tweets
- Creator dashboard
- Upload videos
- Edit and delete videos
- Publish / unpublish videos
- User settings
- Responsive dark UI
- Error boundary and basic file validation

## Tech Stack

- React 19
- Vite
- Redux Toolkit
- React Redux
- React Router
- Axios
- Tailwind CSS
- date-fns
- Oxlint

## Project Structure

```text
src/
├── api/                 # API request modules
├── app/                 # Redux store
├── components/          # Reusable UI components
├── features/            # Redux slices and async logic
├── pages/               # Application pages
├── routes/              # React Router configuration
└── utils/               # Utility functions
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ShubhamGogarkar/vidtube-frontend.git
cd vidtube-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Configure the backend API URL in your `.env` file using the `VITE_API_BASE_URL` variable.

The frontend expects the VidTube backend API to be running and accessible at this URL.

> Never commit your `.env` file or private credentials. `.env` is already included in `.gitignore`.

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL printed by Vite.

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run preview  # Preview production build
npm run lint     # Run Oxlint
```

## Backend

VidTube is a frontend client for a separate backend API.

The frontend communicates with the backend through Axios using:

```env
VITE_API_BASE_URL=<backend-api-url>
```

Authentication uses HTTP credentials/cookies, and the Axios response interceptor handles token-refresh requests when an authenticated request receives a `401` response.

## Authentication Flow

1. User logs in through the frontend.
2. Authentication credentials are handled by the backend.
3. The frontend loads the current user when the application starts.
4. Protected routes require authentication.
5. If an authenticated request returns `401`, the Axios interceptor attempts a token refresh.
6. The original request is retried after a successful refresh.

## Notes

- This repository contains the frontend only.
- A working backend API is required for authentication, videos, comments, playlists, subscriptions, likes, history, dashboard features, and other server-backed functionality.
- API configuration belongs in `.env`, while `.env.example` documents the required variable without exposing environment-specific values.

## Related Repository

Backend API:
https://github.com/ShubhamGogarkar/vidtube-backend

## License

This project is for learning and portfolio purposes.