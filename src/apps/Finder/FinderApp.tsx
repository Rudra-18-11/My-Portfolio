import React, { useState } from 'react'
import {
  User,
  Briefcase,
  Code2,
  BookOpen,
  Mail,
  ChevronRight,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Download,
  Calendar,
  Sparkles
} from 'lucide-react'
import { profileData } from '../../data/profile'
import { experienceData } from '../../data/experience'
import { skillsData } from '../../data/skills'
import { useOS } from '../../context/OSContext'

type TabType = 'about' | 'experience' | 'skills' | 'philosophy' | 'contact'

export const FinderApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('about')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const { openWindow } = useOS()

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const sidebarItems: { id: TabType; label: string; icon: React.ElementType }[] = [
    { id: 'about', label: 'About Me', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'skills', label: 'Skills & Stack', icon: Code2 },
    { id: 'philosophy', label: 'Philosophy', icon: BookOpen },
    { id: 'contact', label: 'Get in Touch', icon: Mail }
  ]

  return (
    <div className="flex h-full w-full overflow-hidden select-text text-slate-800 dark:text-slate-100">
      {/* Finder Left Sidebar */}
      <aside
        aria-label="Finder Sidebar"
        className="w-48 sm:w-56 shrink-0 border-r border-white/20 bg-white/25 dark:bg-black/20 p-3 flex flex-col justify-between backdrop-blur-md select-none"
      >
        <div>
          <div className="text-[10px] font-mono-label px-2 text-slate-500 dark:text-slate-400 mb-2">
            FAVORITES
          </div>
          <nav className="space-y-0.5">
            {sidebarItems.map(item => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Bottom Quick Card */}
        <div className="p-2.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/20">
          <div className="flex items-center space-x-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono-label text-slate-600 dark:text-slate-400">
              STATUS
            </span>
          </div>
          <p className="text-[11px] font-medium leading-tight text-slate-800 dark:text-slate-200">
            {profileData.status}
          </p>
        </div>
      </aside>

      {/* Finder Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 bg-white/10 dark:bg-transparent">
        {/* TAB: ABOUT ME */}
        {activeTab === 'about' && (
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Header Hero */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-5 rounded-2xl glass-panel border border-white/30 dark:border-white/10">
              <img
                src={profileData.avatar}
                alt={profileData.name}
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="w-24 h-24 rounded-full object-cover object-top border-2 border-white/80 shadow-md bg-white/40 p-0.5 shrink-0"
              />
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 text-[11px] font-medium mb-2">
                  <Sparkles className="w-3 h-3" />
                  <span>{profileData.title}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {profileData.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 flex items-center justify-center sm:justify-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {profileData.location}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 justify-center sm:justify-start">
                  <button
                    type="button"
                    onClick={() => openWindow('resume')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 shadow-sm transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    View Resume
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/60 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-medium border border-white/30 hover:bg-white/80 transition-all"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedEmail ? 'Copied!' : 'Copy Email'}
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {profileData.stats.map(stat => (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-xl glass-panel-subtle text-center border border-white/25"
                >
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-mono-label text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bio Paragraphs */}
            <div className="space-y-3 p-5 rounded-2xl glass-panel border border-white/30 dark:border-white/10 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="text-[11px] font-mono-label text-slate-500 dark:text-slate-400 mb-1">
                BACKGROUND & SUMMARY
              </div>
              <p>{profileData.tagline}</p>
              <p>
                I specialize in high-performance web engineering, distributed systems, and delightful
                interaction design. Over the last 7+ years, I have built real-time streaming architectures,
                high-availability cloud systems, and scalable component systems utilized by hundreds of
                thousands of people globally.
              </p>
              <p>
                Currently focusing on local-first application architectures, WebGL/WebGPU graphics tooling,
                and micro-interaction design that makes digital tools feel alive and physical.
              </p>
            </div>

            {/* Core Interests */}
            <div className="p-4 rounded-xl glass-panel-subtle">
              <div className="text-[10px] font-mono-label text-slate-500 dark:text-slate-400 mb-2">
                AREAS OF FOCUS
              </div>
              <div className="flex flex-wrap gap-1.5">
                {profileData.interests.map(item => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/50 dark:bg-black/20 text-xs font-medium text-slate-800 dark:text-slate-200 border border-white/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: WORK EXPERIENCE */}
        {activeTab === 'experience' && (
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="text-[11px] font-mono-label text-slate-500 dark:text-slate-400 mb-2">
              CAREER TRAJECTORY & ROLES
            </div>
            {experienceData.map(exp => (
              <div
                key={exp.id}
                className="p-5 rounded-2xl glass-panel border border-white/30 dark:border-white/10 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h4>
                    <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {exp.company} &bull; <span className="text-slate-500 dark:text-slate-400 font-normal">{exp.location}</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-200/50 dark:bg-slate-800/50 text-[11px] font-mono-label text-slate-600 dark:text-slate-300 self-start">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {exp.summary}
                </p>

                <div className="space-y-1.5 pt-1">
                  <div className="text-[10px] font-mono-label text-slate-500 dark:text-slate-400">
                    KEY CONTRIBUTIONS
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {exp.technologies.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: SKILLS */}
        {activeTab === 'skills' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-[11px] font-mono-label text-slate-500 dark:text-slate-400 mb-1">
              ENGINEERING COMPETENCY & PROFICIENCY
            </div>
            {skillsData.map(group => (
              <div
                key={group.category}
                className="p-5 rounded-2xl glass-panel border border-white/30 dark:border-white/10 space-y-3"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {group.skills.map(skill => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-white/40 dark:bg-black/20 border border-white/15 space-y-1.5"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono-label text-slate-500">
                          {skill.experience}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: PHILOSOPHY */}
        {activeTab === 'philosophy' && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="p-6 rounded-2xl glass-panel border border-white/30 dark:border-white/10 space-y-4">
              <blockquote className="border-l-4 border-blue-500 pl-4 py-1 italic text-base font-serif text-slate-800 dark:text-slate-200">
                "{profileData.quote.text}"
              </blockquote>
              <div className="text-right text-xs font-mono-label text-slate-500">
                — {profileData.quote.author}
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-white/30 dark:border-white/10 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Core Principles I Code By
              </h4>
              <p>
                <strong>1. Polish Is A Function Of Attention:</strong> The difference between good and
                unforgettable software lies in the friction that was removed. Smooth easing curves,
                thoughtful empty states, and sub-16ms feedback transform a utility into a delight.
              </p>
              <p>
                <strong>2. Modularity & Decoupling:</strong> When UI layers depend strictly on pure data
                contracts and unidirectional flows, refactoring becomes liberating rather than terrifying.
              </p>
              <p>
                <strong>3. Accessibility Is Non-Negotiable:</strong> Accessible software isn't a checklist
                at the end of a sprint—it is built into every semantic tag, keyboard handler, and ARIA label
                from line one.
              </p>
            </div>
          </div>
        )}

        {/* TAB: CONTACT */}
        {activeTab === 'contact' && (
          <div className="max-w-xl mx-auto space-y-4">
            <div className="text-[11px] font-mono-label text-slate-500 dark:text-slate-400 mb-1">
              CONNECT & COLLABORATE
            </div>
            <div className="p-5 rounded-2xl glass-panel border border-white/30 dark:border-white/10 space-y-4 text-center">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Let's Build Something Exceptional
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Whether you're exploring technical leadership, distributed system architecture, or bespoke
                creative engineering, I'd love to connect.
              </p>

              <div className="pt-2 flex flex-col gap-2">
                {profileData.socials.map(social => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-black/30 border border-white/20 hover:bg-blue-600 hover:text-white group transition-all text-xs font-semibold"
                  >
                    <span>{social.label}</span>
                    <span className="flex items-center gap-1.5 text-slate-500 group-hover:text-white text-[11px] font-mono">
                      {social.username}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openWindow('mail')}
                  className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Launch Portfolio Mail Composer
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
