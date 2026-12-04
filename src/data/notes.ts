export interface NoteItem {
  id: string
  noteNumber: string
  title: string
  folder: "Engineering" | "Architecture" | "Design" | "Philosophy"
  date: string
  updatedAt: string
  preview: string
  content: string[]
}

export const notesData: NoteItem[] = [
  {
    id: "note-1",
    noteNumber: "NOTE 01",
    title: "Engineering Philosophy & Craft",
    folder: "Engineering",
    date: "Oct 2025",
    updatedAt: "Oct 12, 2025",
    preview: "Principles for writing maintainable software that stands the test of time...",
    content: [
      "# Engineering Philosophy & Craft",
      "",
      "Great software feels effortless to the user because immense discipline was invested beneath the surface.",
      "",
      "### 1. Optimize for legibility over cleverness",
      "Code is read 10x more often than it is written. If a junior engineer cannot grasp the intent within 30 seconds of skimming, refactor it. Clever one-liners usually conceal subtle edge case bugs.",
      "",
      "### 2. Make invalid states unrepresentable",
      "Leverage the type system (discriminated unions, branded types) so that bugs fail at compile time instead of 2 AM during production traffic spikes.",
      "",
      "### 3. Latency is an implicit UX bug",
      "Nothing damages user trust faster than sluggish interactions, laggy animations, or unexplained spinning loaders. Every micro-interaction should complete within 16ms, and remote fetch queries should render optimistic previews."
    ]
  },
  {
    id: "note-2",
    noteNumber: "NOTE 02",
    title: "Local-First Architecture & Sync",
    folder: "Architecture",
    date: "Sep 2025",
    updatedAt: "Sep 28, 2025",
    preview: "Why the future of software belongs to local-first client databases...",
    content: [
      "# Local-First Architecture & Sync",
      "",
      "Users shouldn't lose access to their work when an airplane takes off or an elevator doors close.",
      "",
      "### Key Foundations:",
      "- **Ownership of data:** User data resides primarily on the local filesystem or IndexedDB cache.",
      "- **Conflict-Free Replicated Data Types (CRDTs):** Merging concurrent edits mathematically without lock contention.",
      "- **Background synchronization:** The cloud acts as a backup courier rather than a gatekeeper for keystrokes."
    ]
  },
  {
    id: "note-3",
    noteNumber: "NOTE 03",
    title: "Fluid Design & Glassmorphism Details",
    folder: "Design",
    date: "Aug 2025",
    updatedAt: "Aug 15, 2025",
    preview: "Techniques for realistic optical depth with backdrop filters and light refraction...",
    content: [
      "# Fluid Design & Glassmorphism Details",
      "",
      "True frosted glass in digital UI is not just a high opacity white fill. It requires subtle lighting interplay:",
      "",
      "- **Backdrop Blur + Saturation:** Pairing `blur(24px)` with `saturate(180%)` brings out the colors behind the panel without washing them out.",
      "- **1px Edge Highlight:** An inset shadow `inset 0 1px 0 rgba(255,255,255,0.7)` simulates the specular light catching the chamfered physical glass bevel.",
      "- **Multi-layered Ambient Shadows:** Soft diffused shadows ground the floating elements comfortably over the wallpaper."
    ]
  },
  {
    id: "note-4",
    noteNumber: "NOTE 04",
    title: "Spatial Interfaces & Tactile Feedback",
    folder: "Philosophy",
    date: "Jul 2025",
    updatedAt: "Jul 04, 2025",
    preview: "Bringing physical weight and haptic satisfaction to pixel-based computers...",
    content: [
      "# Spatial Interfaces & Tactile Feedback",
      "",
      "Pixels on a screen shouldn't feel like lifeless rectangles sliding on ice. Good digital objects possess inertia, friction, and tension.",
      "",
      "### Principles of Physical Interaction:",
      "- **Spring Physics over Linear Easings:** Real objects bounce, compress, and oscillate to settle.",
      "- **Audio-Visual Symbiosis:** Subtle sub-50ms clicks and chimes anchor tactile feedback in the brain.",
      "- **Depth Hierarchies:** Consistent lighting sources unify disparate window panels across an operating system."
    ]
  }
]
