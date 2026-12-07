# Icons

- `hemogrid-app-icon.svg`: the app and home-screen icon. The reversed mark on a rounded `grid` tile. Exported PNGs: 1024, 512 and 192px; a square-cornered 180px `apple-touch-icon` (iOS rounds the corners itself).
- `favicon.svg`: the browser tab icon. A heavier cut of the mark (thicker pillars, bigger drop) on a transparent background, so it still reads at 16px. Also exported as `favicon.ico` (16, 32 and 48px) and PNGs.

In a Nuxt or Next.js app, put `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` and the `app-icon-192/512` PNGs in `public/`, and reference them from the page head and the web manifest.
