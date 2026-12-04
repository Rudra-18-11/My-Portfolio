export type StickyTool = 'pen' | 'marker' | 'rake' | 'tape' | 'eraser' | 'stickers'

export interface StickyColorOption {
  id: string
  name: string
  hex: string
}

export interface StickyPost {
  id: string
  imageData: string // Base64 data URL from canvas
  author: string
  location?: string
  message?: string
  createdAt: string
  color: string // Base sticky note background
  rotation: number // Slight tilt angle (-4 to +4 deg)
  likes: number
}

export const STICKY_PALETTE: StickyColorOption[] = [
  { id: 'yellow', name: 'Canary Yellow', hex: '#fef08a' },
  { id: 'pink', name: 'Coral Rose', hex: '#fbcfe8' },
  { id: 'mint', name: 'Soft Mint', hex: '#a7f3d0' },
  { id: 'cyan', name: 'Sky Cyan', hex: '#bae6fd' },
  { id: 'lavender', name: 'Pale Lavender', hex: '#e9d5ff' },
  { id: 'peach', name: 'Warm Peach', hex: '#fed7aa' },
  { id: 'white', name: 'Pure White', hex: '#ffffff' },
  { id: 'charcoal', name: 'Ink Charcoal', hex: '#1e293b' },
  { id: 'crimson', name: 'Crimson Wine', hex: '#e11d48' },
  { id: 'blue', name: 'Cobalt Blue', hex: '#2563eb' }
]

export const STICKY_STICKERS: string[] = [
  '⭐', '✨', '💖', '💡', '🚀', '☕', 
  '🎨', '🔥', '🌱', '✌️', '🎯', '🥑',
  '🎧', '🐱', '🌈', '⚡'
]

export const STICKY_TOOLS: Array<{
  id: StickyTool
  label: string
  shortcut: string
  description: string
}> = [
  { id: 'pen', label: 'Fine Pen', shortcut: 'P', description: 'Clean, smooth vector ink line' },
  { id: 'marker', label: 'Marker', shortcut: 'M', description: 'Semi-transparent chisel highlighter' },
  { id: 'rake', label: 'Rake Brush', shortcut: 'R', description: 'Parallel triple-stroke textural lines' },
  { id: 'tape', label: 'Washi Tape', shortcut: 'T', description: 'Textured paper tape strip' },
  { id: 'eraser', label: 'Eraser', shortcut: 'E', description: 'Precise eraser for strokes' },
  { id: 'stickers', label: 'Stickers', shortcut: 'S', description: 'Stamp expressive stickers anywhere' }
]

export const STICKY_PRESETS = {
  defaultColor: '#1e293b', // ink color
  defaultStickyBg: '#fef08a',
  defaultTool: 'pen' as StickyTool,
  defaultSize: 3,
  minSize: 1,
  maxSize: 32,
  canvasWidth: 380,
  canvasHeight: 320
}

export const STICKY_SEED_POSTS: StickyPost[] = [
  {
    id: 'seed-1',
    imageData: '',
    author: 'Elena Rostova',
    location: 'Berlin, DE',
    message: 'Love the tactile desktop feel! Keep shipping beautiful interfaces. ✨',
    createdAt: '2026-03-28T14:22:00Z',
    color: '#fef08a',
    rotation: -2,
    likes: 14
  },
  {
    id: 'seed-2',
    imageData: '',
    author: 'Kenji Takahashi',
    location: 'Tokyo, JP',
    message: 'The synthesizer sound engine is so clean. Greetings from Shibuya!',
    createdAt: '2026-04-01T09:15:00Z',
    color: '#a7f3d0',
    rotation: 1.5,
    likes: 22
  },
  {
    id: 'seed-3',
    imageData: '',
    author: 'Sarah Chen',
    location: 'San Francisco, CA',
    message: 'The macOS glassmorphic attention to detail is pristine. 🚀',
    createdAt: '2026-04-05T18:40:00Z',
    color: '#fbcfe8',
    rotation: -1,
    likes: 31
  }
]

export const STICKY_STRINGS = {
  appName: 'Sticky Notes & Wall',
  canvasTab: 'Create Note',
  wallTab: 'Community Wall',
  clearConfirm: 'Clear current note drawing?',
  postedSuccess: 'Note posted to the wall!',
  namePlaceholder: 'Your name (optional)',
  locationPlaceholder: 'Location (e.g. San Francisco)',
  messagePlaceholder: 'Add a message or thoughts...',
  postButton: 'Pin to Wall',
  clearButton: 'Clear',
  sizeLabel: 'Stroke Size',
  colorPaletteLabel: 'Ink & Color',
  bgPaletteLabel: 'Paper Note Color',
  emptyWallTitle: 'The Wall is Waiting',
  emptyWallSubtitle: 'Doodle a note or leave a message to pin the first one!',
  wallCount: 'notes pinned'
}
