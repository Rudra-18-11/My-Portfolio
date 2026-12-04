import React, { useState } from 'react'
import {
  Lock,
  Unlock,
  ExternalLink,
  AlertCircle,
  Sparkles,
  Info
} from 'lucide-react'
import { projectsData } from '../../data/projects'
import { useOS } from '../../context/OSContext'

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

export const ProjectsApp: React.FC = () => {
  const { playSound, closeWindow } = useOS()
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const [hasError, setHasError] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string>('All')

  // Password from env var with friendly fallback
  const validPasswords = ['design2026', 'rudra', 'portfolio', (import.meta.env.VITE_CASE_PASSWORD || '').toLowerCase()].filter(Boolean)

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault()
    const input = passwordInput.trim().toLowerCase()
    if (!input || validPasswords.includes(input)) {
      playSound('open')
      setIsUnlocked(true)
      setHasError(false)
    } else {
      playSound('click')
      setHasError(true)
    }
  }

  const handleCancel = () => {
    playSound('close')
    setPasswordInput('')
    setHasError(false)
    closeWindow('projects')
  }

  const categories = ['All', 'Fullstack', 'Systems', 'Frontend']

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory)

  // =========================================================================
  // 1. LOCKED GATE MODAL (Matching Screenshot 1)
  // =========================================================================
  if (!isUnlocked) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 select-none bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl">
        {/* Centered Modal Card matching Screenshot 1 */}
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200/80 dark:border-white/10 text-center space-y-5 animate-in fade-in zoom-in-95 duration-200">
          {/* Black Rounded Square with Lock Icon */}
          <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-6 h-6 stroke-[2.5]" />
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Projects &bull; Case Studies
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter password or click Unlock to view all projects.
            </p>
          </div>

          {/* Explanation Text & Email Link */}
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm mx-auto">
            Featured academic and enterprise project work. Feel free to explore or reach out directly at{' '}
            <a
              href="mailto:rbbehera0487@gmail.com"
              className="text-slate-900 dark:text-white font-semibold underline underline-offset-3 hover:text-blue-600 transition-colors"
            >
              rbbehera0487@gmail.com
            </a>
          </p>

          {/* Password Form */}
          <form onSubmit={handleUnlock} className="space-y-4 pt-1">
            <div>
              <input
                type="password"
                placeholder="Password"
                value={passwordInput}
                onChange={e => {
                  setPasswordInput(e.target.value)
                  if (hasError) setHasError(false)
                }}
                autoFocus
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 placeholder:text-slate-400 focus:outline-none transition-all ${
                  hasError
                    ? 'border-red-500 ring-2 ring-red-400/20'
                    : 'border-slate-300 dark:border-slate-700 focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/10'
                }`}
              />

              {/* Red Error Message (Required by specification) */}
              {hasError && (
                <div className="flex items-center justify-center gap-1.5 text-xs text-red-600 font-medium mt-2">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Incorrect password. Try again.</span>
                </div>
              )}
            </div>

            {/* Cancel & Unlock Buttons matching Screenshot 1 */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleCancel}
                className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black text-xs font-semibold hover:opacity-90 shadow-md transition-all cursor-pointer"
              >
                Unlock
              </button>
            </div>
          </form>

          {/* Light Gate Security Disclaimer Note (Required by specification) */}
          <div className="pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-mono">
            <Info className="w-3 h-3 shrink-0" />
            <span>Note: Client-side light gate for NDA preview, not cryptographic security.</span>
          </div>
        </div>
      </div>
    )
  }

  // =========================================================================
  // 2. UNLOCKED CASE STUDY CARDS GRID
  // =========================================================================
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden select-text bg-white/40 dark:bg-slate-900/40 backdrop-blur-md">
      {/* Top Filter & Toolbar */}
      <div className="h-12 shrink-0 border-b border-white/20 dark:border-white/10 px-6 flex items-center justify-between bg-white/35 dark:bg-black/25 backdrop-blur-md select-none">
        {/* Category Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white/50 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-white/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lock Again Button */}
        <button
          type="button"
          onClick={() => {
            playSound('close')
            setIsUnlocked(false)
            setPasswordInput('')
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-white/10 hover:bg-white/80 border border-white/20 transition-colors"
        >
          <Unlock className="w-3.5 h-3.5 text-emerald-500" />
          <span>Lock Archive</span>
        </button>
      </div>

      {/* Case Studies Grid */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="rounded-2xl glass-panel border border-white/30 dark:border-white/10 overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-300 group"
            >
              <div>
                {/* Visual Header / Cover banner */}
                <div className="h-44 w-full bg-gradient-to-br from-blue-600/20 via-indigo-600/10 to-transparent p-5 flex flex-col justify-between relative overflow-hidden border-b border-white/10">
                  <div className="flex justify-between items-start z-10">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-mono font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <div className="z-10">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="absolute right-4 bottom-2 opacity-10 text-slate-900 dark:text-white pointer-events-none">
                    <Sparkles className="w-32 h-32" />
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-4">
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono tracking-wider uppercase text-slate-500 dark:text-slate-400 font-semibold">
                      KEY DELIVERABLES
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-blue-500 mt-0.5 font-bold">&bull;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map(tech => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-slate-900/5 dark:bg-white/10 text-slate-700 dark:text-slate-300 text-[10px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 border-t border-white/15 bg-white/20 dark:bg-black/10 flex items-center justify-between text-xs">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>View Case Study</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
