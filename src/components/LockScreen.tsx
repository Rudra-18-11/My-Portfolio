import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Lock,
  Cloud,
  FlaskConical,
  Bookmark,
  Mail
} from 'lucide-react'
import { profileData } from '../data/profile'
import { useOS } from '../context/OSContext'

// Custom social SVG icons matching screenshot 5
const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

// Hypnotic spiral logo mark from the reference screenshot
const SpiralLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="5"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M50 50 A 5 5 0 0 1 55 50 A 10 10 0 0 1 45 50 A 15 15 0 0 1 60 50 A 20 20 0 0 1 40 50 A 25 25 0 0 1 65 50 A 30 30 0 0 1 35 50 A 35 35 0 0 1 70 50" />
  </svg>
)

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

const socialIconMap: Record<string, React.ElementType> = {
  Instagram: InstagramIcon,
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Twitter: XIcon,
  Mail,
  Bookmark
}

const chipIconMap: Record<string, React.ElementType> = {
  cloud: Cloud,
  flask: FlaskConical
}

interface LockScreenProps {
  onUnlock?: () => void
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const { isLocked, setIsLocked, playSound, prefersReducedMotionState } = useOS()
  const [timeStr, setTimeStr] = useState<string>('')
  const [dateStr, setDateStr] = useState<string>('')

  // Live clock updating every second
  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      // Format time as 24-hour HH:MM (e.g., 14:25)
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      setTimeStr(`${hours}:${minutes}`)

      // Format date as "Wed, Oct 7"
      const weekday = now.toLocaleDateString([], { weekday: 'short' })
      const month = now.toLocaleDateString([], { month: 'short' })
      const day = now.getDate()
      setDateStr(`${weekday}, ${month} ${day}`)
    }

    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  // Keyboard accessibility: Enter or Space unlocks
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLocked && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
        handleUnlock()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLocked])

  const handleUnlock = () => {
    playSound('open')
    setIsLocked(false)
    if (onUnlock) onUnlock()
  }

  if (!isLocked) return null

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-label="Portfolio Lock Screen"
        aria-modal="true"
        initial={{ opacity: 1, filter: 'blur(0px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={
          prefersReducedMotionState
            ? { opacity: 0 }
            : {
                opacity: 0,
                filter: 'blur(24px)',
                scale: 1.04,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              }
        }
        onClick={handleUnlock}
        className="fixed inset-0 z-50 flex flex-col items-center justify-between py-12 sm:py-16 px-4 select-none cursor-pointer overflow-hidden backdrop-blur-xs"
        style={{
          background: 'transparent'
        }}
      >
        {/* Top Live Date & Huge Semi-Transparent Condensed Clock */}
        <div className="flex flex-col items-center text-center mt-2 sm:mt-6">
          {/* Date Label */}
          <div className="text-sm sm:text-base font-medium tracking-tight text-white/90 drop-shadow-sm mb-1">
            {dateStr}
          </div>

          {/* Huge Semi-Transparent Condensed Live Clock */}
          <div
            className="font-clock text-[120px] sm:text-[170px] md:text-[220px] lg:text-[250px] leading-none font-normal text-white/50 tracking-tight select-none pointer-events-none drop-shadow-sm"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {timeStr}
          </div>

          {/* Glass Round Social Icon Buttons */}
          <div
            className="flex items-center gap-3 sm:gap-3.5 mt-2 sm:mt-4"
            onClick={e => e.stopPropagation()}
          >
            {profileData.socials.map(social => {
              const Icon = socialIconMap[social.icon] || Bookmark
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/35 active:scale-95 backdrop-blur-md border border-white/30 flex items-center justify-center text-white/90 shadow-sm transition-all duration-200"
                >
                  <Icon className="w-4 h-4 fill-current" />
                </a>
              )
            })}
          </div>

          {/* Two Glass Pill Chips */}
          <div
            className="flex flex-col items-center gap-2 mt-4 sm:mt-5"
            onClick={e => e.stopPropagation()}
          >
            {profileData.lockscreen.chips.map(chip => {
              const Icon = chipIconMap[chip.icon] || Cloud
              return (
                <a
                  key={chip.label}
                  href={chip.url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-full bg-white/18 hover:bg-white/30 active:scale-95 backdrop-blur-md border border-white/25 text-xs font-medium text-white/90 flex items-center gap-2 shadow-xs transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5 opacity-80" />
                  <span>{chip.label}</span>
                </a>
              )
            })}
          </div>
        </div>

        {/* Center / Bottom Identity Section */}
        <div className="flex flex-col items-center text-center space-y-2 mt-4 mb-2">
          {/* Small Spiral Logo Mark */}
          <div className="text-white/80 flex items-center justify-center mb-1">
            <SpiralLogo className="w-11 h-11 text-white/85" />
          </div>

          {/* Name */}
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white drop-shadow-sm">
            {profileData.name}
          </h1>

          {/* Caps Label */}
          <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-white/70 uppercase">
            {profileData.lockscreen.roleLabel}
          </div>

          {/* "CLICK TO UNLOCK" Glass Pill Button */}
          <button
            type="button"
            onClick={e => {
              e.stopPropagation()
              handleUnlock()
            }}
            aria-label="Click to Unlock"
            className="mt-4 px-6 py-2.5 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 backdrop-blur-md border border-white/30 text-xs font-semibold text-white tracking-wider uppercase shadow-md flex items-center gap-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <Lock className="w-3.5 h-3.5 opacity-90" />
            <span>{profileData.lockscreen.unlockLabel}</span>
          </button>

          {/* Hint text */}
          <div className="text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase pt-2">
            {profileData.lockscreen.unlockHint}
          </div>
        </div>

        {/* Left Awwwards Ribbon Badge Accent (visible on wide screens matching reference screenshot) */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center py-4 px-1.5 rounded-r-xl bg-white/15 backdrop-blur-md border-r border-y border-white/25 text-white/80 pointer-events-none"
          aria-hidden="true"
        >
          <span className="font-bold text-xs tracking-wider mb-2">W.</span>
          <span className="text-[9px] font-mono-label [writing-mode:vertical-rl] rotate-180 opacity-70">
            HONORS
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
