import React, { useRef, useEffect, useState } from 'react'
import {
  Wifi,
  Bluetooth,
  Sun,
  Volume2,
  Moon,
  Sparkles,
  VolumeX,
  Check
} from 'lucide-react'
import { useOS } from '../context/OSContext'
import { systemThemes } from '../data/system'

export const ControlCenter: React.FC = () => {
  const {
    isControlCenterOpen,
    setIsControlCenterOpen,
    theme,
    setTheme,
    soundEnabled,
    setSoundEnabled,
    dockMagnification,
    setDockMagnification,
    prefersReducedMotionState,
    setPrefersReducedMotionState
  } = useOS()

  const panelRef = useRef<HTMLDivElement>(null)
  const [wifiEnabled, setWifiEnabled] = useState(true)
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true)
  const [brightness, setBrightness] = useState(100)
  const [volume, setVolume] = useState(85)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        // Only close if not clicking menubar control button
        const target = e.target as HTMLElement
        if (!target.closest('[title="Control Center"]')) {
          setIsControlCenterOpen(false)
        }
      }
    }
    if (isControlCenterOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isControlCenterOpen, setIsControlCenterOpen])

  if (!isControlCenterOpen) return null

  return (
    <div
      ref={panelRef}
      role="region"
      aria-label="Control Center Settings"
      className="fixed top-9 right-3 w-80 rounded-2xl glass-panel p-3.5 shadow-2xl z-50 text-slate-800 dark:text-slate-100 border border-white/30 dark:border-white/10 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      {/* Top 2x2 Quick Toggles */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        {/* Network & Bluetooth Box */}
        <div className="p-2.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/20 flex flex-col gap-2">
          {/* Wi-Fi */}
          <button
            type="button"
            onClick={() => setWifiEnabled(!wifiEnabled)}
            className="flex items-center space-x-2 w-full text-left focus:outline-none"
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                wifiEnabled ? 'bg-blue-600 text-white' : 'bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Wifi className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="text-xs font-semibold">Wi-Fi</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {wifiEnabled ? 'HyperSpeed 5G' : 'Off'}
              </div>
            </div>
          </button>

          {/* Bluetooth */}
          <button
            type="button"
            onClick={() => setBluetoothEnabled(!bluetoothEnabled)}
            className="flex items-center space-x-2 w-full text-left focus:outline-none"
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                bluetoothEnabled ? 'bg-blue-600 text-white' : 'bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bluetooth className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="text-xs font-semibold">Bluetooth</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {bluetoothEnabled ? 'AirPods Pro' : 'Off'}
              </div>
            </div>
          </button>
        </div>

        {/* Dark Mode & Sound Toggles */}
        <div className="grid grid-rows-2 gap-2">
          {/* Dark Mode button */}
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'blue' : 'dark')}
            className={`p-2 rounded-xl flex items-center space-x-2 border transition-all text-left ${
              theme === 'dark'
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-white/40 dark:bg-black/30 border-white/20'
            }`}
          >
            <Moon className="w-4 h-4 shrink-0" />
            <div className="leading-tight">
              <div className="text-xs font-semibold">Dark Mode</div>
              <div className="text-[10px] opacity-80">{theme === 'dark' ? 'On' : 'Off'}</div>
            </div>
          </button>

          {/* Sound FX button */}
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl flex items-center space-x-2 border transition-all text-left ${
              soundEnabled
                ? 'bg-white/50 dark:bg-black/40 border-white/30'
                : 'bg-slate-200/50 dark:bg-slate-800/50 border-white/10 opacity-70'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4" />}
            <div className="leading-tight">
              <div className="text-xs font-semibold">Sound FX</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {soundEnabled ? 'Active' : 'Muted'}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Theme Selection */}
      <div className="p-2.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/20 mb-3">
        <div className="text-[11px] font-mono-label mb-2 text-slate-600 dark:text-slate-400 flex items-center justify-between">
          <span>Accent Theme</span>
          <Sparkles className="w-3 h-3 text-blue-500" />
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {systemThemes.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={`p-1.5 rounded-lg flex flex-col items-center justify-center gap-1 border transition-all ${
                theme === t.id
                  ? 'bg-white/80 dark:bg-white/20 border-blue-500 shadow-sm ring-1 ring-blue-500'
                  : 'bg-white/20 dark:bg-black/20 border-transparent hover:bg-white/40'
              }`}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shadow-xs"
                style={{ background: t.accentColor }}
              >
                {theme === t.id && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className="text-[10px] font-medium capitalize truncate w-full text-center">
                {t.id}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Display Brightness Slider */}
      <div className="p-2.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/20 mb-2">
        <div className="flex items-center justify-between text-xs font-medium mb-1.5">
          <span className="flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-amber-500" /> Display
          </span>
          <span className="text-[11px] text-slate-500">{brightness}%</span>
        </div>
        <input
          type="range"
          min="40"
          max="100"
          value={brightness}
          onChange={e => setBrightness(Number(e.target.value))}
          className="w-full accent-blue-600 h-2 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
        />
      </div>

      {/* Sound Volume Slider */}
      <div className="p-2.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/20 mb-3">
        <div className="flex items-center justify-between text-xs font-medium mb-1.5">
          <span className="flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-blue-500" /> Volume
          </span>
          <span className="text-[11px] text-slate-500">{volume}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={e => setVolume(Number(e.target.value))}
          className="w-full accent-blue-600 h-2 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer"
        />
      </div>

      {/* Quick Toggles: Reduced Motion & Dock Zoom */}
      <div className="flex items-center justify-between pt-1 text-[11px] text-slate-600 dark:text-slate-400">
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={prefersReducedMotionState}
            onChange={e => setPrefersReducedMotionState(e.target.checked)}
            className="rounded text-blue-600 focus:ring-0"
          />
          <span>Reduced Motion</span>
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={dockMagnification}
            onChange={e => setDockMagnification(e.target.checked)}
            className="rounded text-blue-600 focus:ring-0"
          />
          <span>Dock Zoom</span>
        </label>
      </div>
    </div>
  )
}
