import React from 'react'
import { motion } from 'framer-motion'
import { themeSwatches } from '../data/widgets'
import { useOS } from '../context/OSContext'
import { type ThemeId } from '../data/system'

export const ThemeSwitcherWidget: React.FC = () => {
  const { theme, setTheme, playSound } = useOS()

  const handleThemeChange = (newTheme: ThemeId) => {
    playSound('click')
    setTheme(newTheme)
  }

  return (
    <div
      role="region"
      aria-label="Theme Switcher"
      className="p-3.5 rounded-2xl glass-panel-subtle flex items-center justify-between shadow-sm select-none backdrop-blur-md"
    >
      <span className="text-xs font-mono tracking-widest text-slate-900 dark:text-slate-100 uppercase font-bold">
        CHOOSE A THEME
      </span>

      {/* 4 Color Swatches */}
      <div className="flex items-center space-x-2">
        {themeSwatches.map(swatch => {
          const isActive = theme === swatch.id

          return (
            <motion.button
              key={swatch.id}
              type="button"
              onClick={() => handleThemeChange(swatch.id)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`Switch to ${swatch.name} theme`}
              aria-pressed={isActive}
              title={swatch.name}
              style={{ backgroundColor: swatch.color }}
              className={`w-5 h-5 rounded-full border border-white/40 cursor-pointer focus:outline-none transition-all duration-200 ${
                isActive
                  ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent shadow-md scale-105'
                  : 'hover:opacity-90 opacity-80'
              }`}
            />
          )
        })}
      </div>
    </div>
  )
}
