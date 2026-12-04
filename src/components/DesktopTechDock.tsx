import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { techStackDockApps, type TechStackDockApp } from '../data/desktop'
import { useOS } from '../context/OSContext'

export const DesktopTechDock: React.FC = () => {
  const { dockMagnification, prefersReducedMotionState, playSound } = useOS()
  const [hoveredAppId, setHoveredAppId] = useState<string | null>(null)

  const handleAppClick = (_app: TechStackDockApp) => {
    playSound('click')
  }

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center select-none">
      {/* "TECH STACK" Label Centered Above Dock */}
      <div className="px-3 py-0.5 rounded-full bg-slate-950/75 text-[11px] sm:text-xs font-mono font-bold tracking-[0.25em] text-white uppercase mb-2 pointer-events-none border border-white/20 shadow-md backdrop-blur-md">
        TECH STACK
      </div>

      {/* Frosted Glass Pill Dock */}
      <nav
        aria-label="Tech Stack Dock"
        className="px-3.5 py-2 rounded-2xl glass-dock flex items-end space-x-2.5 backdrop-blur-2xl border border-white/35 bg-slate-900/40 dark:bg-black/45 shadow-2xl"
      >
        {techStackDockApps.map(app => {
          const isHovered = hoveredAppId === app.id

          return (
            <div
              key={app.id}
              className="relative flex flex-col items-center group"
              onMouseEnter={() => setHoveredAppId(app.id)}
              onMouseLeave={() => setHoveredAppId(null)}
            >
              {/* Tooltip on Hover */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="absolute -top-11 px-3 py-1 rounded-lg bg-slate-900/85 text-white text-[11px] font-medium tracking-tight whitespace-nowrap shadow-lg backdrop-blur-md border border-white/15 pointer-events-none z-50 flex flex-col items-center"
                >
                  <span>{app.name}</span>
                  <span className="text-[9px] text-white/60 font-mono">{app.category}</span>
                  <div className="w-1.5 h-1.5 bg-slate-900/85 rotate-45 -mb-1 mt-0.5 border-r border-b border-white/15" />
                </motion.div>
              )}

              {/* Magnified App Icon Button */}
              <motion.button
                type="button"
                onClick={() => handleAppClick(app)}
                aria-label={app.name}
                whileHover={
                  dockMagnification && !prefersReducedMotionState
                    ? { scale: 1.28, y: -8 }
                    : { scale: 1.05 }
                }
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center p-2 bg-white/70 dark:bg-slate-800/70 border border-white/45 dark:border-white/15 shadow-md hover:bg-white/90 transition-colors focus:outline-none"
              >
                {/* Clean stylized symbol / badge representing each tool */}
                <div
                  className="w-full h-full rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-xs"
                  style={{ background: app.color }}
                >
                  {app.symbol}
                </div>
              </motion.button>
            </div>
          )
        })}
      </nav>
    </div>
  )
}
