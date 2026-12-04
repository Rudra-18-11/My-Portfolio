import React, { useState } from 'react'
import {
  BookOpen,
  Star,
  X
} from 'lucide-react'
import { booksData, type BookItem } from '../../data/books'
import { useOS } from '../../context/OSContext'

export const BooksApp: React.FC = () => {
  const { playSound } = useOS()
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null)

  const categories = ['All', 'Design', 'Systems', 'Philosophy', 'Favorites']

  const filteredBooks = booksData.filter(b => {
    if (activeCategory === 'All') return true
    if (activeCategory === 'Favorites') return b.status === 'Favorite'
    return b.category === activeCategory
  })

  const handleBookClick = (book: BookItem) => {
    playSound('click')
    setSelectedBook(book)
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden select-text text-slate-800 dark:text-slate-100 bg-white/45 dark:bg-slate-900/40 backdrop-blur-md">
      {/* Top Filter Bar */}
      <div className="h-12 shrink-0 border-b border-white/20 dark:border-white/10 px-6 flex items-center justify-between bg-white/30 dark:bg-black/20 backdrop-blur-md select-none">
        {/* Category Filter Chips */}
        <div className="flex items-center space-x-1.5 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playSound('click')
                setActiveCategory(cat)
              }}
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

        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden sm:flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{filteredBooks.length} VOLUMES</span>
        </div>
      </div>

      {/* Main Bookshelf Grid */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map(book => (
            <div
              key={book.id}
              onClick={() => handleBookClick(book)}
              className="group cursor-pointer rounded-2xl glass-panel border border-white/30 dark:border-white/10 p-5 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all duration-200 relative overflow-hidden"
            >
              {/* Top Cover Visual Mockup */}
              <div>
                <div
                  style={{ background: book.coverGradient }}
                  className="w-full h-48 rounded-xl p-4 flex flex-col justify-between shadow-inner relative overflow-hidden text-white"
                >
                  {/* Subtle Book Spine Bevel on left */}
                  <div className="absolute top-0 bottom-0 left-0 w-3 bg-white/15 border-r border-white/10" />

                  {/* Category & Status */}
                  <div className="flex justify-between items-start pl-2">
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-mono uppercase tracking-wider">
                      {book.category}
                    </span>
                    {book.status === 'Currently Reading' ? (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    ) : null}
                  </div>

                  {/* Title & Author on Cover */}
                  <div className="pl-2 space-y-1">
                    <h3 className="text-sm font-bold leading-snug drop-shadow-md line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-[11px] text-white/80 font-medium">
                      {book.author}
                    </p>
                  </div>
                </div>

                {/* Star Rating & Year */}
                <div className="flex items-center justify-between pt-3 pb-1">
                  <div className="flex items-center text-amber-500 text-xs">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < book.rating ? 'fill-current' : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {book.year}
                  </span>
                </div>

                {/* Quote snippet */}
                <p className="text-xs text-slate-600 dark:text-slate-300 italic line-clamp-3 leading-relaxed mt-1">
                  "{book.quote}"
                </p>
              </div>

              {/* Status Badge */}
              <div className="pt-3 mt-3 border-t border-white/20 dark:border-white/10 flex items-center justify-between text-[11px]">
                <span
                  className={`font-semibold ${
                    book.status === 'Currently Reading'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {book.status}
                </span>
                <span className="text-blue-600 dark:text-blue-400 group-hover:underline">
                  View Notes &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Book Detail Modal / Drawer if opened */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 space-y-5 animate-in fade-in zoom-in-95 duration-150"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-blue-600 font-bold">
                  {selectedBook.category} &bull; {selectedBook.year}
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {selectedBook.title}
                </h2>
                <p className="text-xs text-slate-500 font-medium">{selectedBook.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Key Quote Callout */}
            <blockquote className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border-l-4 border-blue-600 italic text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              "{selectedBook.quote}"
            </blockquote>

            {/* Summary */}
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Summary & Key Themes
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedBook.summary}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/10 text-xs">
              <span className="font-semibold text-slate-500">Status: {selectedBook.status}</span>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
