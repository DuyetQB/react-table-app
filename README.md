# React Table App — Infinite Scroll (React + TS + Vite)
A modern, infinite-scroll, searchable, sortable data table built with React 18, Vite, TypeScript, and Shadcn UI. Supports large datasets with lazy loading and client-side sorting & filtering.


## Features

Lightweight table editor that:
- Infinite scroll (lazy rendering of rows)
- Column sorting (asc / desc / none)
- Global search across all columns
- Clean and modern UI using Shadcn UI
- Optional actions: Add row, ask AI, export
- Responsive layout with sticky table header

## Tech Stack
- React 18 + TypeScript
- Vite
- @tanstack/react-query
- shadcn UI
- axios
- lucide-react for UI icons

## Setup
1. clone repo
2. `npm install`
3. `npm run dev`
4. open http://localhost:5173

## Decisions / Trade-offs

Infinite Scroll (Client-side)

  - We slice data into pages and append as the user scrolls.
  - Pros: Simple, works without external libraries, good for moderate datasets (<50k rows).
  - Cons: Large datasets may cause performance issues; no virtualization like react-window.

Shadcn UI for Table

  - Provides a clean, modern UI with minimal effort.
  - Pros: Built-in accessibility and design consistency.
  - Cons: Less control over deep virtualization or custom row rendering.

Sorting & Search (Client-side)

  - Sorting and global search are done in-memory.
  - Pros: Fast for small to medium datasets, simple implementation.
  - Cons: Not suitable for huge datasets; server-side processing would be required for millions of rows.

TypeScript

  - Ensures type safety and catches potential bugs early.
  - Column accessors are keyof Data for strict type-checking.

Vite & React 18

  - Fast dev server, modern build pipeline, React 18 features (automatic batching, concurrent rendering).

Unique id: 
  - Derived from sha1(index + JSON.stringify(row.someField)) would be overkill — I create a deterministic string row.id ?? index so it's stable per session. If the dataset includes a natural unique field prefer that

## Next improvements
- Server-side pagination endpoint to avoid full download.
- Add column selection, CSV export/import, and optimistic updates persisted to an API.
- Row selection, delete/insert, bulk edit, and undo stack.

License

MIT © Duyet Dinh