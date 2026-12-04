import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { appsConfig, type ThemeId, systemThemes } from '../data/system'

export interface WindowState {
  id: string
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  zIndex: number
  position: { x: number; y: number }
  size: { width: number; height: number }
}

export type WeatherEffectType = 'clear' | 'clouds' | 'rain' | 'thunder' | 'fog' | 'snow'

export const getWeatherEffectFromCode = (code: number): WeatherEffectType => {
  if (code >= 95) return 'thunder'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return 'snow'
  if (code === 45 || code === 48) return 'fog'
  if (code === 1 || code === 2 || code === 3) return 'clouds'
  return 'clear'
}

interface OSContextType {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  activeWeatherEffect: WeatherEffectType
  manualWeatherEffect: WeatherEffectType | null
  setWeatherEffect: (effect: WeatherEffectType | null) => void
  currentWeatherCode: number
  setCurrentWeatherCode: (code: number) => void
  windows: Record<string, WindowState>
  activeWindowId: string | null
  openWindow: (id: string) => void
  closeWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  focusWindow: (id: string) => void
  minimizeAllWindows: () => void
  bringAllWindowsToFront: () => void
  updateWindowPosition: (id: string, pos: { x: number; y: number }) => void
  hasOpenWindow: boolean
  isLocked: boolean
  setIsLocked: (locked: boolean) => void
  isSpotlightOpen: boolean
  setIsSpotlightOpen: (open: boolean) => void
  isControlCenterOpen: boolean
  setIsControlCenterOpen: (open: boolean) => void
  isAboutMacOpen: boolean
  setIsAboutMacOpen: (open: boolean) => void
  soundEnabled: boolean
  setSoundEnabled: (enabled: boolean) => void
  dockMagnification: boolean
  setDockMagnification: (enabled: boolean) => void
  prefersReducedMotionState: boolean
  setPrefersReducedMotionState: (reduced: boolean) => void
  playSound: (type: 'click' | 'open' | 'close' | 'minimize') => void
}

const OSContext = createContext<OSContextType | null>(null)

export const OSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('os_theme') as ThemeId
    return saved && systemThemes.some(t => t.id === saved) ? saved : 'blue'
  })

  // Live and simulated weather effect state
  const [currentWeatherCode, setCurrentWeatherCode] = useState<number>(() => {
    const saved = localStorage.getItem('os_weather_code')
    return saved ? parseInt(saved, 10) : 0
  })

  const [manualWeatherEffect, setManualWeatherEffect] = useState<WeatherEffectType | null>(() => {
    return (localStorage.getItem('os_manual_weather') as WeatherEffectType) || null
  })

  const activeWeatherEffect: WeatherEffectType =
    manualWeatherEffect || getWeatherEffectFromCode(currentWeatherCode)

  const setWeatherEffect = useCallback((effect: WeatherEffectType | null) => {
    setManualWeatherEffect(effect)
    if (effect) {
      localStorage.setItem('os_manual_weather', effect)
    } else {
      localStorage.removeItem('os_manual_weather')
    }
  }, [])

  const handleSetWeatherCode = useCallback((code: number) => {
    setCurrentWeatherCode(code)
    localStorage.setItem('os_weather_code', code.toString())
  }, [])

  const [isLocked, setIsLocked] = useState(true)
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false)
  const [isControlCenterOpen, setIsControlCenterOpen] = useState(false)
  const [isAboutMacOpen, setIsAboutMacOpen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [dockMagnification, setDockMagnification] = useState(true)
  const [prefersReducedMotionState, setPrefersReducedMotionState] = useState(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  // Initialize window positions and sizes
  const [windows, setWindows] = useState<Record<string, WindowState>>(() => {
    const initial: Record<string, WindowState> = {}
    let topZ = 10

    appsConfig.forEach((app, index) => {
      // Offset windows staggered slightly
      const offsetX = 80 + (index % 5) * 35
      const offsetY = 50 + (index % 5) * 30

      initial[app.id] = {
        id: app.id,
        isOpen: !!app.isDefaultOpen,
        isMinimized: false,
        isMaximized: false,
        zIndex: app.isDefaultOpen ? ++topZ : 1,
        position: { x: offsetX, y: offsetY },
        size: { width: app.defaultWidth, height: app.defaultHeight }
      }
    })

    return initial
  })

  const [activeWindowId, setActiveWindowId] = useState<string | null>(null)
  const highestZRef = React.useRef(35)

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('os_theme', theme)
  }, [theme])

  const setTheme = useCallback((newTheme: ThemeId) => {
    setThemeState(newTheme)
  }, [])

  // Audio synthesizer for delicate macOS-like clicks without external audio files
  const playSound = useCallback((type: 'click' | 'open' | 'close' | 'minimize') => {
    if (!soundEnabled) return
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      const now = ctx.currentTime

      if (type === 'click') {
        osc.frequency.setValueAtTime(800, now)
        gain.gain.setValueAtTime(0.04, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)
        osc.start(now)
        osc.stop(now + 0.05)
      } else if (type === 'open') {
        osc.frequency.setValueAtTime(440, now)
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12)
        gain.gain.setValueAtTime(0.05, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)
        osc.start(now)
        osc.stop(now + 0.12)
      } else if (type === 'close') {
        osc.frequency.setValueAtTime(600, now)
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.1)
        gain.gain.setValueAtTime(0.04, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1)
        osc.start(now)
        osc.stop(now + 0.1)
      } else if (type === 'minimize') {
        osc.frequency.setValueAtTime(520, now)
        osc.frequency.exponentialRampToValueAtTime(360, now + 0.08)
        gain.gain.setValueAtTime(0.03, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08)
        osc.start(now)
        osc.stop(now + 0.08)
      }
    } catch {
      // Audio context might be restricted before user gesture
    }
  }, [soundEnabled])

  const focusWindow = useCallback((id: string) => {
    highestZRef.current += 1
    const nextZ = highestZRef.current
    setWindows(curr => {
      const win = curr[id]
      if (!win) return curr
      return {
        ...curr,
        [id]: { ...win, zIndex: nextZ, isMinimized: false }
      }
    })
    setActiveWindowId(id)
  }, [])

  const openWindow = useCallback((id: string) => {
    playSound('open')
    highestZRef.current += 1
    const nextZ = highestZRef.current
    setWindows(curr => {
      const win = curr[id]
      const app = appsConfig.find(a => a.id === id)
      const targetW = win?.size?.width || app?.defaultWidth || 640
      const targetH = win?.size?.height || app?.defaultHeight || 500

      const screenW = typeof window !== 'undefined' ? window.innerWidth : 1200
      const screenH = typeof window !== 'undefined' ? window.innerHeight : 800

      const centerX = Math.max(20, Math.floor((screenW - targetW) / 2))
      const centerY = Math.max(40, Math.floor((screenH - targetH) / 2) - 15)

      return {
        ...curr,
        [id]: {
          id,
          isOpen: true,
          isMinimized: false,
          isMaximized: false,
          zIndex: nextZ,
          position: win?.position || { x: centerX, y: centerY },
          size: { width: targetW, height: targetH }
        }
      }
    })
    setActiveWindowId(id)
  }, [playSound])

  const closeWindow = useCallback((id: string) => {
    playSound('close')
    setWindows(curr => {
      const win = curr[id]
      if (!win) return curr
      return {
        ...curr,
        [id]: { ...win, isOpen: false, isMinimized: false }
      }
    })
    if (activeWindowId === id) {
      // find next highest open window
      const openWins = Object.values(windows).filter(w => w.id !== id && w.isOpen && !w.isMinimized)
      if (openWins.length > 0) {
        const next = openWins.sort((a, b) => b.zIndex - a.zIndex)[0]
        setActiveWindowId(next.id)
      } else {
        setActiveWindowId(null)
      }
    }
  }, [activeWindowId, playSound, windows])

  const minimizeWindow = useCallback((id: string) => {
    playSound('minimize')
    setWindows(curr => {
      const win = curr[id]
      if (!win) return curr
      return {
        ...curr,
        [id]: { ...win, isMinimized: true }
      }
    })
    if (activeWindowId === id) {
      setActiveWindowId(null)
    }
  }, [activeWindowId, playSound])

  const maximizeWindow = useCallback((id: string) => {
    setWindows(curr => {
      const win = curr[id]
      if (!win) return curr
      return {
        ...curr,
        [id]: { ...win, isMaximized: !win.isMaximized }
      }
    })
  }, [])

  const updateWindowPosition = useCallback((id: string, pos: { x: number; y: number }) => {
    setWindows(curr => {
      const win = curr[id]
      if (!win) return curr
      return {
        ...curr,
        [id]: { ...win, position: pos }
      }
    })
  }, [])

  const minimizeAllWindows = useCallback(() => {
    setWindows(curr => {
      const next: Record<string, WindowState> = {}
      for (const key in curr) {
        next[key] = { ...curr[key], isMinimized: true }
      }
      return next
    })
    setActiveWindowId(null)
  }, [])

  const bringAllWindowsToFront = useCallback(() => {
    setWindows(curr => {
      const next: Record<string, WindowState> = {}
      for (const key in curr) {
        if (curr[key].isOpen) {
          next[key] = { ...curr[key], isMinimized: false }
        } else {
          next[key] = curr[key]
        }
      }
      return next
    })
  }, [])

  // Keyboard shortcut listener for Cmd/Ctrl+K spotlight
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSpotlightOpen(prev => !prev)
      } else if (e.key === 'Escape') {
        setIsSpotlightOpen(false)
        setIsControlCenterOpen(false)
        setIsAboutMacOpen(false)
        if (activeWindowId) {
          closeWindow(activeWindowId)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeWindowId, closeWindow])

  const hasOpenWindow = Object.values(windows).some(w => w.isOpen && !w.isMinimized)

  return (
    <OSContext.Provider
      value={{
        theme,
        setTheme,
        activeWeatherEffect,
        manualWeatherEffect,
        setWeatherEffect,
        currentWeatherCode,
        setCurrentWeatherCode: handleSetWeatherCode,
        windows,
        activeWindowId,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
        minimizeAllWindows,
        bringAllWindowsToFront,
        updateWindowPosition,
        hasOpenWindow,
        isLocked,
        setIsLocked,
        isSpotlightOpen,
        setIsSpotlightOpen,
        isControlCenterOpen,
        setIsControlCenterOpen,
        isAboutMacOpen,
        setIsAboutMacOpen,
        soundEnabled,
        setSoundEnabled,
        dockMagnification,
        setDockMagnification,
        prefersReducedMotionState,
        setPrefersReducedMotionState,
        playSound
      }}
    >
      {children}
    </OSContext.Provider>
  )
}

export const useOS = () => {
  const context = useContext(OSContext)
  if (!context) {
    throw new Error('useOS must be used within an OSProvider')
  }
  return context
}
