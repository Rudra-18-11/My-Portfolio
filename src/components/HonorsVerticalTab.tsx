import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Trophy, Star } from 'lucide-react'
import { honorsData } from '../data/desktop'
import { useOS } from '../context/OSContext'

const iconMap = [Trophy, Award, Star]

export const HonorsVerticalTab: React.FC = () => {
  const [hoveredBadgeId, setHoveredBadgeId] = useState<string | null>(null)
  const { openWindow } = useOS()

  return (
    <aside
      aria-label="Design Honors and Awards"
      className="fixed left-0 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center select-none"
    >
      {/* Top Ribbon Tab ("W." + "HONORS") */}
      <div className="flex flex-col items-center py-4 px-2.5 rounded-r-2xl bg-slate-900/65 dark:bg-black/75 backdrop-blur-xl border-r border-y border-white/25 shadow-xl text-white mb-3">
        <span className="font-black text-base tracking-wider mb-2 text-amber-300 drop-shadow-sm">
          {honorsData.ribbon}
        </span>
        <span className="text-xs font-mono font-bold tracking-widest [writing-mode:vertical-rl] rotate-180 text-white/95 uppercase">
          {honorsData.title}
        </span>
      </div>

      {/* Circular Badges */}
      <div className="flex flex-col items-center space-y-2.5 pl-1.5">
        {honorsData.badges.map((badge, idx) => {
          const Icon = iconMap[idx % iconMap.length]
          const isHovered = hoveredBadgeId === badge.id
          const isTrophy = badge.id === 'hackerrank-python' || Icon === Trophy
          const isCert = badge.id === 'wipro-nptel-cert' || Icon === Award
          const isStar = badge.id === 'cambridge-cert' || Icon === Star

          return (
            <div
              key={badge.id}
              className="relative flex items-center group"
              onMouseEnter={() => setHoveredBadgeId(badge.id)}
              onMouseLeave={() => setHoveredBadgeId(null)}
            >
              {/* Tooltip on right */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-13 px-3.5 py-2.5 rounded-xl bg-slate-950/95 text-white text-xs font-medium tracking-tight whitespace-nowrap shadow-2xl backdrop-blur-xl border border-white/20 pointer-events-none z-50 flex flex-col gap-1.5"
                >
                  {badge.details ? (
                    <>
                      <div className="flex items-center gap-2 border-b border-white/10 pb-1">
                        <span className="font-bold text-sky-300 text-xs uppercase tracking-wider">{badge.organization}</span>
                        <span className="text-[10px] font-mono text-white bg-[#000080] border border-sky-400/40 px-2 py-0.2 rounded-full font-bold">2 Certs</span>
                      </div>
                      {badge.details.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="font-bold text-sky-400">{item.organization}:</span>
                          <span className="text-white/90">{item.title}</span>
                          {item.year && <span className="text-[11px] font-mono text-white/60">({item.year})</span>}
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-bold ${
                          isTrophy ? 'text-[#FF9933]' : isCert ? 'text-sky-300' : isStar ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {badge.organization}
                      </span>
                      <span className="text-white/90">{badge.title}</span>
                      <span className="text-[11px] font-mono text-white/60">({badge.year})</span>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Circular Badge Button */}
              <motion.button
                type="button"
                onClick={() => openWindow('resume')}
                aria-label={`${badge.organization}: ${badge.title}`}
                title="Click to view in Resume"
                whileHover={{ scale: 1.15, x: 2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all relative focus:outline-none cursor-pointer ${
                  isTrophy
                    ? 'bg-gradient-to-br from-[#FF5722] via-[#FF671F] to-[#FF9933] border border-[#FFB266] text-white shadow-[0_0_20px_rgba(255,103,31,0.6)] hover:brightness-110 active:scale-95'
                    : isCert
                    ? 'bg-gradient-to-br from-white via-slate-50 to-slate-100 border-2 border-white shadow-[0_0_20px_rgba(255,255,255,0.7)] text-[#000080] hover:brightness-105 active:scale-95'
                    : isStar
                    ? 'bg-gradient-to-br from-[#047857] via-[#059669] to-[#10B981] border border-[#6EE7B7] text-white shadow-[0_0_20px_rgba(16,185,129,0.6)] hover:brightness-110 active:scale-95'
                    : 'bg-slate-900/65 hover:bg-slate-900/85 active:scale-95 backdrop-blur-xl border border-white/25 text-white shadow-lg'
                }`}
              >
                <Icon
                  className={`w-4.5 h-4.5 ${
                    isTrophy
                      ? 'text-white fill-white/25 drop-shadow-xs'
                      : isCert
                      ? 'text-[#000080] fill-[#000080]/20 stroke-[2.2] drop-shadow-xs'
                      : isStar
                      ? 'text-white fill-white/25 drop-shadow-xs'
                      : 'text-white'
                  }`}
                />
                <span
                  className={`absolute -top-1 -right-1 text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full shadow-md ${
                    isTrophy
                      ? 'bg-slate-950 text-[#FF9933] border border-[#FF9933]/50'
                      : isCert
                      ? 'bg-[#000080] text-white border border-white font-bold'
                      : isStar
                      ? 'bg-slate-950 text-emerald-400 border border-emerald-500/50'
                      : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {badge.count}
                </span>
              </motion.button>
            </div>
          )
        })}
      </div>
    </aside>
  )
}
