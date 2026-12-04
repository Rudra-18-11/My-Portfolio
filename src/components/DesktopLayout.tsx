import React, { Suspense, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DesktopTopBar } from './DesktopTopBar'
import { DesktopHero } from './DesktopHero'
import { DesktopIconGrid } from './DesktopIconGrid'
import { DesktopTechDock } from './DesktopTechDock'
import { HonorsVerticalTab } from './HonorsVerticalTab'
import { DesktopWidgetColumn } from './DesktopWidgetColumn'
import { ThemeSwitcherWidget } from './ThemeSwitcherWidget'
import { WeatherCardWidget } from './WeatherCardWidget'
import { NowPlayingWidget } from './NowPlayingWidget'
import { LanguagesWidget } from './LanguagesWidget'
import { profileData } from '../data/profile'
import { useOS } from '../context/OSContext'
import { assetUrl } from '../utils/assetUrl'

// Reusable Window component
import { Window } from './Window'

// Lazy-loaded application views for performance and optimal initial bundle size
const AboutApp = lazy(() => import('../apps/About/AboutApp').then(m => ({ default: m.AboutApp })))
const ResumeApp = lazy(() => import('../apps/Resume/ResumeApp').then(m => ({ default: m.ResumeApp })))
const ProjectsApp = lazy(() => import('../apps/Projects/ProjectsApp').then(m => ({ default: m.ProjectsApp })))
const NotesApp = lazy(() => import('../apps/Notes/NotesApp').then(m => ({ default: m.NotesApp })))
const BooksApp = lazy(() => import('../apps/Books/BooksApp').then(m => ({ default: m.BooksApp })))
const PhotographyApp = lazy(() => import('../apps/Photography/PhotographyApp').then(m => ({ default: m.PhotographyApp })))
const ChessApp = lazy(() => import('../apps/Chess/ChessApp').then(m => ({ default: m.ChessApp })))
const SynthApp = lazy(() => import('../apps/Synth/SynthApp').then(m => ({ default: m.SynthApp })))
const StickyApp = lazy(() => import('../apps/Sticky/StickyApp').then(m => ({ default: m.StickyApp })))
const TerminalApp = lazy(() => import('../apps/Terminal/TerminalApp').then(m => ({ default: m.TerminalApp })))
const MusicApp = lazy(() => import('../apps/Music/MusicApp').then(m => ({ default: m.MusicApp })))
const MailApp = lazy(() => import('../apps/Mail/MailApp').then(m => ({ default: m.MailApp })))
const SettingsApp = lazy(() => import('../apps/Settings/SettingsApp').then(m => ({ default: m.SettingsApp })))

// Sleek loading skeleton for lazy-loaded apps
const WindowLoadingFallback: React.FC = () => (
  <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white/20 dark:bg-black/20 backdrop-blur-md min-h-[300px] select-none">
    <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-sky-400 animate-spin mb-3" />
    <span className="text-[11px] font-mono uppercase tracking-widest text-white/70 animate-pulse">
      Loading Application...
    </span>
  </div>
)

// Desktop Overlays
import { Spotlight } from './Spotlight'
import { ControlCenter } from './ControlCenter'
import { AboutMacModal } from './AboutMacModal'

export const DesktopLayout: React.FC = () => {
  const {
    hasOpenWindow,
    activeWindowId,
    closeWindow,
    prefersReducedMotionState,
    setIsAboutMacOpen
  } = useOS()

  // Stagger animation container
  const containerVariants = prefersReducedMotionState
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
      }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.12
          }
        }
      }

  const itemVariants = prefersReducedMotionState
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
      }
    : {
        hidden: { opacity: 0, y: 16, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: 'spring' as const, damping: 25, stiffness: 300 }
        }
      }

  return (
    <div className="relative w-full h-full select-none">
      {/* Animated Desktop Elements Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full h-full flex flex-col justify-between"
      >
        {/* 1. Top Menu Bar */}
        <motion.div variants={itemVariants}>
          <DesktopTopBar />
        </motion.div>

        {/* -------------------------------------------------------------
            MOBILE LAYOUT: Simple icon grid + stacked widgets (< 768px)
           ------------------------------------------------------------- */}
        <div className="flex md:hidden flex-col w-full min-h-screen overflow-y-auto pt-12 pb-24 px-4 space-y-6">
          {/* Mobile Profile Hero */}
          <motion.div variants={itemVariants} className="w-full">
            <DesktopHero />
          </motion.div>

          {/* Touch-Friendly Desktop Icon Grid */}
          <motion.div variants={itemVariants} className="w-full">
            <div className="inline-block px-3 py-1 rounded-full bg-slate-950/75 text-white text-xs font-mono font-bold tracking-widest uppercase border border-white/20 shadow-xs mb-3 ml-1">
              Applications
            </div>
            <DesktopIconGrid />
          </motion.div>

          {/* Stacked Widgets Feed */}
          <motion.div variants={itemVariants} className="w-full flex flex-col gap-3 max-w-sm mx-auto">
            <div className="flex items-center gap-2 px-1 pb-1">
              <span className="px-3 py-1 rounded-full bg-slate-950/75 text-white text-xs font-mono font-bold tracking-widest uppercase border border-white/20 shadow-xs">
                Widgets & Status
              </span>
              <div className="flex-1 h-px bg-white/25" />
            </div>
            <ThemeSwitcherWidget />
            <WeatherCardWidget />
            <NowPlayingWidget />
            <LanguagesWidget />
          </motion.div>

          {/* Mobile Copyright */}
          <div className="text-center pt-4 pb-8">
            <span className="inline-block px-4 py-1.5 rounded-full bg-slate-950/70 text-white/90 text-xs font-mono font-semibold tracking-widest uppercase border border-white/15 shadow-sm">
              &copy; 2026 {profileData.name.toUpperCase()}
            </span>
          </div>
        </div>

        {/* -------------------------------------------------------------
            DESKTOP LAYOUT: Traditional macOS layout (>= 768px)
           ------------------------------------------------------------- */}
        <div className="hidden md:flex flex-col justify-between flex-1 relative overflow-hidden">
          {/* Left "Honors" Vertical Tab with 4 Badges */}
          <motion.div variants={itemVariants}>
            <HonorsVerticalTab />
          </motion.div>

          {/* Right-Side Widget Column */}
          <DesktopWidgetColumn />

          {/* Center Canvas Area: Hero + 2x4 Desktop Grid */}
          <div className="flex-1 flex flex-col justify-center items-center pt-8 pb-20 px-4 max-w-4xl mx-auto w-full">
            <motion.div variants={itemVariants} className="w-full mb-2">
              <DesktopHero />
            </motion.div>

            <motion.div variants={itemVariants} className="w-full">
              <DesktopIconGrid />
            </motion.div>
          </div>

          {/* Bottom-Left Copyright */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-3 left-4 text-[11px] font-mono tracking-widest text-white/50 uppercase pointer-events-none select-none z-20"
          >
            &copy; 2026 {profileData.name.toUpperCase()}
          </motion.div>

          {/* Small Retro Mac Icon Bottom-Right */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-3 right-4 z-20 select-none"
          >
            <button
              type="button"
              onClick={() => setIsAboutMacOpen(true)}
              aria-label="About Macintosh — View System Specs"
              title="Macintosh 128K — Click for System Specs"
              className="w-12 h-14 hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer focus:outline-none drop-shadow-lg"
            >
              <img
                src={assetUrl('assets/desktop/macintosh.svg')}
                alt="Retro Macintosh"
                width={48}
                height={56}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain pointer-events-none"
                draggable={false}
              />
            </button>
          </motion.div>

          {/* macOS Tech Stack Dock */}
          <motion.div variants={itemVariants}>
            <DesktopTechDock />
          </motion.div>
        </div>
      </motion.div>

      {/* Blurred Darkened Backdrop on the desktop behind the active window */}
      <AnimatePresence>
        {hasOpenWindow && (
          <motion.div
            key="desktop-window-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => {
              if (activeWindowId) {
                closeWindow(activeWindowId)
              }
            }}
            aria-label="Dismiss active window"
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-md z-25 cursor-pointer pointer-events-auto"
          />
        )}
      </AnimatePresence>

      {/* =========================================================================
          APPLICATION & DESKTOP WINDOWS (Reusable <Window> Components)
         ========================================================================= */}

      {/* 1. About Window (Screenshot 3: circular photo, name, Product Designer 2026, bio) */}
      <Window
        id="about"
        title="About"
        defaultWidth={460}
        defaultHeight={600}
        minWidth={380}
        minHeight={480}
        hideTitle={true}
        className="max-h-[90vh]"
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <AboutApp />
        </Suspense>
      </Window>

      {/* 2. Resume Window (Cream paper page, oversized blue name, Experience and Leadership columns) */}
      <Window
        id="resume"
        title="Resume — Rudra Narayana Behera"
        defaultWidth={860}
        defaultHeight={700}
        minWidth={600}
        minHeight={480}
        className="max-h-[92vh]"
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <ResumeApp />
        </Suspense>
      </Window>

      {/* 3. Locked Case Studies (Screenshot 1: Lock gate modal -> Case Study cards) */}
      <Window
        id="projects"
        title="Case Studies & Work"
        defaultWidth={860}
        defaultHeight={620}
        minWidth={560}
        minHeight={420}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <ProjectsApp />
        </Suspense>
      </Window>

      {/* 4. Notebook (Sidebar of markdown notes + mono NOTE 01 label) */}
      <Window
        id="journal"
        title="Notebook & Notes"
        defaultWidth={820}
        defaultHeight={540}
        minWidth={580}
        minHeight={400}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <NotesApp />
        </Suspense>
      </Window>

      {/* 5. Bookshelf Grid */}
      <Window
        id="books"
        title="Reading & Bookshelf"
        defaultWidth={840}
        defaultHeight={580}
        minWidth={580}
        minHeight={420}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <BooksApp />
        </Suspense>
      </Window>

      {/* 6. Photography Gallery with Lightbox */}
      <Window
        id="camera"
        title="Photography & Visuals"
        defaultWidth={860}
        defaultHeight={600}
        minWidth={580}
        minHeight={420}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <PhotographyApp />
        </Suspense>
      </Window>

      {/* 7. Sticky Notes */}
      <Window
        id="sticky"
        title="Sticky Notes & Wall"
        defaultWidth={780}
        defaultHeight={540}
        minWidth={560}
        minHeight={420}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <StickyApp />
        </Suspense>
      </Window>

      {/* 8. Philosophy & Principles (Chess App) */}
      <Window
        id="chess"
        title="Philosophy & Principles — Chess"
        defaultWidth={780}
        defaultHeight={580}
        minWidth={600}
        minHeight={480}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <ChessApp />
        </Suspense>
      </Window>

      {/* 9. Music & Synthesis (Synthesizer App) */}
      <Window
        id="synth"
        title="Music & Synthesis — Monophonic Synth"
        defaultWidth={840}
        defaultHeight={560}
        minWidth={620}
        minHeight={460}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <SynthApp />
        </Suspense>
      </Window>

      {/* Additional dock/system windows */}
      <Window
        id="finder"
        title="About Me"
        defaultWidth={460}
        defaultHeight={600}
        hideTitle={true}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <AboutApp />
        </Suspense>
      </Window>

      <Window
        id="terminal"
        title="guest@portfolio — zsh"
        defaultWidth={700}
        defaultHeight={450}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <TerminalApp />
        </Suspense>
      </Window>

      <Window
        id="notes"
        title="Engineering Notes & Writings"
        defaultWidth={800}
        defaultHeight={520}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <NotesApp />
        </Suspense>
      </Window>

      <Window
        id="music"
        title="Now Playing — Ambient Beats"
        defaultWidth={640}
        defaultHeight={420}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <MusicApp />
        </Suspense>
      </Window>

      <Window
        id="mail"
        title="New Message — rbbehera0487@gmail.com"
        defaultWidth={660}
        defaultHeight={480}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <MailApp />
        </Suspense>
      </Window>

      <Window
        id="settings"
        title="System Settings"
        defaultWidth={700}
        defaultHeight={500}
      >
        <Suspense fallback={<WindowLoadingFallback />}>
          <SettingsApp />
        </Suspense>
      </Window>

      {/* Global Overlays & Modals */}
      <Spotlight />
      <ControlCenter />
      <AboutMacModal />
    </div>
  )
}
