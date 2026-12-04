import React from 'react'
import { motion } from 'framer-motion'
import { ThemeSwitcherWidget } from './ThemeSwitcherWidget'
import { WeatherCardWidget } from './WeatherCardWidget'
import { NowPlayingWidget } from './NowPlayingWidget'
import { LanguagesWidget } from './LanguagesWidget'
import { useOS } from '../context/OSContext'

export const DesktopWidgetColumn: React.FC = () => {
  const { prefersReducedMotionState } = useOS()

  const columnVariants = prefersReducedMotionState
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
      }
    : {
        hidden: { opacity: 0, x: 24 },
        visible: {
          opacity: 1,
          x: 0,
          transition: {
            type: 'spring' as const,
            damping: 26,
            stiffness: 280,
            delay: 0.2
          }
        }
      }

  return (
    <motion.aside
      role="complementary"
      aria-label="Desktop Widgets"
      variants={columnVariants}
      initial="hidden"
      animate="visible"
      className="hidden lg:flex fixed top-11 right-5 z-20 w-[304px] flex-col gap-2.5 max-h-[calc(100vh-6.5rem)] overflow-y-auto select-none pointer-events-auto scrollbar-none pb-2"
    >
      {/* 1. Theme Switcher */}
      <ThemeSwitcherWidget />

      {/* 2. Weather Card (Bangalore, Karnataka via Open-Meteo) */}
      <WeatherCardWidget />

      {/* 3. Now Playing Card (Spotify controls & tracklist) */}
      <NowPlayingWidget />

      {/* 4. Languages Card (Duolingo streak & progress) */}
      <LanguagesWidget />
    </motion.aside>
  )
}
