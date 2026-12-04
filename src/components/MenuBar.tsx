import React, { useState, useEffect, useRef } from 'react'
import {
  Wifi,
  Volume2,
  VolumeX,
  Search,
  Sliders,
  BatteryCharging,
  Apple
} from 'lucide-react'
import { useOS } from '../context/OSContext'
import { appsConfig, menuBarData, type MenuBarItem } from '../data/system'

export const MenuBar: React.FC = () => {
  const {
    activeWindowId,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    minimizeAllWindows,
    bringAllWindowsToFront,
    setIsLocked,
    isSpotlightOpen,
    setIsSpotlightOpen,
    isControlCenterOpen,
    setIsControlCenterOpen,
    setIsAboutMacOpen,
    soundEnabled,
    setSoundEnabled,
    theme,
    setTheme
  } = useOS()

  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState<string>('')
  const [currentDate, setCurrentDate] = useState<string>('')
  const menuBarRef = useRef<HTMLElement>(null)

  // Live Clock & Date update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })
      )
      setCurrentDate(
        now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentApp = appsConfig.find(a => a.id === activeWindowId) || {
    id: 'finder',
    name: 'Finder'
  }

  const handleAction = (action?: string) => {
    setActiveMenu(null)
    if (!action) return

    switch (action) {
      case 'about-mac':
        setIsAboutMacOpen(true)
        break
      case 'open-settings':
        openWindow('settings')
        break
      case 'lock-screen':
      case 'sleep':
        setIsLocked(true)
        break
      case 'restart':
      case 'shutdown':
        window.location.reload()
        break
      case 'new-window':
        openWindow('finder')
        break
      case 'close-active':
        if (activeWindowId) closeWindow(activeWindowId)
        break
      case 'minimize-active':
        if (activeWindowId) minimizeWindow(activeWindowId)
        break
      case 'maximize-active':
        if (activeWindowId) maximizeWindow(activeWindowId)
        break
      case 'minimize-all':
        minimizeAllWindows()
        break
      case 'bring-front':
        bringAllWindowsToFront()
        break
      case 'spotlight':
        setIsSpotlightOpen(true)
        break
      case 'toggle-dark':
        setTheme(theme === 'dark' ? 'blue' : 'dark')
        break
      case 'open-mail':
        openWindow('mail')
        break
      case 'help-shortcuts':
        setIsSpotlightOpen(true)
        break
      default:
        break
    }
  }

  return (
    <header
      ref={menuBarRef}
      role="banner"
      aria-label="macOS Menu Bar"
      className="fixed top-0 left-0 right-0 h-7 z-50 flex items-center justify-between px-3 text-[13px] glass-menubar text-slate-800 dark:text-slate-100 select-none shadow-sm"
    >
      {/* Left Menu Items */}
      <div className="flex items-center space-x-1">
        {/* Apple Logo Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setActiveMenu(activeMenu === 'apple' ? null : 'apple')}
            aria-label="Apple Menu"
            aria-expanded={activeMenu === 'apple'}
            className="px-2 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 flex items-center justify-center transition-colors focus:outline-none"
          >
            <Apple className="w-3.5 h-3.5 fill-current" />
          </button>

          {activeMenu === 'apple' && (
            <div className="absolute top-7 left-0 w-56 rounded-lg glass-panel py-1 shadow-2xl z-50 text-xs border border-white/30 dark:border-white/10 animate-in fade-in zoom-in-95 duration-100">
              {menuBarData.appleMenu.map((item, i) =>
                item.type === 'separator' ? (
                  <div key={i} className="my-1 border-t border-black/10 dark:border-white/10" />
                ) : (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleAction(item.action)}
                    className="w-full text-left px-3 py-1 flex items-center justify-between hover:bg-blue-600 hover:text-white rounded-md mx-auto transition-colors"
                  >
                    <span>{item.label}</span>
                    {item.shortcut && <span className="opacity-60 text-[11px]">{item.shortcut}</span>}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Active App Title */}
        <span className="font-semibold px-2 py-0.5 tracking-tight text-slate-900 dark:text-white">
          {currentApp.name}
        </span>

        {/* Standard Dropdown Menus */}
        {menuBarData.standardMenus.map(menu => (
          <div key={menu.title} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === menu.title ? null : menu.title)}
              onMouseEnter={() => activeMenu && setActiveMenu(menu.title)}
              aria-label={`${menu.title} Menu`}
              aria-expanded={activeMenu === menu.title}
              className={`px-2 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors focus:outline-none ${
                activeMenu === menu.title ? 'bg-black/10 dark:bg-white/15' : ''
              }`}
            >
              {menu.title}
            </button>

            {activeMenu === menu.title && (
              <div className="absolute top-7 left-0 w-52 rounded-lg glass-panel py-1 shadow-2xl z-50 text-xs border border-white/30 dark:border-white/10 animate-in fade-in zoom-in-95 duration-100">
                {menu.items.map((item: MenuBarItem, i: number) =>
                  item.type === 'separator' ? (
                    <div key={i} className="my-1 border-t border-black/10 dark:border-white/10" />
                  ) : item.external && item.url ? (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-3 py-1 hover:bg-blue-600 hover:text-white rounded-md transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleAction(item.action)}
                      className="w-full text-left px-3 py-1 flex items-center justify-between hover:bg-blue-600 hover:text-white rounded-md transition-colors"
                    >
                      <span>{item.label}</span>
                      {item.shortcut && <span className="opacity-60 text-[11px]">{item.shortcut}</span>}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Right Status Tray */}
      <div className="flex items-center space-x-1 sm:space-x-2 text-xs">
        {/* Battery */}
        <div
          className="flex items-center space-x-1 px-1.5 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
          title="Battery: 100% Charged (Power Adapter Connected)"
        >
          <span className="text-[11px] font-mono-label hidden md:inline">100%</span>
          <BatteryCharging className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
        </div>

        {/* Wi-Fi */}
        <button
          type="button"
          aria-label="Wi-Fi: Connected to HyperSpeed 5G"
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors focus:outline-none"
        >
          <Wifi className="w-3.5 h-3.5" />
        </button>

        {/* Sound toggle */}
        <button
          type="button"
          onClick={() => setSoundEnabled(!soundEnabled)}
          aria-label={soundEnabled ? 'Mute System Audio' : 'Unmute System Audio'}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors focus:outline-none"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-50" />
          )}
        </button>

        {/* Spotlight Trigger */}
        <button
          type="button"
          onClick={() => setIsSpotlightOpen(!isSpotlightOpen)}
          aria-label="Spotlight Search (⌘K)"
          title="Spotlight Search (⌘K)"
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors focus:outline-none"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        {/* Control Center Trigger */}
        <button
          type="button"
          onClick={() => setIsControlCenterOpen(!isControlCenterOpen)}
          aria-label="Control Center"
          title="Control Center"
          className={`p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors focus:outline-none ${
            isControlCenterOpen ? 'bg-black/15 dark:bg-white/20' : ''
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
        </button>

        {/* Date and Time */}
        <div
          className="px-2 py-0.5 font-medium tracking-tight rounded hover:bg-black/10 dark:hover:bg-white/15 transition-colors cursor-default"
          title="Open Calendar"
        >
          <span className="hidden sm:inline mr-1">{currentDate}</span>
          <span>{currentTime}</span>
        </div>
      </div>
    </header>
  )
}
