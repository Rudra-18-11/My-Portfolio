export interface ChessConfig {
  title: string
  subtitle: string
  playerColor: 'w' | 'b'
  aiDepth: number
  statusMessages: {
    yourMove: string
    aiThinking: string
    check: string
    checkmateWin: string
    checkmateLoss: string
    draw: string
  }
}

export const chessConfig: ChessConfig = {
  title: "Philosophy & Principles — Chess Engine",
  subtitle: "MiniMax AI (Depth 3) • You play as White",
  playerColor: 'w',
  aiDepth: 3,
  statusMessages: {
    yourMove: "YOUR MOVE",
    aiThinking: "AI THINKING...",
    check: "CHECK!",
    checkmateWin: "CHECKMATE! YOU WIN!",
    checkmateLoss: "CHECKMATE! AI WINS",
    draw: "DRAW / STALEMATE"
  }
}
