import type { MetadataRoute } from 'next'

// Klarable app icons. Cream tile, cap 0.62: the ink stays inside the 0.80 maskable
// safe circle (R13-mark/build/appicon14.json), so one file serves any and maskable.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Klarable',
    short_name: 'Klarable',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#FFFFFF',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
