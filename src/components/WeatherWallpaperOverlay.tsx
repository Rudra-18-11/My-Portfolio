import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useOS } from '../context/OSContext'

interface RainDrop {
  x: number
  y: number
  length: number
  speed: number
  opacity: number
  thickness: number
}

interface Splash {
  x: number
  y: number
  radius: number
  maxRadius: number
  opacity: number
}

interface LightningBranch {
  x1: number
  y1: number
  x2: number
  y2: number
  width: number
}

export const WeatherWallpaperOverlay: React.FC = () => {
  const { activeWeatherEffect, prefersReducedMotionState } = useOS()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [flashOpacity, setFlashOpacity] = useState(0)

  // Lightning effect state for thunderstorm mode
  const lightningTimeoutRef = useRef<number | null>(null)
  const lightningBranchesRef = useRef<LightningBranch[]>([])

  const isRain = activeWeatherEffect === 'rain'
  const isThunder = activeWeatherEffect === 'thunder'
  const isClouds = activeWeatherEffect === 'clouds'
  const isFog = activeWeatherEffect === 'fog'

  // Dynamic Lightning Generator for Thunderstorm
  useEffect(() => {
    if (!isThunder || prefersReducedMotionState) {
      setFlashOpacity(0)
      if (lightningTimeoutRef.current) clearTimeout(lightningTimeoutRef.current)
      return
    }

    const triggerLightning = () => {
      // Generate realistic branching bolt paths from top of screen
      const width = window.innerWidth
      const startX = width * (0.2 + Math.random() * 0.6)
      const branches: LightningBranch[] = []

      let currentX = startX
      let currentY = 0
      const segments = 12 + Math.floor(Math.random() * 8)
      const stepY = (window.innerHeight * 0.7) / segments

      for (let i = 0; i < segments; i++) {
        const nextX = currentX + (Math.random() - 0.5) * 60
        const nextY = currentY + stepY * (0.8 + Math.random() * 0.4)
        branches.push({
          x1: currentX,
          y1: currentY,
          x2: nextX,
          y2: nextY,
          width: Math.max(1.5, 3.5 - i * 0.18)
        })

        // Sub-branch bifurcation
        if (Math.random() > 0.6 && i < segments - 2) {
          const subNextX = currentX + (Math.random() > 0.5 ? 40 : -40)
          const subNextY = currentY + stepY * 1.2
          branches.push({
            x1: currentX,
            y1: currentY,
            x2: subNextX,
            y2: subNextY,
            width: 1.2
          })
        }

        currentX = nextX
        currentY = nextY
      }

      lightningBranchesRef.current = branches

      // Double-strike lightning pulse sequence
      setFlashOpacity(0.85)
      setTimeout(() => {
        setFlashOpacity(0.2)
        setTimeout(() => {
          setFlashOpacity(0.7)
          setTimeout(() => {
            setFlashOpacity(0)
            lightningBranchesRef.current = []
          }, 120)
        }, 60)
      }, 70)

      // Schedule next thunder strike between 4 to 8.5 seconds
      const nextDelay = 4000 + Math.random() * 4500
      lightningTimeoutRef.current = window.setTimeout(triggerLightning, nextDelay)
    }

    // First strike after initial 1.5s
    lightningTimeoutRef.current = window.setTimeout(triggerLightning, 1500)

    return () => {
      if (lightningTimeoutRef.current) clearTimeout(lightningTimeoutRef.current)
    }
  }, [isThunder, prefersReducedMotionState])

  // Canvas Rain & Splash Animation Engine
  useEffect(() => {
    if ((!isRain && !isThunder) || prefersReducedMotionState) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Drop density & velocity parameters
    const dropCount = isThunder ? 180 : 130
    const rainDrops: RainDrop[] = []
    const splashes: Splash[] = []

    for (let i = 0; i < dropCount; i++) {
      rainDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: isThunder ? 24 + Math.random() * 14 : 18 + Math.random() * 12,
        speed: isThunder ? 22 + Math.random() * 14 : 16 + Math.random() * 10,
        opacity: 0.35 + Math.random() * 0.45,
        thickness: 0.8 + Math.random() * 1.2
      })
    }

    const windAngle = isThunder ? 2.5 : 1.2 // Storm slant

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw lightning bolt if currently active
      if (lightningBranchesRef.current.length > 0 && flashOpacity > 0.1) {
        ctx.save()
        ctx.strokeStyle = `rgba(240, 248, 255, ${Math.min(1, flashOpacity * 1.2)})`
        ctx.shadowColor = 'rgba(147, 197, 253, 0.9)'
        ctx.shadowBlur = 18
        ctx.lineCap = 'round'

        lightningBranchesRef.current.forEach(branch => {
          ctx.lineWidth = branch.width
          ctx.beginPath()
          ctx.moveTo(branch.x1, branch.y1)
          ctx.lineTo(branch.x2, branch.y2)
          ctx.stroke()
        })
        ctx.restore()
      }

      // Draw Rain Drops
      ctx.save()
      ctx.lineCap = 'round'

      for (let i = 0; i < rainDrops.length; i++) {
        const drop = rainDrops[i]

        ctx.strokeStyle = `rgba(200, 230, 255, ${drop.opacity})`
        ctx.lineWidth = drop.thickness
        ctx.beginPath()
        ctx.moveTo(drop.x, drop.y)
        ctx.lineTo(drop.x + windAngle * (drop.length / 8), drop.y + drop.length)
        ctx.stroke()

        drop.y += drop.speed
        drop.x += windAngle

        // When drop reaches bottom, trigger splash ripple
        if (drop.y > height - 10) {
          if (Math.random() > 0.4 && splashes.length < 40) {
            splashes.push({
              x: drop.x,
              y: height - 6 + Math.random() * 4,
              radius: 1,
              maxRadius: 3 + Math.random() * 4,
              opacity: 0.6
            })
          }
          drop.y = -20
          drop.x = Math.random() * width
        }
      }
      ctx.restore()

      // Draw Splashes
      if (splashes.length > 0) {
        ctx.save()
        for (let s = splashes.length - 1; s >= 0; s--) {
          const splash = splashes[s]
          ctx.strokeStyle = `rgba(220, 240, 255, ${splash.opacity})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.ellipse(splash.x, splash.y, splash.radius * 1.8, splash.radius * 0.6, 0, 0, Math.PI * 2)
          ctx.stroke()

          splash.radius += 0.45
          splash.opacity -= 0.04

          if (splash.opacity <= 0 || splash.radius >= splash.maxRadius) {
            splashes.splice(s, 1)
          }
        }
        ctx.restore()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isRain, isThunder, flashOpacity, prefersReducedMotionState])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10" aria-hidden="true">
      {/* 1. Thunderstorm Moody Dark Atmospheric Overlay */}
      <AnimatePresence>
        {isThunder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-slate-950/40 mix-blend-multiply"
          />
        )}
      </AnimatePresence>

      {/* 2. Rainy Atmospheric Mist Filter */}
      <AnimatePresence>
        {(isRain || isThunder) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-gradient-to-b from-sky-950/20 via-transparent to-slate-900/30"
          />
        )}
      </AnimatePresence>

      {/* 3. Dynamic Full-Screen Lightning Flash */}
      {isThunder && (
        <div
          className="absolute inset-0 bg-white/75 pointer-events-none transition-opacity duration-75 ease-out"
          style={{ opacity: flashOpacity }}
        />
      )}

      {/* 4. Canvas for Raindrops & Splashes */}
      {(isRain || isThunder) && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      )}

      {/* 5. Floating Clouds Atmosphere */}
      <AnimatePresence>
        {(isClouds || isThunder || isRain) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isThunder ? 0.45 : isRain ? 0.35 : 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 overflow-hidden pointer-events-none"
          >
            {/* Drifting cloud layer 1 */}
            <motion.div
              className="absolute -top-20 -left-1/4 w-[150vw] h-96 rounded-full blur-3xl bg-white/20 dark:bg-white/10"
              animate={prefersReducedMotionState ? undefined : { x: [-40, 40, -40] }}
              transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Drifting cloud layer 2 */}
            <motion.div
              className="absolute top-10 -right-1/4 w-[130vw] h-80 rounded-full blur-3xl bg-slate-300/25 dark:bg-slate-700/20"
              animate={prefersReducedMotionState ? undefined : { x: [30, -30, 30] }}
              transition={{ duration: 48, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Rolling Fog Mist Atmosphere */}
      <AnimatePresence>
        {isFog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 overflow-hidden pointer-events-none"
          >
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-t from-white/40 via-white/20 to-transparent blur-2xl"
              animate={prefersReducedMotionState ? undefined : { y: [0, -15, 0], opacity: [0.55, 0.7, 0.55] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
