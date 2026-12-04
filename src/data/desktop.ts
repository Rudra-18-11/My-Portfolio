import { assetUrl } from '../utils/assetUrl'

export interface DesktopGridItem {
  id: string
  label: string
  icon: string
  appId: string
  tag?: string
}

export interface TechStackDockApp {
  id: string
  name: string
  category: string
  color: string
  symbol: string
}

export interface HonorBadge {
  id: string
  title: string
  organization: string
  year: string
  count: string
  details?: { organization: string; title: string; year?: string }[]
}

export const heroData = {
  photo: assetUrl("assets/avatar.jpg"),
  label: "JAVA FULL STACK DEVELOPER",
  bio: "Computer Science graduate with hands-on experience building full-stack web applications using Java, Spring Boot, React, and Node.js. Completed two internships and independently delivered three end-to-end projects.",
  linkText: "MORE ABOUT ME →",
  appId: "about"
}

export const desktopGridIcons: DesktopGridItem[] = [
  {
    id: "projects",
    label: "Projects & Portfolio",
    icon: assetUrl("assets/desktop/folder.svg"),
    appId: "projects",
    tag: "Work"
  },
  {
    id: "sticky",
    label: "Sticky Notes & Wall",
    icon: assetUrl("assets/desktop/sticky.svg"),
    appId: "sticky",
    tag: "Interactive"
  },
  {
    id: "books",
    label: "Reading & Bookmarks",
    icon: assetUrl("assets/desktop/books.svg"),
    appId: "books",
    tag: "Archive"
  },
  {
    id: "badge",
    label: "Resume & Credentials",
    icon: assetUrl("assets/desktop/badge.svg"),
    appId: "resume",
    tag: "CV"
  },
  {
    id: "journal",
    label: "Notes & Engineering",
    icon: assetUrl("assets/desktop/journal.svg"),
    appId: "journal",
    tag: "Terminal"
  },
  {
    id: "chess",
    label: "Problem Solving & Chess",
    icon: assetUrl("assets/desktop/chess.svg"),
    appId: "chess",
    tag: "About"
  },
  {
    id: "synth",
    label: "Music & Synthesis",
    icon: assetUrl("assets/desktop/synth.svg"),
    appId: "synth",
    tag: "Audio"
  },
  {
    id: "camera",
    label: "Visuals & Experiments",
    icon: assetUrl("assets/desktop/camera.svg"),
    appId: "camera",
    tag: "Gallery"
  }
]

export const techStackDockApps: TechStackDockApp[] = [
  { id: "java", name: "Java", category: "Core Backend", color: "#f97316", symbol: "☕" },
  { id: "spring", name: "Spring Boot", category: "Framework", color: "#22c55e", symbol: "🍃" },
  { id: "react", name: "React", category: "Frontend", color: "#38bdf8", symbol: "⚛️" },
  { id: "node", name: "Node.js", category: "Runtime", color: "#16a34a", symbol: "JS" },
  { id: "postgres", name: "PostgreSQL", category: "Relational DB", color: "#3b82f6", symbol: "🐘" },
  { id: "mongo", name: "MongoDB", category: "NoSQL DB", color: "#10b981", symbol: "🍃" },
  { id: "ts", name: "TypeScript", category: "Language", color: "#2563eb", symbol: "TS" },
  { id: "aws", name: "AWS", category: "Cloud & DevOps", color: "#eab308", symbol: "☁️" }
]

export const honorsData = {
  ribbon: "★",
  title: "HONORS & CERTIFICATES",
  badges: [
    {
      id: "hackerrank-python",
      title: "5-Star Rating in Python",
      organization: "HackerRank",
      year: "Verified",
      count: "5★"
    },
    {
      id: "wipro-nptel-cert",
      title: "Wipro (.NET Full Stack) & NPTEL (IoT)",
      organization: "Wipro & NPTEL",
      year: "Certified",
      count: "2",
      details: [
        {
          organization: "Wipro",
          title: "TalentNext .NET Full Stack",
          year: "Certified"
        },
        {
          organization: "NPTEL",
          title: "Intro to Internet of Things",
          year: "Certified"
        }
      ]
    },
    {
      id: "cambridge-cert",
      title: "Cambridge Capable Program",
      organization: "Cambridge University",
      year: "Certified",
      count: "Cert"
    }
  ]
}

export const desktopMenuConfig = {
  brandName: "Rudra Narayana Behera",
  menus: [
    {
      name: "Edit",
      items: [
        { label: "Change Wallpaper", action: "open-settings" },
        { label: "Toggle Dark Mode", action: "toggle-dark" }
      ]
    },
    {
      name: "Help",
      items: [
        { label: "Keyboard Shortcuts", action: "spotlight" },
        { label: "About This Portfolio", action: "about-mac" }
      ]
    },
    {
      name: "Customization",
      items: [
        { label: "Sky Blue Theme (Default)", action: "theme-blue" },
        { label: "Cosmic Purple Theme", action: "theme-purple" },
        { label: "Emerald Green Theme", action: "theme-green" },
        { label: "Midnight Dark Theme", action: "theme-dark" }
      ]
    }
  ]
}
