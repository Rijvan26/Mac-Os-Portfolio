import GlitchPortrait from './GlitchPortrait'
import GlitchVoid from './GlitchVoid'
import SilkImage from './SilkImage'
import ImageWallpaper from './ImageWallpaper'
import InteractiveWallpaperWrapper from './InteractiveWallpaperWrapper'

// Registered Swappable Wallpapers
export const wallpapers = [
  {
    id: 'glitch-portrait',
    name: 'Glitch Portrait',
    category: 'Glitch Reality',
    themeStyle: 'glitch',
    Component: GlitchPortrait,
    thumbnail: '/profile.jpg',
    description: 'Cybernetic portrait with real-time pixel dissolve and ambient neon particle drift'
  },
  {
    id: 'glitch-void',
    name: 'Glitch Void (no photo)',
    category: 'Glitch Reality',
    themeStyle: 'glitch',
    Component: GlitchVoid,
    thumbnail: '/wallpapers/interactive-thumb.svg',
    description: 'Abstract deep space cybernetic void with neon drift and pulsing back-light'
  },
  {
    id: 'silk-dynamic',
    name: 'Dynamic Silk',
    category: 'Dynamic macOS',
    themeStyle: 'classic',
    Component: SilkImage,
    thumbnail: '/wallpapers/light-waves.jpg',
    description: 'Dynamic silk wallpaper shifting smoothly between light and dark variants with theme'
  },
  {
    id: 'nature-peaks',
    name: 'Sonoma Peaks',
    category: 'Nature',
    themeStyle: 'classic',
    Component: ImageWallpaper,
    thumbnail: '/wallpapers/nature-peaks.jpg',
    src: '/wallpapers/nature-peaks.jpg',
    description: 'Misty mountain valleys and golden sunset peaks'
  },
  {
    id: 'light-waves',
    name: 'Silk Waves',
    category: 'Minimal Light',
    themeStyle: 'classic',
    Component: ImageWallpaper,
    thumbnail: '/wallpapers/light-waves.jpg',
    src: '/wallpapers/light-waves.jpg',
    description: 'Sculptural flowing silk ribbon waves in champagne and silver'
  },
  {
    id: 'dark-obsidian',
    name: 'Dark Obsidian',
    category: 'Dark Abstract',
    themeStyle: 'classic',
    Component: ImageWallpaper,
    thumbnail: '/wallpapers/dark-obsidian.jpg',
    src: '/wallpapers/dark-obsidian.jpg',
    description: 'Deep charcoal and metallic obsidian silk curves'
  },
  {
    id: 'chroma-flow',
    name: 'Chroma Flow',
    category: 'Gradient',
    themeStyle: 'classic',
    Component: ImageWallpaper,
    thumbnail: '/wallpapers/chroma-flow.jpg',
    src: '/wallpapers/chroma-flow.jpg',
    description: 'Vibrant mesh gradient blending indigo, magenta, and amber'
  },
  {
    id: 'twilight-dunes',
    name: 'Twilight Dunes',
    category: 'macOS Classic',
    themeStyle: 'classic',
    Component: ImageWallpaper,
    thumbnail: '/wallpapers/twilight-dunes.jpg',
    src: '/wallpapers/twilight-dunes.jpg',
    description: 'Serene sand dunes under a calm pastel twilight sky'
  },
  {
    id: 'interactive',
    name: 'Interactive 3D WebGL',
    category: 'Dynamic WebGL',
    themeStyle: 'classic',
    type: 'interactive',
    Component: InteractiveWallpaperWrapper,
    thumbnail: '/wallpapers/interactive-thumb.svg',
    description: 'Subtle ambient 3D particle waves with depth parallax and smooth mouse interaction'
  }
]

export const DEFAULT_WALLPAPER_ID = 'glitch-portrait'
export const DEFAULT_INTENSITY = 'medium'
