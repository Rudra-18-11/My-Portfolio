import React, { useState, useEffect, useRef } from 'react'
import {
  Search,
  Folder,
  LayoutGrid,
  Terminal,
  FileSpreadsheet,
  FileText,
  Music,
  Mail,
  Settings,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import { useOS } from '../context/OSContext'
import { appsConfig } from '../data/system'
import { projectsData } from '../data/projects'
import { skillsData } from '../data/skills'
import { notesData } from '../data/notes'

const appIcons: Record<string, React.ElementType> = {
  finder: Folder,
  projects: LayoutGrid,
  terminal: Terminal,
  resume: FileSpreadsheet,
  notes: FileText,
  music: Music,
  mail: Mail,
  settings: Settings
}

export const Spotlight: React.FC = () => {
  const {
    isSpotlightOpen,
    setIsSpotlightOpen,
    openWindow,
    setIsLocked,
    setTheme
  } = useOS()

  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isSpotlightOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isSpotlightOpen])

  // Aggregate results based on query
  const trimmed = query.trim().toLowerCase()

  const matchedApps = appsConfig
    .filter(a => a.name.toLowerCase().includes(trimmed) || a.title.toLowerCase().includes(trimmed))
    .slice(0, 4)

  const matchedProjects = projectsData
    .filter(
      p =>
        p.title.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.techStack.some(t => t.toLowerCase().includes(trimmed))
    )
    .slice(0, 3)

  const allSkills = skillsData.flatMap(g => g.skills)
  const matchedSkills = allSkills
    .filter(s => s.name.toLowerCase().includes(trimmed))
    .slice(0, 3)

  const matchedNotes = notesData
    .filter(n => n.title.toLowerCase().includes(trimmed) || n.preview.toLowerCase().includes(trimmed))
    .slice(0, 2)

  // Quick actions
  const matchedActions = [
    { id: 'act-lock', label: 'Lock Screen', icon: Sparkles, run: () => setIsLocked(true) },
    { id: 'act-dark', label: 'Switch to Dark Mode', icon: Sparkles, run: () => setTheme('dark') },
    { id: 'act-blue', label: 'Switch to Sky Blue Theme', icon: Sparkles, run: () => setTheme('blue') }
  ].filter(a => a.label.toLowerCase().includes(trimmed))

  const totalResults = [
    ...matchedApps.map(a => ({ type: 'app' as const, item: a })),
    ...matchedProjects.map(p => ({ type: 'project' as const, item: p })),
    ...matchedSkills.map(s => ({ type: 'skill' as const, item: s })),
    ...matchedNotes.map(n => ({ type: 'note' as const, item: n })),
    ...matchedActions.map(act => ({ type: 'action' as const, item: act }))
  ]

  const handleSelect = (result: (typeof totalResults)[0]) => {
    setIsSpotlightOpen(false)
    if (result.type === 'app') {
      openWindow(result.item.id)
    } else if (result.type === 'project') {
      openWindow('projects')
    } else if (result.type === 'skill') {
      openWindow('finder')
    } else if (result.type === 'note') {
      openWindow('notes')
    } else if (result.type === 'action') {
      result.item.run()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (prev + 1) % Math.max(1, totalResults.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (prev - 1 + totalResults.length) % Math.max(1, totalResults.length))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (totalResults[selectedIndex]) {
        handleSelect(totalResults[selectedIndex])
      }
    } else if (e.key === 'Escape') {
      setIsSpotlightOpen(false)
    }
  }

  if (!isSpotlightOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-28 bg-black/25 backdrop-blur-sm"
      onClick={() => setIsSpotlightOpen(false)}
    >
      <div
        role="dialog"
        aria-label="Spotlight Search"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl glass-panel shadow-2xl border border-white/40 dark:border-white/10 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/20 bg-white/40 dark:bg-black/30">
          <Search className="w-5 h-5 text-slate-500 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Spotlight Search (apps, projects, skills, notes...)"
            className="w-full bg-transparent text-base font-normal text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <span className="text-[10px] font-mono-label px-2 py-0.5 rounded bg-slate-200/60 dark:bg-slate-700/60 text-slate-500">
            ESC TO EXIT
          </span>
        </div>

        {/* Search Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {totalResults.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              No matching applications or portfolio items found.
            </div>
          ) : (
            totalResults.map((result, idx) => {
              const isSelected = selectedIndex === idx
              if (result.type === 'app') {
                const Icon = appIcons[result.item.id] || Folder
                return (
                  <button
                    key={`app-${result.item.id}`}
                    type="button"
                    onClick={() => handleSelect(result)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-white/60 dark:bg-slate-800 p-1.5 flex items-center justify-center">
                        <Icon className="w-full h-full text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{result.item.name}</div>
                        <div className="text-xs opacity-70">{result.item.title}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono-label opacity-70">APPLICATION</span>
                  </button>
                )
              }

              if (result.type === 'project') {
                return (
                  <button
                    key={`project-${result.item.id}`}
                    type="button"
                    onClick={() => handleSelect(result)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-500 p-1.5 flex items-center justify-center font-bold text-xs">
                        PRJ
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{result.item.title}</div>
                        <div className="text-xs opacity-70">{result.item.subtitle}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono-label opacity-70">PROJECT</span>
                  </button>
                )
              }

              if (result.type === 'skill') {
                return (
                  <button
                    key={`skill-${result.item.name}`}
                    type="button"
                    onClick={() => handleSelect(result)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-600 p-1.5 flex items-center justify-center font-bold text-xs">
                        SKL
                      </div>
                      <div className="text-sm font-semibold">{result.item.name}</div>
                    </div>
                    <span className="text-[10px] font-mono-label opacity-70">
                      {result.item.experience} EXP
                    </span>
                  </button>
                )
              }

              if (result.type === 'note') {
                return (
                  <button
                    key={`note-${result.item.id}`}
                    type="button"
                    onClick={() => handleSelect(result)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-600 p-1.5 flex items-center justify-center font-bold text-xs">
                        NOTE
                      </div>
                      <div className="text-sm font-semibold">{result.item.title}</div>
                    </div>
                    <span className="text-[10px] font-mono-label opacity-70">{result.item.date}</span>
                  </button>
                )
              }

              if (result.type === 'action') {
                return (
                  <button
                    key={result.item.id}
                    type="button"
                    onClick={() => handleSelect(result)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-600 p-1.5 flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="text-sm font-semibold">{result.item.label}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-60" />
                  </button>
                )
              }

              return null
            })
          )}
        </div>
      </div>
    </div>
  )
}
