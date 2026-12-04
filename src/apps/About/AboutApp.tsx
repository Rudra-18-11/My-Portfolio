import React, { useRef } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { aboutData } from '../../data/about'

export const AboutApp: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollUp = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: -80, behavior: 'smooth' })
    }
  }

  const scrollDown = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: 80, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative flex h-full w-full bg-white select-text text-slate-800 overflow-hidden font-sans">
      {/* Scrollable About Content */}
      <div
        ref={scrollRef}
        className="flex-1 h-full overflow-y-auto px-6 sm:px-10 py-8 scroll-smooth"
      >
        <div className="max-w-md mx-auto flex flex-col items-center">
          {/* Centered Circular Portrait Photo with hover enlargement (no rotation) */}
          <div className="relative group shrink-0 transition-transform duration-300 cursor-pointer hover:scale-108">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-400/30 to-indigo-500/30 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <img
              src={aboutData.avatar}
              alt={aboutData.name}
              width={128}
              height={128}
              loading="lazy"
              decoding="async"
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover object-top shadow-xl border-2 border-white/90 bg-white/40 p-0.5 mx-auto transition-transform duration-300 group-hover:scale-108"
            />
          </div>

          {/* Developer Name */}
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight text-center mt-4">
            {aboutData.name}
          </h1>

          {/* Subtitle / Role */}
          <p className="text-xs sm:text-[13px] text-slate-500 font-normal tracking-wide text-center mt-1">
            {aboutData.roleAndYear}
          </p>

          {/* Divider */}
          <div className="w-full max-w-[280px] h-px bg-slate-100 my-5" />

          {/* Bio Paragraphs */}
          <div className="space-y-4 text-xs sm:text-[13px] text-slate-700 leading-relaxed text-left w-full">
            {aboutData.bioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Bottom spacing */}
          <div className="h-6" />
        </div>
      </div>

      {/* Retro-modern Scrollbar Track on the right edge */}
      <div className="w-4 shrink-0 border-l border-slate-200/80 bg-slate-100/70 flex flex-col justify-between py-1 items-center select-none">
        <button
          type="button"
          onClick={scrollUp}
          aria-label="Scroll up"
          className="w-3.5 h-3.5 flex items-center justify-center rounded-xs text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ChevronUp className="w-3 h-3" />
        </button>

        {/* Scroll thumb indicator */}
        <div className="w-2.5 flex-1 mx-auto my-1 rounded-sm bg-slate-300/80 hover:bg-slate-400/80 transition-colors cursor-pointer" />

        <button
          type="button"
          onClick={scrollDown}
          aria-label="Scroll down"
          className="w-3.5 h-3.5 flex items-center justify-center rounded-xs text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}
