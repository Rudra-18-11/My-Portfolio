import React from 'react'
import { Flame } from 'lucide-react'
import { languagesData } from '../data/widgets'

export const LanguagesWidget: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Language Learning Progress"
      className="p-4 rounded-2xl glass-panel-subtle shadow-sm select-none space-y-3"
    >
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono tracking-widest uppercase font-bold">
        <span className="text-slate-800 dark:text-slate-200">LANGUAGES</span>
        <span className="text-slate-600 dark:text-slate-400 font-semibold">{languagesData.platformLabel}</span>
      </div>

      {/* Streak Counter Banner matching screenshot */}
      <div className="flex items-center space-x-3 py-1">
        {/* Animated Flame Icon */}
        <div className="w-8 h-8 rounded-xl bg-orange-500/20 flex items-center justify-center shrink-0 text-amber-500">
          <Flame className="w-5 h-5 fill-amber-500 animate-pulse" />
        </div>

        <div>
          <div className="text-2xl font-black tracking-tight text-slate-950 dark:text-white leading-none">
            {languagesData.streak}
          </div>
          <div className="text-xs font-mono tracking-wider text-slate-600 dark:text-slate-300 font-bold uppercase mt-0.5">
            {languagesData.streakLabel}
          </div>
        </div>
      </div>

      {/* Language List */}
      <div className="space-y-2.5 pt-1">
        {languagesData.languages.map(lang => (
          <div key={lang.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-bold text-slate-950 dark:text-white">
                <span className="font-mono text-xs text-slate-700 dark:text-slate-400 mr-1.5 uppercase font-bold">
                  {lang.countryCode}
                </span>
                {lang.name}
              </span>

              {/* Status / Level label */}
              <span className="text-xs text-slate-700 dark:text-slate-200 font-mono font-bold">
                {lang.statusLabel || lang.levelOrStreak}
              </span>
            </div>

            {/* Fluency note if present */}
            {lang.note && (
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-tight font-medium">
                {lang.note}
              </p>
            )}

            {/* Custom Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-300/70 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${lang.progress}%`,
                  backgroundColor: lang.color || '#3b82f6'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
