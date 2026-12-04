import { assetUrl } from '../utils/assetUrl'

export interface PhotoItem {
  id: string
  title: string
  location: string
  city: string
  year: string
  category: "Architecture" | "Street" | "Nature" | "Geometry"
  camera: string
  lens: string
  settings: string
  aspectRatio: "aspect-4/3" | "aspect-3/2" | "aspect-1/1" | "aspect-16/9"
  image: string
  gradient: string
  story: string
}

export const photographyData: PhotoItem[] = [
  {
    id: "photo-1",
    title: "Tokyo Neon Reflections",
    location: "Kabukicho, Shinjuku",
    city: "Tokyo",
    year: "2024",
    category: "Street",
    camera: "Leica M10-R",
    lens: "Summilux-M 35mm f/1.4",
    settings: "1/125s • f/1.4 • ISO 800",
    aspectRatio: "aspect-3/2",
    image: assetUrl("assets/photos/tokyo.svg"),
    gradient: "linear-gradient(135deg, #18181b 0%, #2e1065 50%, #4338ca 100%)",
    story: "Rain-slicked alleyway mirroring vertical Japanese typography and passing umbrellas."
  },
  {
    id: "photo-2",
    title: "Morning Fog over Pacific Coast",
    location: "Marin Headlands",
    city: "San Francisco",
    year: "2025",
    category: "Nature",
    camera: "Sony A7R V",
    lens: "FE 85mm f/1.4 GM",
    settings: "1/1000s • f/2.8 • ISO 100",
    aspectRatio: "aspect-4/3",
    image: assetUrl("assets/photos/sf.svg"),
    gradient: "linear-gradient(135deg, #0284c7 0%, #38bdf8 50%, #bae6fd 100%)",
    story: "Low marine layer rolling silently over the headlands at dawn."
  },
  {
    id: "photo-3",
    title: "Arashiyama Bamboo Light",
    location: "Sagano Forest",
    city: "Kyoto",
    year: "2024",
    category: "Nature",
    camera: "Fujifilm X-Pro3",
    lens: "XF 23mm f/1.4 R LM",
    settings: "1/250s • f/2.0 • ISO 320",
    aspectRatio: "aspect-3/2",
    image: assetUrl("assets/photos/kyoto.svg"),
    gradient: "linear-gradient(135deg, #064e3b 0%, #059669 50%, #34d399 100%)",
    story: "Vertical stalks filtering morning emerald light into geometric bamboo columns."
  },
  {
    id: "photo-4",
    title: "Brutalist Concrete Angles",
    location: "Kulturforum",
    city: "Berlin",
    year: "2024",
    category: "Architecture",
    camera: "Leica Q2 Monochrom",
    lens: "Summilux 28mm f/1.7 ASPH",
    settings: "1/500s • f/5.6 • ISO 160",
    aspectRatio: "aspect-1/1",
    image: assetUrl("assets/photos/berlin.svg"),
    gradient: "linear-gradient(135deg, #334155 0%, #64748b 50%, #94a3b8 100%)",
    story: "Monolithic concrete cantilever against an overcast European sky."
  },
  {
    id: "photo-5",
    title: "Midnight Sun Basalt Beach",
    location: "Reynisfjara Coast",
    city: "Reykjavik",
    year: "2025",
    category: "Nature",
    camera: "Hasselblad X2D 100C",
    lens: "XCD 45mm f/4 P",
    settings: "1/60s • f/8.0 • ISO 64",
    aspectRatio: "aspect-16/9",
    image: assetUrl("assets/photos/iceland.svg"),
    gradient: "linear-gradient(135deg, #090d16 0%, #1e1b4b 50%, #312e81 100%)",
    story: "Black sand shores during the solstice twilight, endless golden hour."
  },
  {
    id: "photo-6",
    title: "Cast Iron Facade Shadows",
    location: "Greene Street, SoHo",
    city: "New York",
    year: "2024",
    category: "Architecture",
    camera: "Leica M10-R",
    lens: "Summicron-M 50mm f/2.0",
    settings: "1/400s • f/4.0 • ISO 200",
    aspectRatio: "aspect-4/3",
    image: assetUrl("assets/photos/nyc.svg"),
    gradient: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #f59e0b 100%)",
    story: "Late afternoon autumn sun raking across 19th-century fire escapes."
  }
]
