import React, { useState, useRef, useEffect } from 'react'
import { terminalData } from '../../data/terminal'
import { profileData } from '../../data/profile'
import { projectsData } from '../../data/projects'
import { experienceData } from '../../data/experience'
import { skillsData } from '../../data/skills'
import { useOS } from '../../context/OSContext'
import { type ThemeId } from '../../data/system'

interface HistoryEntry {
  command: string
  output: React.ReactNode
}

export const TerminalApp: React.FC = () => {
  const { setTheme } = useOS()
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      command: '',
      output: (
        <div className="space-y-1 mb-2">
          {terminalData.welcomeBanner.map((line, i) => (
            <div key={i} className="text-slate-400">
              {line}
            </div>
          ))}
        </div>
      )
    }
  ])
  const [inputVal, setInputVal] = useState('')
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyPointer, setHistoryPointer] = useState<number>(-1)

  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const executeCommand = (cmdStr: string) => {
    const raw = cmdStr.trim()
    if (!raw) return

    setCommandHistory(prev => [raw, ...prev])
    setHistoryPointer(-1)

    const parts = raw.split(' ')
    const cmd = parts[0].toLowerCase()
    const arg = parts.slice(1).join(' ').toLowerCase()

    let outputNode: React.ReactNode = null

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 py-1">
            <div className="text-emerald-400 font-bold mb-1">AVAILABLE COMMANDS:</div>
            {terminalData.helpCommands.map(hc => (
              <div key={hc.cmd} className="grid grid-cols-12 gap-2 text-xs">
                <span className="col-span-4 text-cyan-300 font-bold">{hc.cmd}</span>
                <span className="col-span-8 text-slate-300">{hc.desc}</span>
              </div>
            ))}
          </div>
        )
        break

      case 'about':
        outputNode = (
          <div className="space-y-1 py-1 text-slate-300">
            <div className="text-cyan-400 font-bold">{profileData.name}</div>
            <div className="text-slate-400">{profileData.title} &bull; {profileData.location}</div>
            <p className="pt-1">{profileData.tagline}</p>
            <div className="text-emerald-400 pt-1">Status: {profileData.status}</div>
          </div>
        )
        break

      case 'projects':
        outputNode = (
          <div className="space-y-2 py-1">
            <div className="text-emerald-400 font-bold">FEATURED REPOSITORIES & SYSTEMS:</div>
            {projectsData.map(p => (
              <div key={p.id} className="text-xs">
                <div className="text-cyan-300 font-bold">
                  {p.title} <span className="text-slate-500">[{p.year}]</span>
                </div>
                <div className="text-slate-300">{p.description}</div>
                <div className="text-amber-400 font-mono text-[11px]">
                  Stack: {p.techStack.join(', ')}
                </div>
              </div>
            ))}
          </div>
        )
        break

      case 'skills':
        outputNode = (
          <div className="space-y-2 py-1">
            <div className="text-emerald-400 font-bold">TECHNICAL MATRIX:</div>
            {skillsData.map(g => (
              <div key={g.category} className="text-xs">
                <div className="text-purple-300 font-bold">{g.category}:</div>
                <div className="text-slate-300">
                  {g.skills.map(s => `${s.name} (${s.experience})`).join(', ')}
                </div>
              </div>
            ))}
          </div>
        )
        break

      case 'experience':
        outputNode = (
          <div className="space-y-2 py-1">
            <div className="text-emerald-400 font-bold">CAREER HISTORY:</div>
            {experienceData.map(e => (
              <div key={e.id} className="text-xs">
                <div className="text-cyan-300 font-bold">
                  {e.role} &mdash; <span className="text-white">{e.company}</span> ({e.period})
                </div>
                <div className="text-slate-400">{e.summary}</div>
              </div>
            ))}
          </div>
        )
        break

      case 'contact':
        outputNode = (
          <div className="space-y-1 py-1 text-xs">
            <div className="text-emerald-400 font-bold">CONTACT DIRECTORY:</div>
            <div>Email: <a href={`mailto:${profileData.email}`} className="text-cyan-300 underline">{profileData.email}</a></div>
            {profileData.socials.map(s => (
              <div key={s.label}>
                {s.label}: <a href={s.url} target="_blank" rel="noreferrer" className="text-cyan-300 underline">{s.username}</a>
              </div>
            ))}
          </div>
        )
        break

      case 'neofetch':
        outputNode = (
          <div className="flex flex-col sm:flex-row gap-6 py-2 text-xs">
            <pre className="text-cyan-400 leading-tight font-mono select-none">
              {terminalData.neofetchInfo.ascii.join('\n')}
            </pre>
            <div className="space-y-1 self-center">
              <div className="text-emerald-400 font-bold">
                {terminalData.promptUser}
              </div>
              <div className="text-slate-600">----------------------------</div>
              {terminalData.neofetchInfo.details.map(d => (
                <div key={d.key} className="flex gap-2">
                  <span className="text-amber-300 font-bold min-w-20">{d.key}:</span>
                  <span className="text-slate-300">{d.val}</span>
                </div>
              ))}
            </div>
          </div>
        )
        break

      case 'theme':
        if (['blue', 'purple', 'green', 'dark'].includes(arg)) {
          setTheme(arg as ThemeId)
          outputNode = (
            <div className="text-emerald-400">
              Successfully changed desktop accent theme to: <strong className="text-white">{arg}</strong>
            </div>
          )
        } else {
          outputNode = (
            <div className="text-amber-400">
              Usage: theme &lt;blue | purple | green | dark&gt;
            </div>
          )
        }
        break

      case 'clear':
        setHistory([])
        setInputVal('')
        return

      case 'date':
        outputNode = <div className="text-slate-300">{new Date().toString()}</div>
        break

      case 'whoami':
        outputNode = <div className="text-cyan-300">guest_recruiter (Visitor Session)</div>
        break

      case 'echo':
        outputNode = <div className="text-slate-300">{parts.slice(1).join(' ')}</div>
        break

      case 'cat':
        if (arg.includes('resume')) {
          outputNode = (
            <div className="text-slate-300 text-xs space-y-1">
              <div className="text-cyan-400 font-bold">{profileData.name} - Full Stack Engineer</div>
              <div>{profileData.tagline}</div>
              <div className="pt-1 text-slate-400">
                Type 'open resume' or view through Finder to download PDF.
              </div>
            </div>
          )
        } else {
          outputNode = <div className="text-red-400">cat: {arg || 'file'}: No such file or directory</div>
        }
        break

      case 'sudo':
        outputNode = (
          <div className="text-rose-400">
            Permission denied: guest is not in the sudoers file. This incident will be reported to Alex! 😉
          </div>
        )
        break

      default:
        outputNode = (
          <div className="text-red-400">
            command not found: {cmd}. Type <span className="text-cyan-300 font-bold">'help'</span> for a list of commands.
          </div>
        )
        break
    }

    setHistory(prev => [...prev, { command: raw, output: outputNode }])
    setInputVal('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const nextPtr = Math.min(historyPointer + 1, commandHistory.length - 1)
        setHistoryPointer(nextPtr)
        setInputVal(commandHistory[nextPtr])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyPointer > 0) {
        const nextPtr = historyPointer - 1
        setHistoryPointer(nextPtr)
        setInputVal(commandHistory[nextPtr])
      } else if (historyPointer === 0) {
        setHistoryPointer(-1)
        setInputVal('')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const val = inputVal.toLowerCase().trim()
      const candidates = ['help', 'about', 'projects', 'skills', 'experience', 'contact', 'neofetch', 'theme', 'clear']
      const match = candidates.find(c => c.startsWith(val))
      if (match) setInputVal(match)
    }
  }

  return (
    <div
      className="flex-1 p-4 bg-slate-950/90 text-slate-200 font-mono text-xs overflow-y-auto select-text min-h-full"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Past commands and outputs */}
      {history.map((item, idx) => (
        <div key={idx} className="mb-2">
          {item.command && (
            <div className="flex items-center space-x-2 text-slate-400 mb-1">
              <span className="text-emerald-400 font-bold">➜</span>
              <span className="text-cyan-400">{terminalData.promptUser}</span>
              <span className="text-purple-400">git:(main)</span>
              <span className="text-slate-100 font-semibold">{item.command}</span>
            </div>
          )}
          <div>{item.output}</div>
        </div>
      ))}

      {/* Active prompt line */}
      <div className="flex items-center space-x-2 text-slate-400">
        <span className="text-emerald-400 font-bold">➜</span>
        <span className="text-cyan-400">{terminalData.promptUser}</span>
        <span className="text-purple-400">git:(main)</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 bg-transparent text-white font-mono outline-none border-none p-0 focus:ring-0"
          aria-label="Terminal Command Input"
        />
      </div>

      <div ref={bottomRef} />
    </div>
  )
}
