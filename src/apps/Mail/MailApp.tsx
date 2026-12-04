import React, { useState } from 'react'
import { Send, Check, Mail, Copy } from 'lucide-react'
import { profileData } from '../../data/profile'

export const MailApp: React.FC = () => {
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim() || !senderEmail.trim()) return

    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setIsSent(true)
    }, 1200)
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const handleOpenClient = () => {
    const mailto = `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject || 'Hello Rudra'
    )}&body=${encodeURIComponent(
      `From: ${senderName} (${senderEmail})\n\n${message}`
    )}`
    window.open(mailto, '_blank')
  }

  return (
    <div className="flex flex-col h-full w-full overflow-hidden select-text text-slate-800 dark:text-slate-100">
      {/* Top Mail Toolbar */}
      <div className="h-11 shrink-0 border-b border-white/20 px-4 flex items-center justify-between bg-white/25 dark:bg-black/20 backdrop-blur-md select-none">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/60 dark:bg-white/10 hover:bg-white/80 text-xs font-medium border border-white/30 transition-colors"
          >
            {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedEmail ? 'Copied' : 'Copy Address'}</span>
          </button>
          <button
            type="button"
            onClick={handleOpenClient}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/60 dark:bg-white/10 hover:bg-white/80 text-xs font-medium border border-white/30 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Open Default Mail App</span>
          </button>
        </div>
      </div>

      {/* Main Mail Form Body */}
      {isSent ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shadow-lg">
            <Check className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Message Sent Successfully!
          </h3>
          <p className="text-xs text-slate-500 max-w-sm">
            Thank you for reaching out, {senderName || 'friend'}. Rudra typically responds within
            24 hours.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsSent(false)
              setMessage('')
              setSubject('')
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSend} className="flex-1 flex flex-col p-4 sm:p-6 space-y-3 overflow-y-auto">
          {/* To Field */}
          <div className="flex items-center border-b border-white/20 pb-2">
            <span className="text-xs font-mono-label text-slate-400 w-16">TO:</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400">
              {profileData.email}
            </span>
          </div>

          {/* From / Your Email */}
          <div className="flex items-center border-b border-white/20 pb-2">
            <label htmlFor="user-email" className="text-xs font-mono-label text-slate-400 w-16">
              FROM:
            </label>
            <input
              id="user-email"
              type="email"
              required
              value={senderEmail}
              onChange={e => setSenderEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="flex-1 bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {/* Name */}
          <div className="flex items-center border-b border-white/20 pb-2">
            <label htmlFor="user-name" className="text-xs font-mono-label text-slate-400 w-16">
              NAME:
            </label>
            <input
              id="user-name"
              type="text"
              value={senderName}
              onChange={e => setSenderName(e.target.value)}
              placeholder="Jane Doe"
              className="flex-1 bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {/* Subject */}
          <div className="flex items-center border-b border-white/20 pb-2">
            <label htmlFor="user-subject" className="text-xs font-mono-label text-slate-400 w-16">
              SUBJECT:
            </label>
            <input
              id="user-subject"
              type="text"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="Collaboration / Project inquiry"
              className="flex-1 bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {/* Message Area */}
          <div className="flex-1 flex flex-col pt-1">
            <textarea
              required
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Write your note or project inquiry here..."
              className="w-full flex-1 min-h-[160px] bg-transparent resize-none text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none leading-relaxed p-1"
            />
          </div>

          {/* Send Action */}
          <div className="flex justify-end pt-2 border-t border-white/20">
            <button
              type="submit"
              disabled={isSending}
              className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSending ? 'Sending Dispatch...' : 'Send Message'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
