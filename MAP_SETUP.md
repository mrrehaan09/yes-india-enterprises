# Interactive Map Setup Guide

Interactive maps on this portal are powered by **MapLibre GL JS** and **OpenFreeMap**. 

## Key Information
- **No Mapbox account is required.**
- **No Mapbox API token or key is needed.**
- **No paid endpoints or billing setups are necessary.**

The application fetches standard open-source map styling directly from public, free-to-use OpenFreeMap servers.

## Theme Customizations
The interactive visualizer queries:
- **Dark Mode**: `https://tiles.openfreemap.org/styles/dark`
- **Light Mode**: `https://tiles.openfreemap.org/styles/positron`

No manual environment configurations are required. If you host the map stylesheet on a custom tile server, you can modify the style endpoints inside [`src/components/sections/ServiceAreasSection.tsx`](file:///C:/Users/mahbo/.gemini/antigravity/scratch/yes-india-portal/src/components/sections/ServiceAreasSection.tsx).
