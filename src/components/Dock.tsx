import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Folder,
  LayoutGrid,
  Terminal,
  FileText,
  FileSpreadsheet,
  Music,
  Mail,
  Settings,
  Trash2
} from 'lucide-react'
import { useOS } from '../context/OSContext'
import { appsConfig } from '../data/system'

const iconMap: Record<string, React.ElementType> = {
  Folder,
  LayoutGrid,
  Terminal,
  FileText,
  FileSpreadsheet,
  Music,
  Mail,
  Settings
}

export const Dock: React.FC = () => {
  const {
    windows,
    openWindow,
    focusWindow,
    minimizeWindow,
    activeWindowId,
    dockMagnification,
    prefersReducedMotionState
  } = useOS()

  const [hoveredAppId, setHoveredAppId] = useState<string | null>(null)
  const [bouncingAppId, setBouncingAppId] = useState<string | null>(null)

  const handleAppClick = (appId: string) => {
    const win = windows[appId]
    setBouncingAppId(appId)
    setTimeout(() => setBouncingAppId(null), 1000)

    if (!win || !win.isOpen) {
      openWindow(appId)
    } else if (win.isMinimized) {
      focusWindow(appId)
    } else if (activeWindowId === appId) {
      minimizeWindow(appId)
    } else {
      focusWindow(appId)
    }
  }

  return (
    <nav
      aria-label="Application Dock"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 px-3 py-2 rounded-2xl glass-dock flex items-end space-x-2 select-none"
    >
      {appsConfig
        .filter(app => app.showInDock)
        .map(app => {
          const Icon = iconMap[app.icon] || Folder
          const win = windows[app.id]
          const isOpen = win && win.isOpen
          const isFocused = activeWindowId === app.id && isOpen && !win.isMinimized
          const isBouncing = bouncingAppId === app.id && !prefersReducedMotionState

          return (
            <div
              key={app.id}
              className="relative flex flex-col items-center group"
              onMouseEnter={() => setHoveredAppId(app.id)}
              onMouseLeave={() => setHoveredAppId(null)}
            >
              {/* Tooltip */}
              {hoveredAppId === app.id && (
                <div className="absolute -top-10 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-medium tracking-tight whitespace-nowrap shadow-md backdrop-blur-md border border-white/10 pointer-events-none animate-in fade-in duration-150">
                  {app.name}
                </div>
              )}

              {/* App Icon Button */}
              <motion.button
                type="button"
                onClick={() => handleAppClick(app.id)}
                aria-label={`Open ${app.name}`}
                whileHover={
                  dockMagnification && !prefersReducedMotionState
                    ? { scale: 1.25, y: -6 }
                    : { scale: 1.05 }
                }
                whileTap={{ scale: 0.95 }}
                animate={
                  isBouncing
                    ? { y: [0, -18, 0, -10, 0] }
                    : { y: 0 }
                }
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                className={`w-12 h-12 rounded-xl flex items-center justify-center p-2.5 shadow-md border transition-all duration-200 ${
                  isFocused
                    ? 'bg-white/80 dark:bg-slate-800/80 border-blue-400/80 shadow-blue-500/20'
                    : 'bg-white/60 dark:bg-slate-800/60 border-white/40 dark:border-white/10 hover:bg-white/90'
                }`}
              >
                <Icon className="w-full h-full text-slate-800 dark:text-slate-100" />
              </motion.button>

              {/* Running App Indicator Dot */}
              <div className="h-1 mt-1 flex items-center justify-center">
                {isOpen && (
                  <span
                    className={`w-1 h-1 rounded-full transition-all ${
                      isFocused ? 'w-2 bg-blue-600 dark:bg-blue-400' : 'bg-slate-600 dark:bg-slate-400'
                    }`}
                  />
                )}
              </div>
            </div>
          )
        })}

      {/* Dock Separator */}
      <div className="w-[1px] h-8 bg-slate-400/30 self-center mx-1" />

      {/* Trash Can */}
      <div
        className="relative flex flex-col items-center group"
        onMouseEnter={() => setHoveredAppId('trash')}
        onMouseLeave={() => setHoveredAppId(null)}
      >
        {hoveredAppId === 'trash' && (
          <div className="absolute -top-10 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-medium tracking-tight whitespace-nowrap shadow-md backdrop-blur-md border border-white/10 pointer-events-none animate-in fade-in duration-150">
            Bin (Empty)
          </div>
        )}
        <motion.button
          type="button"
          onClick={() => {}}
          aria-label="Trash Bin"
          whileHover={
            dockMagnification && !prefersReducedMotionState
              ? { scale: 1.25, y: -6 }
              : { scale: 1.05 }
          }
          className="w-12 h-12 rounded-xl flex items-center justify-center p-2.5 bg-white/40 dark:bg-slate-800/40 border border-white/30 dark:border-white/10 shadow-md transition-all"
        >
          <Trash2 className="w-full h-full text-slate-600 dark:text-slate-300" />
        </motion.button>
        <div className="h-1 mt-1" />
      </div>
    </nav>
  )
}
