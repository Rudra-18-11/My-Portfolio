import React, { useState, useEffect, useRef } from 'react'
import { profileData } from '../data/profile'
import { desktopMenuConfig } from '../data/desktop'
import { useOS } from '../context/OSContext'
import { type ThemeId } from '../data/system'

// Custom social SVG icons
const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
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

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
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

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

// Hypnotic spiral logo
const SpiralLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="8"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M50 50 A 6 6 0 0 1 56 50 A 12 12 0 0 1 44 50 A 18 18 0 0 1 62 50 A 24 24 0 0 1 38 50 A 30 30 0 0 1 68 50" />
  </svg>
)

export const DesktopTopBar: React.FC = () => {
  const {
    openWindow,
    setIsAboutMacOpen,
    setIsSpotlightOpen,
    theme,
    setTheme
  } = useOS()

  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [dateTimeStr, setDateTimeStr] = useState<string>('')
  const barRef = useRef<HTMLElement>(null)

  // Live date & time: "Oct 7 2:25 PM"
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const month = now.toLocaleDateString([], { month: 'short' })
      const day = now.getDate()
      const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })
      setDateTimeStr(`${month} ${day} ${time}`)
    }
    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleMenuAction = (action?: string) => {
    setActiveMenu(null)
    if (!action) return

    switch (action) {
      case 'open-settings':
        openWindow('settings')
        break
      case 'toggle-dark':
        setTheme(theme === 'dark' ? 'blue' : 'dark')
        break
      case 'spotlight':
        setIsSpotlightOpen(true)
        break
      case 'about-mac':
        setIsAboutMacOpen(true)
        break
      case 'theme-blue':
        setTheme('blue' as ThemeId)
        break
      case 'theme-purple':
        setTheme('purple' as ThemeId)
        break
      case 'theme-green':
        setTheme('green' as ThemeId)
        break
      case 'theme-dark':
        setTheme('dark' as ThemeId)
        break
      default:
        break
    }
  }

  return (
    <header
      ref={barRef}
      role="banner"
      aria-label="Desktop Top Menu Bar"
      className="fixed top-0 left-0 right-0 h-9 z-40 flex items-center justify-between px-4 text-xs sm:text-[13px] text-white select-none backdrop-blur-xl border-b border-white/20 bg-slate-900/65 dark:bg-black/70 shadow-md"
    >
      {/* Left: Logo, Name, Edit / Help / Customization Dropdowns */}
      <div className="flex items-center space-x-3">
        {/* Spiral Logo & Brand Name */}
        <div className="flex items-center space-x-2 mr-2">
          <SpiralLogo className="w-4 h-4 text-amber-300" />
          <span className="font-bold text-xs sm:text-sm tracking-tight text-white drop-shadow-sm">
            {profileData.name}
          </span>
        </div>

        {/* Dropdowns */}
        <nav className="flex items-center space-x-1" aria-label="Desktop Menus">
          {desktopMenuConfig.menus.map(menu => (
            <div key={menu.name} className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === menu.name ? null : menu.name)}
                onMouseEnter={() => activeMenu && setActiveMenu(menu.name)}
                aria-expanded={activeMenu === menu.name}
                className={`px-2.5 py-1 rounded-md hover:bg-white/20 text-xs sm:text-[13px] font-semibold transition-colors focus:outline-none ${
                  activeMenu === menu.name ? 'bg-white/25 text-white shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                {menu.name}
              </button>

              {activeMenu === menu.name && (
                <div className="absolute top-8 left-0 w-52 rounded-xl bg-slate-900/95 dark:bg-slate-950/98 backdrop-blur-2xl py-1.5 shadow-2xl z-50 text-xs sm:text-[13px] text-white border border-white/20 animate-in fade-in zoom-in-95 duration-100">
                  {menu.items.map(item => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleMenuAction(item.action)}
                      className="w-full text-left px-3.5 py-2 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Right: Social Icons & Live Date/Time */}
      <div className="flex items-center space-x-3">
        {/* Social Icons */}
        <div className="flex items-center space-x-2">
          <a
            href="https://www.instagram.com/luis_here__/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (@luis_here__)"
            title="Instagram (@luis_here__)"
            className="p-1.5 rounded-full hover:bg-white/20 text-white/90 hover:text-white transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="p-1.5 rounded-full hover:bg-white/20 text-white/90 hover:text-white transition-colors"
          >
            <XIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-1.5 rounded-full hover:bg-white/20 text-white/90 hover:text-white transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Live Date & Time */}
        <div className="font-mono text-xs sm:text-[13px] font-semibold tracking-tight text-white px-2.5 py-0.5 rounded-full bg-black/40 border border-white/15 shadow-xs">
          {dateTimeStr}
        </div>
      </div>
    </header>
  )
}
