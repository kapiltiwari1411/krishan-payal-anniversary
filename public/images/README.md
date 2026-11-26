# Couple Photographs & Media Guide

Replace these curated archival placeholder plates with real photographs at any time.

## Folder Structure

- `public/images/couple/`
  - `hero-portrait.jpg` (or `.webp` / `.png`) — Main Hero portrait of Krishan Bhaiya & Payal Bhabhi
  - `celebration-portrait.jpg` — Grand Finale celebration portrait
- `public/images/wedding/`
  - `01-beginning.jpg` — Milestone 01: The Beginning
  - `02-wedding-day.jpg` — Milestone 02: The Wedding Day (29 Nov 2025)
  - `03-little-moments.jpg` — Milestone 03: Little Moments
  - `04-one-year.jpg` — Milestone 04: One Beautiful Year
  - `05-forever.jpg` — Milestone 05: Forever & Always
- `public/images/memories/`
  - `memory-01.jpg` through `memory-06.jpg` — Gallery frames

## Updating Paths

1. Drop your photographs into the folders above.
2. Update the `src` paths (and set `isPlaceholder: false`) in:
   - `src/data/gallery.ts` (Hero, Celebration, and Memories gallery)
   - `src/data/anniversary.ts` (Timeline milestone `image` fields)

## Background Music

Replace `public/music/forever-together-theme.mp3` with your preferred royalty-free `.mp3` track to customize the soundtrack.
