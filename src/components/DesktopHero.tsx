import React from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { heroData } from '../data/desktop'
import { useOS } from '../context/OSContext'

export const DesktopHero: React.FC = () => {
  const { openWindow } = useOS()

  // Interactive 3D mouse tilt physics
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 22 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 22 })

  // Pure 3D tilt (rotateX, rotateY) without any Z rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['14deg', '-14deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-14deg', '14deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-6 max-w-2xl mx-auto p-4 sm:p-5 rounded-3xl bg-slate-900/45 dark:bg-black/55 backdrop-blur-xl border border-white/25 shadow-2xl text-center sm:text-left select-none transition-all">
      {/* Circular Responsive Photo Avatar with 3D tilt & smooth hover enlargement (no rotation) */}
      <motion.button
        type="button"
        onClick={() => openWindow(heroData.appId)}
        aria-label="Open About Me"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        whileHover={{
          scale: 1.14
        }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
        className="relative group shrink-0 focus:outline-none cursor-pointer select-none"
      >
        {/* Luminous dynamic aura that expands on hover */}
        <div
          className="absolute -inset-2.5 rounded-full blur-lg transition-all duration-300 bg-gradient-to-r from-amber-400/40 via-sky-400/40 to-indigo-500/40 opacity-60 group-hover:opacity-100 group-hover:scale-120"
        />

        {/* Ambient Ring & Active Status Pulse Indicator */}
        <div className="absolute inset-0 rounded-full ring-2 ring-white/50 group-hover:ring-white/80 transition-all pointer-events-none" />
        <span
          className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-md animate-pulse z-10"
          title="Active & Available"
        />

        {/* Avatar Frame with high-contrast border and smooth enlargement */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-2xl border-2 border-white/95 bg-white/30 p-0.5 backdrop-blur-xs transition-transform duration-300">
          <img
            src={heroData.photo}
            alt={heroData.label}
            width={112}
            height={112}
            loading="eager"
            decoding="async"
            className="w-full h-full rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-110 brightness-100 group-hover:brightness-105"
          />
        </div>
      </motion.button>

      {/* Hero Bio Details */}
      <div className="flex-1 space-y-2.5">
        {/* Label Badge */}
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/35 text-xs sm:text-sm font-mono tracking-[0.2em] font-bold text-amber-300 dark:text-amber-400 uppercase shadow-2xs">
            {heroData.label}
          </span>
        </div>

        {/* Bio Text (Larger, High Contrast) */}
        <p className="text-sm sm:text-base text-white/95 leading-relaxed font-medium drop-shadow-sm">
          {heroData.bio}
        </p>

        {/* "MORE ABOUT ME →" Link */}
        <div>
          <button
            type="button"
            onClick={() => openWindow(heroData.appId)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-200 hover:text-white tracking-wider uppercase pt-1 border-b-2 border-blue-400/50 hover:border-white transition-all group focus:outline-none cursor-pointer"
          >
            <span>{heroData.linkText}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  )
}
