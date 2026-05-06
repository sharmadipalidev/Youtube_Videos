# YouTube Videos App

A React + Vite project that fetches YouTube video data from the FreeAPI public endpoint and renders it as a responsive video gallery with simple pagination.

## Overview

This app:

- fetches videos from `https://api.freeapi.app`
- shows a thumbnail, title, and description for each video
- supports `Previous` and `Next` pagination
- shows a basic error message if the API request fails
- uses custom CSS for a bold, card-based UI

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES modules)
- CSS
- FreeAPI public YouTube videos endpoint

## How It Works

1. `src/main.jsx` mounts the React app.
2. `src/App.jsx` stores `videos`, `page`, and `error` in state.
3. When `page` changes, `useEffect()` calls `getYouTubeVideos()`.
4. The app fetches paginated data from the FreeAPI endpoint.
5. The response is stored in state and rendered as video cards.
6. CSS in `src/App.css` controls the layout and styling.

## Data Flow Diagram

```mermaid
flowchart TD
    A[User opens app] --> B[src/main.jsx mounts App]
    B --> C[src/App.jsx renders]
    C --> D[useEffect watches page]
    D --> E[Fetch FreeAPI YouTube videos]
    E --> F{Request successful?}
    F -- Yes --> G[setVideos with API response]
    F -- No --> H[setError with failure message]
    G --> I[Render video cards]
    I --> J[User clicks Previous or Next]
    J --> K[Update page state]
    K --> D
```

## Component Diagram

```text
main.jsx
  -> App.jsx
      -> page state
      -> videos state
      -> error state
      -> fetch API data
      -> render:
         - heading
         - error message
         - video grid
         - pagination buttons
```

## Project Structure

```text
Youtube_Videos/
|-- public/
|   |-- favicon.svg
|   `-- icons.svg
|-- src/
|   |-- App.css
|   |-- App.jsx
|   `-- main.jsx
|-- .gitignore
|-- eslint.config.js
|-- index.html
|-- package-lock.json
|-- package.json
|-- README.md
`-- vite.config.js
```

## File Details

### `src/main.jsx`

- entry point of the app
- creates the React root
- renders the `App` component

### `src/App.jsx`

- contains the main application logic
- uses `useState` for:
  - `videos`
  - `page`
  - `error`
- uses `useEffect` to fetch new data whenever the page changes
- maps API results into UI cards
- handles pagination button clicks

### `src/App.css`

- defines theme colors using CSS variables
- styles the page background and layout container
- creates responsive video cards
- styles buttons, hover effects, and mobile layout

### `public/`

- stores static assets used by Vite during build/runtime

## API Used

The app currently fetches data from:

```text
https://api.freeapi.app/api/v1/public/youtube/videos?page=1&limit=12&query=javascript&sortBy=mostLiked
```

### Query Parameters

- `page`: controls pagination
- `limit=12`: loads 12 videos per request
- `query=javascript`: searches JavaScript-related videos
- `sortBy=mostLiked`: sorts videos by likes

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build For Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` creates the production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Current Behavior Notes

- the first page disables the `Previous` button
- the `Next` button always increments the page
- the app currently logs the API response to the browser console
- the project does not currently use a separate `index.css` file

## Possible Improvements

- add a loading state while data is being fetched
- improve empty-state handling if the API returns no videos
- add reusable components such as `VideoCard` and `Pagination`
- support search input instead of a fixed `javascript` query
- add routing or filters
- add tests for fetch and render behavior

## Author Notes

This project is a clean example of:

- React state management with hooks
- fetching external API data
- rendering lists from nested JSON data
- building a responsive UI with plain CSS
