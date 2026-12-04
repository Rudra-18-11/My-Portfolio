import React from 'react'
import { motion } from 'framer-motion'
import { useOS } from '../context/OSContext'
import { WeatherWallpaperOverlay } from './WeatherWallpaperOverlay'

export const Wallpaper: React.FC = () => {
  let prefersReducedMotion = false
  try {
    const os = useOS()
    prefersReducedMotion = os.prefersReducedMotionState
  } catch {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none transition-colors duration-700"
      style={{
        background: 'var(--wallpaper-bg)'
      }}
      aria-hidden="true"
    >
      {/* Soft ambient illumination orbs */}
      {!prefersReducedMotion ? (
        <>
          <motion.div
            className="absolute -top-36 left-1/4 w-[750px] h-[750px] rounded-full blur-[140px] pointer-events-none"
            style={{ background: 'var(--wallpaper-glow)' }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, 20, -15, 0],
              scale: [1, 1.05, 0.98, 1]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-[650px] h-[650px] rounded-full blur-[150px] pointer-events-none opacity-60"
            style={{ background: 'var(--wallpaper-glow)' }}
            animate={{
              x: [0, -30, 20, 0],
              y: [0, -25, 15, 0],
              scale: [1, 0.96, 1.04, 1]
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </>
      ) : (
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{ background: 'var(--wallpaper-glow)' }}
        />
      )}

      {/* Dynamic Live Weather Wallpaper Overlay (Rain, Thunderstorm, Clouds, Fog) */}
      <WeatherWallpaperOverlay />

      {/* Realistic film-grain noise texture overlay */}
      <div
        className="absolute inset-0 film-grain mix-blend-overlay opacity-35 pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle vignette border gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 60%, rgba(15, 23, 42, 0.12) 100%)'
        }}
      />
    </div>
  )
}
