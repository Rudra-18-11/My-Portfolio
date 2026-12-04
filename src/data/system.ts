export type ThemeId = "blue" | "purple" | "green" | "dark"

export interface ThemeOption {
  id: ThemeId
  name: string
  accentColor: string
  bgPreview: string
  description: string
}

export interface AppConfig {
  id: string
  name: string
  icon: string
  title: string
  defaultWidth: number
  defaultHeight: number
  minWidth: number
  minHeight: number
  showInDock: boolean
  showOnDesktop: boolean
  isDefaultOpen?: boolean
}

export const systemThemes: ThemeOption[] = [
  {
    id: "blue",
    name: "Sky Horizon",
    accentColor: "#2563eb",
    bgPreview: "linear-gradient(135deg, #dbeafe 0%, #60a5fa 100%)",
    description: "Soft sky-blue gradient with organic light dispersion"
  },
  {
    id: "purple",
    name: "Cosmic Lavender",
    accentColor: "#8b5cf6",
    bgPreview: "linear-gradient(135deg, #ede9fe 0%, #a78bfa 100%)",
    description: "Gentle ethereal violet gradient inspired by twilight"
  },
  {
    id: "green",
    name: "Emerald Mint",
    accentColor: "#059669",
    bgPreview: "linear-gradient(135deg, #dcfce7 0%, #4ade80 100%)",
    description: "Calming botanical green wash for deep focus"
  },
  {
    id: "dark",
    name: "Midnight Obsidian",
    accentColor: "#38bdf8",
    bgPreview: "linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)",
    description: "Sleek deep midnight with luminous blue accents"
  }
]

export const appsConfig: AppConfig[] = [
  {
    id: "about",
    name: "About Me",
    icon: "User",
    title: "About",
    defaultWidth: 460,
    defaultHeight: 580,
    minWidth: 380,
    minHeight: 460,
    showInDock: true,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "resume",
    name: "Resume",
    icon: "FileSpreadsheet",
    title: "Resume — Rudra Narayana Behera",
    defaultWidth: 840,
    defaultHeight: 680,
    minWidth: 620,
    minHeight: 480,
    showInDock: true,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "projects",
    name: "Case Studies",
    icon: "LayoutGrid",
    title: "Case Studies & Work",
    defaultWidth: 780,
    defaultHeight: 520,
    minWidth: 540,
    minHeight: 380,
    showInDock: true,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "sticky",
    name: "Sticky Notes",
    icon: "FileText",
    title: "Sticky Notes & Wall",
    defaultWidth: 640,
    defaultHeight: 480,
    minWidth: 460,
    minHeight: 340,
    showInDock: false,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "books",
    name: "Reading",
    icon: "BookOpen",
    title: "Reading & Bookmarks",
    defaultWidth: 640,
    defaultHeight: 480,
    minWidth: 460,
    minHeight: 340,
    showInDock: false,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "journal",
    name: "Journal",
    icon: "Terminal",
    title: "Notes & Engineering",
    defaultWidth: 680,
    defaultHeight: 460,
    minWidth: 480,
    minHeight: 320,
    showInDock: false,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "chess",
    name: "Philosophy",
    icon: "Bookmark",
    title: "Philosophy & Principles",
    defaultWidth: 620,
    defaultHeight: 460,
    minWidth: 460,
    minHeight: 320,
    showInDock: false,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "synth",
    name: "Synthesizer",
    icon: "Music",
    title: "Music & Synthesis",
    defaultWidth: 640,
    defaultHeight: 420,
    minWidth: 480,
    minHeight: 320,
    showInDock: true,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "camera",
    name: "Visuals",
    icon: "Camera",
    title: "Visuals & Experiments",
    defaultWidth: 660,
    defaultHeight: 460,
    minWidth: 480,
    minHeight: 320,
    showInDock: false,
    showOnDesktop: true,
    isDefaultOpen: false
  },
  {
    id: "finder",
    name: "Finder",
    icon: "Folder",
    title: "Finder",
    defaultWidth: 800,
    defaultHeight: 540,
    minWidth: 600,
    minHeight: 400,
    showInDock: true,
    showOnDesktop: false,
    isDefaultOpen: false
  },
  {
    id: "terminal",
    name: "Terminal",
    icon: "Terminal",
    title: "guest@portfolio — zsh",
    defaultWidth: 700,
    defaultHeight: 450,
    minWidth: 500,
    minHeight: 320,
    showInDock: true,
    showOnDesktop: false,
    isDefaultOpen: false
  },
  {
    id: "notes",
    name: "Notes",
    icon: "FileText",
    title: "Engineering Notes & Writings",
    defaultWidth: 800,
    defaultHeight: 520,
    minWidth: 600,
    minHeight: 400,
    showInDock: true,
    showOnDesktop: false,
    isDefaultOpen: false
  },
  {
    id: "music",
    name: "Music",
    icon: "Music",
    title: "Now Playing — Ambient Beats",
    defaultWidth: 640,
    defaultHeight: 420,
    minWidth: 520,
    minHeight: 360,
    showInDock: true,
    showOnDesktop: false,
    isDefaultOpen: false
  },
  {
    id: "mail",
    name: "Contact",
    icon: "Mail",
    title: "New Message — rbbehera0487@gmail.com",
    defaultWidth: 660,
    defaultHeight: 480,
    minWidth: 500,
    minHeight: 380,
    showInDock: true,
    showOnDesktop: false,
    isDefaultOpen: false
  },
  {
    id: "settings",
    name: "Settings",
    icon: "Settings",
    title: "System Settings",
    defaultWidth: 700,
    defaultHeight: 500,
    minWidth: 540,
    minHeight: 400,
    showInDock: true,
    showOnDesktop: false,
    isDefaultOpen: false
  }
]

export interface MenuBarItem {
  label?: string
  action?: string
  shortcut?: string
  type?: "separator"
  url?: string
  external?: boolean
}

export interface MenuSection {
  title: string
  items: MenuBarItem[]
}

export interface MenuBarConfig {
  appleMenu: MenuBarItem[]
  standardMenus: MenuSection[]
}

export const menuBarData: MenuBarConfig = {
  appleMenu: [
    { label: "About This Mac", action: "about-mac" },
    { type: "separator" },
    { label: "System Settings...", action: "open-settings" },
    { label: "Lock Screen", shortcut: "⌃⌘Q", action: "lock-screen" },
    { type: "separator" },
    { label: "Sleep", action: "sleep" },
    { label: "Restart...", action: "restart" },
    { label: "Shut Down...", action: "shutdown" }
  ],
  standardMenus: [
    {
      title: "File",
      items: [
        { label: "New Window", shortcut: "⌘N", action: "new-window" },
        { label: "Close Window", shortcut: "⌘W", action: "close-active" },
        { type: "separator" },
        { label: "Open Spotlight Search", shortcut: "⌘K", action: "spotlight" }
      ]
    },
    {
      title: "View",
      items: [
        { label: "Toggle Dark Mode", action: "toggle-dark" },
        { label: "Toggle Dock Magnification", action: "toggle-dock" },
        { type: "separator" },
        { label: "Minimize All Windows", shortcut: "⌘M", action: "minimize-all" },
        { label: "Bring All to Front", action: "bring-front" }
      ]
    },
    {
      title: "Window",
      items: [
        { label: "Minimize", shortcut: "⌘M", action: "minimize-active" },
        { label: "Zoom / Maximize", action: "maximize-active" },
        { type: "separator" },
        { label: "Cycle Through Windows", shortcut: "⌘`", action: "cycle-windows" }
      ]
    },
    {
      title: "Help",
      items: [
        { label: "Portfolio OS Shortcuts", action: "help-shortcuts" },
        { label: "View Source on GitHub", url: "https://github.com", external: true },
        { type: "separator" },
        { label: "Send Feedback...", action: "open-mail" }
      ]
    }
  ]
}

export const systemSpecs = {
  osName: "PortfolioOS Sequoia",
  osVersion: "Version 15.2 (Build 24C101)",
  chip: "Apple M3 Max (16-core CPU, 40-core GPU)",
  memory: "64 GB Unified LPDDR5X",
  display: "Liquid Retina XDR 16.2-inch (3456 × 2234)",
  storage: "2 TB PCIe 4.0 NVMe (1.4 TB Available)",
  developer: "Rudra Narayana Behera"
}
