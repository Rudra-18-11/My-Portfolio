import React, { useState } from 'react'
import {
  Palette,
  Image,
  Sliders,
  Volume2,
  Info,
  Check
} from 'lucide-react'
import { useOS } from '../../context/OSContext'
import { systemThemes, systemSpecs } from '../../data/system'

type SettingsTab = 'appearance' | 'wallpaper' | 'accessibility' | 'sound' | 'about'

export const SettingsApp: React.FC = () => {
  const {
    theme,
    setTheme,
    soundEnabled,
    setSoundEnabled,
    dockMagnification,
    setDockMagnification,
    prefersReducedMotionState,
    setPrefersReducedMotionState
  } = useOS()

  const [activeTab, setActiveTab] = useState<SettingsTab>('appearance')

  const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'wallpaper', label: 'Wallpaper', icon: Image },
    { id: 'accessibility', label: 'Accessibility', icon: Sliders },
    { id: 'sound', label: 'Sound Effects', icon: Volume2 },
    { id: 'about', label: 'General & Specs', icon: Info }
  ]

  return (
    <div className="flex h-full w-full overflow-hidden select-text text-slate-800 dark:text-slate-100">
      {/* Settings Sidebar */}
      <aside
        aria-label="Settings Sidebar"
        className="w-48 sm:w-56 shrink-0 border-r border-white/20 bg-white/25 dark:bg-black/20 p-3 select-none"
      >
        <div className="text-[10px] font-mono-label px-2 text-slate-500 dark:text-slate-400 mb-2">
          SYSTEM PREFERENCES
        </div>
        <nav className="space-y-0.5">
          {tabs.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Main Settings Content */}
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* APPEARANCE */}
        {activeTab === 'appearance' && (
          <div className="max-w-md space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Appearance & Color Tone
              </h3>
              <p className="text-xs text-slate-500">
                Customize desktop accent colors, background tones, and panel glass highlights.
              </p>
            </div>

            {/* Themes Grid */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono-label text-slate-500">ACCENT THEME</label>
              <div className="grid grid-cols-2 gap-2.5">
                {systemThemes.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                      theme === t.id
                        ? 'bg-white/80 dark:bg-white/15 border-blue-500 ring-2 ring-blue-500/30 shadow-md'
                        : 'bg-white/40 dark:bg-black/20 border-white/20 hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-4 h-4 rounded-full shadow-xs shrink-0"
                        style={{ background: t.accentColor }}
                      />
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          {t.name}
                        </div>
                        <div className="text-[10px] text-slate-500">{t.description}</div>
                      </div>
                    </div>
                    {theme === t.id && (
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* WALLPAPER */}
        {activeTab === 'wallpaper' && (
          <div className="max-w-md space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Desktop Background Wallpaper
              </h3>
              <p className="text-xs text-slate-500">
                Organic gradient illumination with authentic film-grain noise.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {systemThemes.map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`rounded-xl overflow-hidden border p-1 text-left transition-all ${
                    theme === t.id
                      ? 'border-blue-500 ring-2 ring-blue-500/40 shadow-lg'
                      : 'border-white/20 hover:opacity-90'
                  }`}
                >
                  <div
                    className="h-24 w-full rounded-lg film-grain flex items-end p-2 relative"
                    style={{ background: t.bgPreview }}
                  >
                    <span className="text-[10px] font-mono-label text-slate-900 bg-white/70 backdrop-blur-xs px-2 py-0.5 rounded">
                      {t.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ACCESSIBILITY */}
        {activeTab === 'accessibility' && (
          <div className="max-w-md space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Motion & Navigation Accessibility
              </h3>
              <p className="text-xs text-slate-500">
                Respecting preferences for low motion, high contrast, and keyboard navigation.
              </p>
            </div>

            <div className="p-4 rounded-xl glass-panel-subtle space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <div className="text-xs font-semibold">Prefers Reduced Motion</div>
                  <div className="text-[11px] text-slate-500">
                    Disables floating ambient orbs and snappy spring physics.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={prefersReducedMotionState}
                  onChange={e => setPrefersReducedMotionState(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
              </label>

              <div className="border-t border-white/10" />

              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <div className="text-xs font-semibold">Dock Icon Magnification</div>
                  <div className="text-[11px] text-slate-500">
                    Smoothly scales up dock icons on cursor hover.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={dockMagnification}
                  onChange={e => setDockMagnification(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
              </label>
            </div>
          </div>
        )}

        {/* SOUND */}
        {activeTab === 'sound' && (
          <div className="max-w-md space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                System Sound Effects
              </h3>
              <p className="text-xs text-slate-500">
                Subtle synthesized Web Audio feedback on window actions.
              </p>
            </div>

            <div className="p-4 rounded-xl glass-panel-subtle">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <div className="text-xs font-semibold">Synthesized Action Clicks</div>
                  <div className="text-[11px] text-slate-500">
                    Plays gentle click tone on window open, close, and minimize.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={e => setSoundEnabled(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
              </label>
            </div>
          </div>
        )}

        {/* ABOUT */}
        {activeTab === 'about' && (
          <div className="max-w-md space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                System Hardware & Host Environment
              </h3>
              <p className="text-xs text-slate-500">Portfolio OS Host Runtime Details.</p>
            </div>

            <div className="p-4 rounded-xl glass-panel-subtle space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-white/10">
                <span className="text-slate-500">Operating System</span>
                <span className="font-semibold">{systemSpecs.osName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/10">
                <span className="text-slate-500">Release Build</span>
                <span className="font-semibold">{systemSpecs.osVersion}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/10">
                <span className="text-slate-500">Silicon Processor</span>
                <span className="font-semibold">{systemSpecs.chip}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/10">
                <span className="text-slate-500">Unified Memory</span>
                <span className="font-semibold">{systemSpecs.memory}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Primary Display</span>
                <span className="font-semibold">{systemSpecs.display}</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
