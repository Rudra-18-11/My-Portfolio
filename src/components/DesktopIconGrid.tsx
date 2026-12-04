import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { desktopGridIcons, type DesktopGridItem } from '../data/desktop'
import { useOS } from '../context/OSContext'

export const DesktopIconGrid: React.FC = () => {
  const { openWindow, focusWindow, windows } = useOS()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const handleItemClick = (item: DesktopGridItem) => {
    const win = windows[item.appId]
    if (win && win.isOpen) {
      focusWindow(item.appId)
    } else {
      openWindow(item.appId)
    }
  }

  return (
    <div
      role="region"
      aria-label="Desktop Applications Grid"
      className="max-w-2xl mx-auto px-4 py-6 select-none"
    >
      {/* 2x4 Grid Container */}
      <div className="grid grid-cols-4 gap-y-7 gap-x-6 sm:gap-x-12 place-items-center">
        {desktopGridIcons.map(item => {
          const isHovered = hoveredId === item.id

          return (
            <div
              key={item.id}
              className="relative flex flex-col items-center justify-center group"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Desktop Icon with Hover Scale */}
              <motion.button
                type="button"
                onClick={() => handleItemClick(item)}
                aria-label={item.label}
                whileHover={{ scale: 1.16, y: -4 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center cursor-pointer focus:outline-none drop-shadow-md group-hover:drop-shadow-xl transition-all"
              >
                <img
                  src={item.icon}
                  alt=""
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain pointer-events-none"
                  draggable={false}
                />
              </motion.button>

              {/* App Label - Always visible, larger, and high contrast on all wallpapers */}
              <div className="mt-2 flex items-center justify-center pointer-events-none">
                <span
                  className={`px-3 py-1 rounded-full bg-slate-950/75 text-white text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap backdrop-blur-md border border-white/20 shadow-md select-none transition-all duration-150 ${
                    isHovered ? 'bg-slate-900 border-white/50 scale-105 shadow-lg ring-1 ring-white/30' : 'opacity-95'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
