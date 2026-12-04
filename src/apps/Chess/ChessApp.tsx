import React, { useState, useCallback, useRef } from 'react'
import { Chess, type Square } from 'chess.js'
import { RotateCcw, Undo2 } from 'lucide-react'
import { chessConfig } from '../../data/chess'
import { useOS } from '../../context/OSContext'
import { assetUrl } from '../../utils/assetUrl'

// Piece values for Minimax evaluation
const PIECE_VALUES: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000
}

// Center control position table
const CENTER_BONUS = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 5, 5, 5, 5, 5, 5, 0],
  [0, 5, 15, 20, 20, 15, 5, 0],
  [0, 5, 20, 30, 30, 20, 5, 0],
  [0, 5, 20, 30, 30, 20, 5, 0],
  [0, 5, 15, 20, 20, 15, 5, 0],
  [0, 5, 5, 5, 5, 5, 5, 0],
  [0, 0, 0, 0, 0, 0, 0, 0]
]

export const ChessApp: React.FC = () => {
  const { playSound } = useOS()
  const [game, setGame] = useState(() => new Chess())
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null)
  const [legalMoves, setLegalMoves] = useState<string[]>([])
  const [isAiThinking, setIsAiThinking] = useState(false)
  const [statusMessage, setStatusMessage] = useState(chessConfig.statusMessages.yourMove)
  const [moveHistory, setMoveHistory] = useState<string[]>([])
  const gameRef = useRef(game)
  gameRef.current = game

  // Board evaluation function
  const evaluateBoard = useCallback((g: Chess): number => {
    let score = 0
    const board = g.board()
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = board[r][c]
        if (!piece) continue
        const val = PIECE_VALUES[piece.type] || 0
        const bonus = CENTER_BONUS[r][c]
        if (piece.color === 'b') {
          score += val + bonus
        } else {
          score -= val + bonus
        }
      }
    }
    return score
  }, [])

  // Minimax with Alpha-Beta Pruning (Depth 2-3)
  const minimax = useCallback(
    (
      g: Chess,
      depth: number,
      alpha: number,
      beta: number,
      isMaximizing: boolean
    ): { score: number; bestMove?: any } => {
      if (depth === 0 || g.isGameOver()) {
        return { score: evaluateBoard(g) }
      }

      const moves = g.moves({ verbose: true })
      if (moves.length === 0) {
        return { score: evaluateBoard(g) }
      }

      let bestMove = moves[0]

      if (isMaximizing) {
        let maxScore = -Infinity
        for (const move of moves) {
          g.move(move)
          const evaluation = minimax(g, depth - 1, alpha, beta, false).score
          g.undo()
          if (evaluation > maxScore) {
            maxScore = evaluation
            bestMove = move
          }
          alpha = Math.max(alpha, evaluation)
          if (beta <= alpha) break
        }
        return { score: maxScore, bestMove }
      } else {
        let minScore = Infinity
        for (const move of moves) {
          g.move(move)
          const evaluation = minimax(g, depth - 1, alpha, beta, true).score
          g.undo()
          if (evaluation < minScore) {
            minScore = evaluation
            bestMove = move
          }
          beta = Math.min(beta, evaluation)
          if (beta <= alpha) break
        }
        return { score: minScore, bestMove }
      }
    },
    [evaluateBoard]
  )

  // Update game state and evaluate check/mate
  const updateStatus = useCallback((g: Chess) => {
    if (g.isCheckmate()) {
      setStatusMessage(
        g.turn() === 'w' ? chessConfig.statusMessages.checkmateLoss : chessConfig.statusMessages.checkmateWin
      )
    } else if (g.isDraw()) {
      setStatusMessage(chessConfig.statusMessages.draw)
    } else if (g.inCheck()) {
      setStatusMessage(chessConfig.statusMessages.check)
    } else {
      setStatusMessage(
        g.turn() === 'w' ? chessConfig.statusMessages.yourMove : chessConfig.statusMessages.aiThinking
      )
    }
  }, [])

  // Make AI Move
  const makeAiMove = useCallback(() => {
    setIsAiThinking(true)
    setStatusMessage(chessConfig.statusMessages.aiThinking)

    setTimeout(() => {
      const current = gameRef.current
      if (current.isGameOver() || current.turn() !== 'b') {
        setIsAiThinking(false)
        return
      }

      const result = minimax(current, 3, -Infinity, Infinity, true)
      if (result.bestMove) {
        current.move(result.bestMove)
        playSound('click')
        setGame(new Chess(current.fen()))
        setMoveHistory(current.history())
        updateStatus(current)
      }
      setIsAiThinking(false)
    }, 280)
  }, [minimax, playSound, updateStatus])

  // Handle Square Click
  const handleSquareClick = (square: Square) => {
    if (isAiThinking || game.isGameOver()) return

    const piece = game.get(square)

    // If clicking own White piece
    if (piece && piece.color === 'w') {
      playSound('click')
      setSelectedSquare(square)
      const moves = game.moves({ square, verbose: true })
      setLegalMoves(moves.map(m => m.to))
      return
    }

    // If destination square is a valid legal move
    if (selectedSquare && legalMoves.includes(square)) {
      try {
        const move = game.move({
          from: selectedSquare,
          to: square,
          promotion: 'q'
        })

        if (move) {
          playSound('click')
          const updated = new Chess(game.fen())
          setGame(updated)
          setMoveHistory(updated.history())
          setSelectedSquare(null)
          setLegalMoves([])
          updateStatus(updated)

          // If game continues, trigger AI move
          if (!updated.isGameOver() && updated.turn() === 'b') {
            setTimeout(makeAiMove, 200)
          }
        }
      } catch {
        setSelectedSquare(null)
        setLegalMoves([])
      }
      return
    }

    // Clear selection
    setSelectedSquare(null)
    setLegalMoves([])
  }

  // Reset / New Game
  const handleNewGame = () => {
    playSound('open')
    const fresh = new Chess()
    setGame(fresh)
    setSelectedSquare(null)
    setLegalMoves([])
    setIsAiThinking(false)
    setStatusMessage(chessConfig.statusMessages.yourMove)
    setMoveHistory([])
  }

  // Undo Move
  const handleUndo = () => {
    if (isAiThinking || moveHistory.length < 2) return
    playSound('click')
    game.undo() // undo black
    game.undo() // undo white
    const updated = new Chess(game.fen())
    setGame(updated)
    setMoveHistory(updated.history())
    setSelectedSquare(null)
    setLegalMoves([])
    updateStatus(updated)
  }

  // SVG chess piece lookup (Cburnett standard tournament vectors)
  const getPieceSvg = (type: string, color: string) => {
    return assetUrl(`assets/chess/${color}${type.toUpperCase()}.svg`)
  }

  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1]

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden select-none bg-white/45 dark:bg-slate-900/40 backdrop-blur-md">
      {/* Top Header & Status Bar */}
      <div className="h-12 shrink-0 border-b border-white/20 dark:border-white/10 px-6 flex items-center justify-between bg-white/35 dark:bg-black/25 backdrop-blur-md">
        {/* Status indicator (Required: 'YOUR MOVE' status) */}
        <div className="flex items-center space-x-3">
          <div
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider flex items-center gap-2 shadow-xs ${
              statusMessage === chessConfig.statusMessages.yourMove
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                : statusMessage === chessConfig.statusMessages.aiThinking
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                : 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isAiThinking ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'
              }`}
            />
            <span>{statusMessage}</span>
          </div>

          <span className="text-xs font-mono text-slate-400 hidden sm:inline">
            Turn {Math.floor(moveHistory.length / 2) + 1}
          </span>

          {/* Explicit Team Visual Indicators */}
          <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono">
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/15 text-slate-900 dark:text-white border border-slate-300 dark:border-white/20 font-semibold shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full bg-white border border-slate-700 shadow-xs inline-block" />
              <span>You: White</span>
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900/10 dark:bg-black/40 text-slate-900 dark:text-white border border-black/15 dark:border-white/10 font-semibold shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-white/60 shadow-xs inline-block" />
              <span>AI: Black</span>
            </span>
          </div>
        </div>

        {/* Action Buttons (Required: 'NEW GAME' button) */}
        <div className="flex items-center space-x-2">
          {moveHistory.length >= 2 && (
            <button
              type="button"
              onClick={handleUndo}
              aria-label="Undo last turn"
              className="p-1.5 rounded-lg bg-white/60 dark:bg-white/10 hover:bg-white/80 border border-white/20 text-slate-700 dark:text-slate-300 transition-colors"
            >
              <Undo2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={handleNewGame}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black text-xs font-semibold hover:opacity-90 transition-all shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>NEW GAME</span>
          </button>
        </div>
      </div>

      {/* Main Chess Arena */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center p-4 sm:p-6 gap-6 overflow-y-auto">
        {/* 8x8 Chessboard */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#3c4a3e] bg-[#3c4a3e] p-1.5">
          <div className="grid grid-cols-8 grid-rows-8 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px]">
            {ranks.map((rank, rIdx) =>
              files.map((file, fIdx) => {
                const sq = `${file}${rank}` as Square
                const isLight = (rIdx + fIdx) % 2 === 0
                const piece = game.get(sq)
                const isSelected = selectedSquare === sq
                const isLegalDestination = legalMoves.includes(sq)

                return (
                  <button
                    key={sq}
                    type="button"
                    onClick={() => handleSquareClick(sq)}
                    className={`relative flex items-center justify-center font-serif text-3xl sm:text-4xl select-none transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#bbf7d0]'
                        : isLight
                        ? 'bg-[#f0ece1]'
                        : 'bg-[#5c7a5e]'
                    }`}
                  >
                    {/* Legal Move Dot or Capture Ring (Required by specification) */}
                    {isLegalDestination && (
                      <div
                        className={`absolute z-10 pointer-events-none ${
                          piece
                            ? 'w-full h-full border-4 border-amber-400/90 rounded-sm'
                            : 'w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-600/60 shadow-xs'
                        }`}
                      />
                    )}

                    {/* High-Contrast Vector Chess Piece */}
                    {piece && (
                      <div
                        className={`w-full h-full p-1 sm:p-1.5 flex items-center justify-center transition-transform duration-150 ${
                          isSelected ? 'scale-115' : 'hover:scale-105'
                        }`}
                      >
                        <img
                          src={getPieceSvg(piece.type, piece.color)}
                          alt={`${piece.color === 'w' ? 'White' : 'Black'} ${piece.type}`}
                          width={45}
                          height={45}
                          draggable={false}
                          className={`w-[85%] h-[85%] object-contain pointer-events-none select-none transition-all ${
                            piece.color === 'w'
                              ? 'drop-shadow-[0_2px_3px_rgba(0,0,0,0.55)]'
                              : 'drop-shadow-[0_1px_2px_rgba(255,255,255,0.45)] drop-shadow-[0_3px_5px_rgba(0,0,0,0.85)]'
                          } ${isSelected ? 'drop-shadow-[0_0_10px_rgba(251,191,36,1)]' : ''}`}
                        />
                      </div>
                    )}

                    {/* Rank coordinate (on file 'a') */}
                    {file === 'a' && (
                      <span
                        className={`absolute top-0.5 left-1 text-[9px] font-mono font-semibold pointer-events-none ${
                          isLight ? 'text-[#5c7a5e]' : 'text-[#f0ece1]'
                        }`}
                      >
                        {rank}
                      </span>
                    )}

                    {/* File coordinate (on rank 1) */}
                    {rank === 1 && (
                      <span
                        className={`absolute bottom-0.5 right-1 text-[9px] font-mono font-semibold pointer-events-none ${
                          isLight ? 'text-[#5c7a5e]' : 'text-[#f0ece1]'
                        }`}
                      >
                        {file}
                      </span>
                    )}
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Game Stats & Move History Panel */}
        <div className="w-full md:w-64 flex flex-col justify-between h-[320px] sm:h-[420px] rounded-2xl glass-panel border border-white/25 p-4 text-xs space-y-3">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-white/20">
              <span className="font-mono text-[10px] tracking-wider uppercase text-slate-500 font-bold">
                GAME OVERVIEW
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 font-mono text-[10px]">
                Minimax (Depth 3)
              </span>
            </div>

            <div className="py-2.5 space-y-2">
              <div className="flex justify-between items-center text-xs p-2 rounded-xl bg-white/70 dark:bg-white/10 border border-slate-200 dark:border-white/20 shadow-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-white border-2 border-slate-700 shadow-xs inline-block shrink-0" />
                  <span>White Team (You)</span>
                </span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10">
                  Player
                </span>
              </div>
              <div className="flex justify-between items-center text-xs p-2 rounded-xl bg-slate-900/10 dark:bg-black/30 border border-slate-800/20 shadow-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-300 shadow-xs inline-block shrink-0" />
                  <span>Black Team (AI)</span>
                </span>
                <span className="font-mono font-bold text-slate-600 dark:text-slate-400 text-[11px] px-2 py-0.5 rounded-md bg-slate-500/10">
                  Opponent
                </span>
              </div>
            </div>
          </div>

          {/* Move History Log */}
          <div className="flex-1 overflow-y-auto space-y-1 bg-white/30 dark:bg-black/20 rounded-xl p-2.5 font-mono text-[11px]">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest pb-1 border-b border-white/10">
              Move History
            </div>
            {moveHistory.length === 0 ? (
              <p className="text-slate-400 italic text-[10px] pt-1">No moves yet. Make your opening move!</p>
            ) : (
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-slate-700 dark:text-slate-300">
                {moveHistory.map((m, i) => (
                  <div key={i}>
                    {i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ` : ''}
                    <span className="font-bold">{m}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-[10px] font-mono text-slate-400 pt-1 text-center">
            Click any piece to reveal legal paths.
          </div>
        </div>
      </div>
    </div>
  )
}
