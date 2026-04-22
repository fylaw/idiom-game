# Agents Instructions

## Project Overview

React + TypeScript idiom guessing game (create-react-app).

## Build Commands

```bash
npm install          # Install dependencies
npm run build       # Production build (source maps disabled via GENERATE_SOURCEMAP=false)
npm start           # Dev server (port 3000)
```

## Key Files

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main game logic |
| `src/Idioms.ts` | 1639 four-character Chinese idioms |
| `src/Tile.tsx` | Tile component for displaying characters |
| `src/Utils.tsx` | Encrypt/decrypt idiom sharing via URL |

## Deployment

Production build outputs to `build/`. Serve with:
```bash
serve -s build -p 8080
```

## Important Constraints

- `GENERATE_SOURCEMAP=false` must be set during build to exclude `.map` files
- Idiom library (`Idioms.ts`) contains only 4-character idioms
