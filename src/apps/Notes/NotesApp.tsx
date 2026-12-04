import React, { useState } from 'react'
import {
  Search,
  Calendar,
  Folder,
  FileText,
  Copy,
  Check
} from 'lucide-react'
import { notesData } from '../../data/notes'
import { useOS } from '../../context/OSContext'

export const NotesApp: React.FC = () => {
  const { playSound } = useOS()
  const [selectedNoteId, setSelectedNoteId] = useState<string>(notesData[0].id)
  const [searchQuery, setSearchQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const filteredNotes = notesData.filter(
    n =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.preview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.folder.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const activeNote = notesData.find(n => n.id === selectedNoteId) || notesData[0]

  const handleSelectNote = (id: string) => {
    playSound('click')
    setSelectedNoteId(id)
  }

  const handleCopy = () => {
    playSound('click')
    navigator.clipboard.writeText(activeNote.content.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex h-full w-full overflow-hidden select-text text-slate-800 dark:text-slate-100 bg-white/50 dark:bg-slate-900/40 backdrop-blur-md">
      {/* 1. Left Sidebar: Notes List */}
      <aside
        aria-label="Notes List"
        className="w-64 sm:w-72 shrink-0 border-r border-white/20 dark:border-white/10 flex flex-col bg-white/30 dark:bg-black/25 backdrop-blur-md select-none"
      >
        {/* Search header */}
        <div className="p-3 border-b border-white/20 dark:border-white/10">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/60 dark:bg-white/10 border border-white/30 dark:border-white/10 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Notes Items List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {filteredNotes.map(note => {
            const isSelected = note.id === activeNote.id

            return (
              <button
                key={note.id}
                type="button"
                onClick={() => handleSelectNote(note.id)}
                className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'hover:bg-white/40 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`font-mono text-[10px] tracking-widest uppercase font-semibold ${
                      isSelected ? 'text-blue-100' : 'text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    {note.noteNumber}
                  </span>
                  <span
                    className={`text-[10px] font-mono ${
                      isSelected ? 'text-white/70' : 'text-slate-400'
                    }`}
                  >
                    {note.date}
                  </span>
                </div>

                <h4
                  className={`text-xs font-bold truncate ${
                    isSelected ? 'text-white' : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {note.title}
                </h4>

                <p
                  className={`text-[11px] line-clamp-2 mt-1 leading-relaxed ${
                    isSelected ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {note.preview}
                </p>
              </button>
            )
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-white/20 dark:border-white/10 text-[10px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <span>{notesData.length} NOTES TOTAL</span>
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" /> MARKDOWN
          </span>
        </div>
      </aside>

      {/* 2. Right Pane: Note Reader with Mono Note Number */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-white/40 dark:bg-black/20">
        {/* Top Note Action Bar */}
        <div className="h-11 shrink-0 border-b border-white/20 dark:border-white/10 px-6 flex items-center justify-between bg-white/30 dark:bg-black/20 backdrop-blur-md select-none">
          {/* Mono Note Label (Required by specification) */}
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold tracking-widest px-2.5 py-0.5 rounded-md bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              {activeNote.noteNumber}
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-mono hidden sm:inline">
              &bull;
            </span>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 hidden sm:flex items-center gap-1.5">
              <Folder className="w-3.5 h-3.5 text-slate-400" />
              {activeNote.folder}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-3">
            <span className="text-[11px] font-mono text-slate-400 hidden sm:flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {activeNote.updatedAt}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 text-xs font-medium border border-white/20 transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Rendered Note Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10">
          <article className="max-w-2xl mx-auto space-y-4">
            {activeNote.content.map((line, idx) => {
              if (line.startsWith('# ')) {
                return (
                  <h1
                    key={idx}
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800"
                  >
                    {line.replace('# ', '')}
                  </h1>
                )
              }
              if (line.startsWith('### ')) {
                return (
                  <h3
                    key={idx}
                    className="text-base sm:text-lg font-bold text-slate-900 dark:text-white pt-3"
                  >
                    {line.replace('### ', '')}
                  </h3>
                )
              }
              if (line.startsWith('- ')) {
                return (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed pl-2">
                    <span className="text-blue-500 font-bold">&bull;</span>
                    <span>{line.replace('- ', '')}</span>
                  </div>
                )
              }
              if (/^\d+\.\s/.test(line)) {
                return (
                  <div key={idx} className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed pl-2">
                    {line}
                  </div>
                )
              }
              if (line.trim() === '') {
                return <div key={idx} className="h-1" />
              }
              return (
                <p
                  key={idx}
                  className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal"
                >
                  {line}
                </p>
              )
            })}
          </article>
        </div>
      </main>
    </div>
  )
}
