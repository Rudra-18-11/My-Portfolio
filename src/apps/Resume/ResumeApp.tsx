import React, { useState } from 'react'
import {
  Download,
  Printer,
  ZoomIn,
  ZoomOut,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Award,
  GraduationCap,
  Code2,
  FolderGit2,
  Star
} from 'lucide-react'
import { resumeData } from '../../data/resume'

export const ResumeApp: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState(100)

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    const textContent = `
================================================================================
${resumeData.name.toUpperCase()}
${resumeData.title}
================================================================================
Location: ${resumeData.location}
Phone:    ${resumeData.phone}
Email:    ${resumeData.email}

PROFESSIONAL SUMMARY
--------------------------------------------------------------------------------
${resumeData.summary}

TECHNICAL SKILLS
--------------------------------------------------------------------------------
${resumeData.technicalSkills
  .map(s => `● ${s.category}: ${s.items.join(', ')}`)
  .join('\n')}

PROJECTS
--------------------------------------------------------------------------------
${resumeData.projects
  .map(
    p => `
● ${p.title} | ${p.technologies}
${p.points.map(pt => `  - ${pt}`).join('\n')}
`
  )
  .join('\n')}

INTERNSHIP EXPERIENCE
--------------------------------------------------------------------------------
${resumeData.experience
  .map(
    exp => `
● ${exp.role} — ${exp.company} (${exp.period})
  Location: ${exp.location}
${exp.points.map(pt => `  - ${pt}`).join('\n')}
`
  )
  .join('\n')}

EDUCATION
--------------------------------------------------------------------------------
${resumeData.education
  .map(edu => `● ${edu.degree} — ${edu.school} (${edu.year}) — ${edu.score}`)
  .join('\n')}

CERTIFICATIONS & TRAINING
--------------------------------------------------------------------------------
${resumeData.certifications
  .map(c => `● ${c.title} — ${c.issuer}`)
  .join('\n')}

ACHIEVEMENTS
--------------------------------------------------------------------------------
${resumeData.achievements
  .map(a => `● ${a}`)
  .join('\n')}
================================================================================
`.trim()

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${resumeData.name.replace(/\s+/g, '_')}_Resume.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col h-full w-full overflow-hidden select-text text-slate-800 bg-slate-900/10 dark:bg-black/40">
      {/* Top Document Toolbar */}
      <div className="h-11 shrink-0 border-b border-white/20 px-4 flex items-center justify-between bg-white/35 dark:bg-black/30 backdrop-blur-md select-none">
        <div className="flex items-center space-x-2">
          {/* Download Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </button>

          {/* Print Button */}
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 text-xs font-medium border border-white/30 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300">
          <button
            type="button"
            onClick={() => setZoomLevel(prev => Math.max(70, prev - 10))}
            aria-label="Zoom out"
            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono text-[11px] w-12 text-center">{zoomLevel}%</span>
          <button
            type="button"
            onClick={() => setZoomLevel(prev => Math.min(130, prev + 10))}
            aria-label="Zoom in"
            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cream Paper Canvas Wrapper */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
        {/* CREAM PAPER PAGE */}
        <div
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center'
          }}
          className="w-full max-w-4xl bg-[#fcf9f2] text-slate-900 p-8 sm:p-12 rounded-xl shadow-2xl border border-[#e6deca] transition-transform duration-150 relative"
        >
          {/* Paper Texture Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-700 via-blue-500 to-indigo-600 rounded-t-xl" />

          {/* Header Section */}
          <div className="border-b border-[#e2d8c0] pb-6 mb-6">
            {/* OVERSIZED BLUE NAME */}
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#1d4ed8] uppercase leading-none">
              {resumeData.name}
            </h1>

            {/* Subtitle / Title */}
            <div className="text-sm sm:text-base font-bold text-slate-800 tracking-wide mt-2">
              {resumeData.title}
            </div>

            {/* Contact / Links Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-3 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                {resumeData.location}
              </span>
              <a
                href={`tel:${resumeData.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-1.5 hover:text-blue-700 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                {resumeData.phone}
              </a>
              <a
                href={`mailto:${resumeData.email}`}
                className="flex items-center gap-1.5 hover:text-blue-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                {resumeData.email}
              </a>
            </div>

            {/* Professional Summary */}
            <div className="mt-4 pt-3.5 border-t border-[#ede5d3]">
              <div className="text-[11px] font-black uppercase tracking-wider text-blue-800 mb-1.5">
                Professional Summary
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {resumeData.summary}
              </p>
            </div>
          </div>

          {/* TWO-COLUMN GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* LEFT COLUMN: PROJECTS & INTERNSHIPS (7 cols) */}
            <div className="md:col-span-7 space-y-7">
              {/* PROJECTS SECTION */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b-2 border-blue-600/30 pb-1.5">
                  <FolderGit2 className="w-4 h-4 text-blue-700" />
                  <h2 className="text-xs font-black tracking-widest uppercase text-blue-800">
                    Projects
                  </h2>
                </div>

                <div className="space-y-5">
                  {resumeData.projects.map((proj, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h3 className="text-[13px] font-bold text-slate-900 leading-snug">
                          {proj.title}
                        </h3>
                      </div>
                      <div className="text-[11px] font-semibold text-blue-700 font-mono">
                        {proj.technologies}
                      </div>
                      <ul className="space-y-1 text-xs text-slate-700 pt-0.5">
                        {proj.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-blue-600 text-xs mt-0.5 shrink-0">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* INTERNSHIP EXPERIENCE SECTION */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b-2 border-blue-600/30 pb-1.5">
                  <Briefcase className="w-4 h-4 text-blue-700" />
                  <h2 className="text-xs font-black tracking-widest uppercase text-blue-800">
                    Internship Experience
                  </h2>
                </div>

                <div className="space-y-5">
                  {resumeData.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug">
                          {exp.role}
                        </h3>
                        <span className="text-[11px] font-mono font-medium text-slate-500 whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-blue-700 flex items-center justify-between">
                        <span>{exp.company}</span>
                        <span className="text-[11px] text-slate-500 font-normal">
                          {exp.location}
                        </span>
                      </div>

                      <ul className="space-y-1 text-xs text-slate-700 pt-0.5">
                        {exp.points.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-blue-600 text-xs mt-0.5 shrink-0">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: SKILLS, EDUCATION, CERTIFICATIONS, ACHIEVEMENTS (5 cols) */}
            <div className="md:col-span-5 space-y-6">
              {/* TECHNICAL SKILLS */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-blue-600/30 pb-1.5">
                  <Code2 className="w-4 h-4 text-blue-700" />
                  <h2 className="text-xs font-black tracking-widest uppercase text-blue-800">
                    Technical Skills
                  </h2>
                </div>

                <div className="space-y-2.5 text-xs">
                  {resumeData.technicalSkills.map((cat, idx) => (
                    <div key={idx} className="bg-white/50 p-2 rounded-lg border border-[#e8dfcd]">
                      <span className="font-bold text-slate-900 block text-[11px] text-blue-900">
                        {cat.category}
                      </span>
                      <p className="text-[11px] text-slate-700 leading-relaxed mt-0.5">
                        {cat.items.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* EDUCATION */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2 border-b-2 border-blue-600/30 pb-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-700" />
                  <h2 className="text-xs font-black tracking-widest uppercase text-blue-800">
                    Education
                  </h2>
                </div>

                <div className="space-y-3">
                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <h3 className="text-xs font-bold text-slate-900 leading-tight">
                        {edu.degree}
                      </h3>
                      <div className="text-xs font-medium text-blue-700">
                        {edu.school}
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-600 font-mono">
                        <span className="font-semibold text-emerald-700">{edu.score}</span>
                        <span>{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CERTIFICATIONS & TRAINING */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2 border-b-2 border-blue-600/30 pb-1.5">
                  <Award className="w-4 h-4 text-blue-700" />
                  <h2 className="text-xs font-black tracking-widest uppercase text-blue-800">
                    Certifications & Training
                  </h2>
                </div>

                <ul className="space-y-1.5 text-xs">
                  {resumeData.certifications.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 leading-snug">
                      <span className="text-blue-600 text-xs mt-0.5 shrink-0">•</span>
                      <div>
                        <span className="font-medium text-slate-900">{cert.title}</span>
                        <span className="text-slate-500 text-[11px]"> &mdash; {cert.issuer}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ACHIEVEMENTS */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2 border-b-2 border-blue-600/30 pb-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <h2 className="text-xs font-black tracking-widest uppercase text-blue-800">
                    Achievements
                  </h2>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700">
                  {resumeData.achievements.map((ach, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-amber-500 text-xs mt-0.5 shrink-0">★</span>
                      <span className="font-medium text-slate-900">{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
