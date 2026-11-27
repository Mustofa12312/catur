import React, { useMemo, useState } from 'react';
import { Chessboard } from 'react-chessboard';
import { BookOpen, Sparkles, Box, Layers } from 'lucide-react';
import { detectOpening } from '../../services/chess/openingService';
import { evaluatePosition } from '../../services/chess/evaluationService';
import { EvaluationBar } from './EvaluationBar';
import { pieces3D, Defs3D } from './pieces3D';

const BOARD_THEMES = {
  'dark-slate': {
    name: 'Dark Slate',
    dark: '#1e293b',
    light: '#334155'
  },
  'classic-green': {
    name: 'Classic Green',
    dark: '#769656',
    light: '#eeeed2'
  },
  'wood': {
    name: 'Warm Wood',
    dark: '#b58863',
    light: '#f0d9b5'
  },
  'ocean-blue': {
    name: 'Ocean Blue',
    dark: '#1e40af',
    light: '#93c5fd'
  }
};

const PIECE_SYMBOLS = {
  p: '♟',
  n: '♞',
  b: '♝',
  r: '♜',
  q: '♛',
  k: '♚'
};

const PIECE_VALUES = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9
};

export function ChessboardView({
  fen,
  boardOrientation = 'white',
  lastMove = null,
  isCheck = false,
  turn = 'w',
  whitePlayer,
  blackPlayer,
  captured = { whiteCaptured: [], blackCaptured: [] },
  theme = 'dark-slate',
  onPieceDrop = null,
  interactive = false,
  moves = [],
  legalMoves = [] // array of { from, to, uci, san }
}) {
  const currentTheme = BOARD_THEMES[theme] || BOARD_THEMES['dark-slate'];
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [is3D, setIs3D] = useState(true); // Default to 3D mode!

  // Detect Opening name dynamically from moves
  const opening = useMemo(() => {
    return detectOpening(moves);
  }, [moves]);

  // Position evaluation
  const evaluation = useMemo(() => {
    return evaluatePosition(fen);
  }, [fen]);

  // Calculate material difference
  const { whiteAdvantage, blackAdvantage } = useMemo(() => {
    const whiteScore = (captured.whiteCaptured || []).reduce((acc, p) => acc + (PIECE_VALUES[p] || 0), 0);
    const blackScore = (captured.blackCaptured || []).reduce((acc, p) => acc + (PIECE_VALUES[p] || 0), 0);
    return {
      whiteAdvantage: whiteScore > blackScore ? `+${whiteScore - blackScore}` : null,
      blackAdvantage: blackScore > whiteScore ? `+${blackScore - whiteScore}` : null
    };
  }, [captured]);

  // Find King square for check highlight
  const checkSquare = useMemo(() => {
    if (!isCheck || !fen) return null;
    const rows = fen.split(' ')[0].split('/');
    const targetKing = turn === 'w' ? 'K' : 'k';
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

    for (let r = 0; r < 8; r++) {
      let f = 0;
      for (const char of rows[r]) {
        if (/\d/.test(char)) {
          f += parseInt(char, 10);
        } else {
          if (char === targetKing) {
            return `${files[f]}${8 - r}`;
          }
          f++;
        }
      }
    }
    return null;
  }, [isCheck, fen, turn]);

  // Highlight squares: last move, check, selected piece, and legal destination dots
  const customSquareStyles = useMemo(() => {
    const styles = {};

    // Last move highlight
    if (lastMove && lastMove.from && lastMove.to) {
      styles[lastMove.from] = {
        backgroundColor: 'rgba(250, 204, 21, 0.35)',
        boxShadow: 'inset 0 0 4px rgba(250, 204, 21, 0.8)'
      };
      styles[lastMove.to] = {
        backgroundColor: 'rgba(250, 204, 21, 0.45)',
        boxShadow: 'inset 0 0 4px rgba(250, 204, 21, 0.8)'
      };
    }

    // Check highlight
    if (checkSquare) {
      styles[checkSquare] = {
        background: 'radial-gradient(circle, rgba(239, 68, 68, 0.85) 0%, rgba(220, 38, 38, 0.3) 70%, transparent 100%)',
        borderRadius: '50%'
      };
    }

    // Selected square highlight & legal destination dots
    if (selectedSquare) {
      styles[selectedSquare] = {
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        boxShadow: 'inset 0 0 6px rgba(59, 130, 246, 0.9)'
      };

      // Destination legal move dots
      const targets = legalMoves.filter(m => m.from === selectedSquare);
      targets.forEach(t => {
        styles[t.to] = {
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.8) 22%, transparent 24%)',
          borderRadius: '50%',
          cursor: 'pointer'
        };
      });
    }

    return styles;
  }, [lastMove, checkSquare, selectedSquare, legalMoves]);

  // Handle square click for move hints or move execution
  const handleSquareClick = (squareData) => {
    if (!interactive) return;

    const square = typeof squareData === 'string' ? squareData : squareData?.square;
    if (!square) return;

    if (selectedSquare) {
      // Check if clicked square is a legal destination
      const matchMove = legalMoves.find(m => m.from === selectedSquare && m.to === square);
      if (matchMove && onPieceDrop) {
        onPieceDrop({ sourceSquare: selectedSquare, targetSquare: square });
        setSelectedSquare(null);
        return;
      }
    }

    // Otherwise select piece if square has legal moves originating from it
    const hasMoves = legalMoves.some(m => m.from === square);
    if (hasMoves) {
      setSelectedSquare(square);
    } else {
      setSelectedSquare(null);
    }
  };

  const handleDrop = (arg) => {
    if (!onPieceDrop) return false;
    let sourceSquare = arg.sourceSquare || arg[0];
    let targetSquare = arg.targetSquare || arg[1];
    setSelectedSquare(null);
    return onPieceDrop({ sourceSquare, targetSquare, piece: arg.piece });
  };

  const topPlayer = boardOrientation === 'white' ? blackPlayer : whitePlayer;
  const bottomPlayer = boardOrientation === 'white' ? whitePlayer : blackPlayer;
  const topColor = boardOrientation === 'white' ? 'b' : 'w';
  const bottomColor = boardOrientation === 'white' ? 'w' : 'b';

  const topCaptured = boardOrientation === 'white' ? captured.blackCaptured : captured.whiteCaptured;
  const bottomCaptured = boardOrientation === 'white' ? captured.whiteCaptured : captured.blackCaptured;
  const topAdvantage = boardOrientation === 'white' ? blackAdvantage : whiteAdvantage;
  const bottomAdvantage = boardOrientation === 'white' ? whiteAdvantage : blackAdvantage;

  return (
    <div className="flex flex-col items-center w-full max-w-[580px] mx-auto select-none space-y-2">
      {/* 3D Global SVG Definitions */}
      <Defs3D />

      {/* Opening & 2D/3D Toggle Header */}
      <div className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
        {/* Opening Info */}
        <div className="flex items-center space-x-2 truncate">
          <BookOpen className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span className="font-bold text-amber-300 font-mono text-[11px] px-1.5 py-0.2 rounded bg-amber-500/10 border border-amber-500/20">
            {opening.eco}
          </span>
          <span className="text-slate-200 font-semibold truncate text-[11px]">
            {opening.name}
          </span>
        </div>

        {/* 2D / 3D Switch Pill */}
        <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
          <div className="flex items-center space-x-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
            <button
              onClick={() => setIs3D(false)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center space-x-1 transition-all ${
                !is3D ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>2D</span>
            </button>
            <button
              onClick={() => setIs3D(true)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center space-x-1 transition-all ${
                is3D ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Box className="w-3 h-3" />
              <span>3D</span>
            </button>
          </div>

          <div className="flex items-center space-x-1 text-[11px] text-slate-400 font-mono">
            <span>Eval:</span>
            <span className={`font-bold ${evaluation.score > 0 ? 'text-blue-400' : evaluation.score < 0 ? 'text-purple-400' : 'text-slate-300'}`}>
              {evaluation.label}
            </span>
          </div>
        </div>
      </div>

      {/* Main Board Container with Evaluation Bar */}
      <div className="w-full flex items-stretch gap-2.5">
        {/* Vertical Evaluation Bar */}
        <div className="w-5 flex-shrink-0">
          <EvaluationBar evaluation={evaluation} orientation={boardOrientation} />
        </div>

        {/* Board & Player Cards Column with 3D Perspective Stage */}
        <div className="flex-1 flex flex-col items-center" style={{ perspective: is3D ? '1100px' : 'none' }}>
          {/* Top Player Card */}
          <div className={`w-full p-2.5 rounded-t-xl border border-arena-border/60 transition-all flex items-center justify-between ${
            turn === topColor 
              ? 'bg-slate-800/90 border-blue-500/50 shadow-md shadow-blue-500/10' 
              : 'bg-arena-card/80'
          }`}>
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg bg-slate-900 border border-slate-700/80 shadow-inner">
                {topPlayer?.avatar || (topColor === 'w' ? '♔' : '♚')}
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-xs sm:text-sm text-slate-100">{topPlayer?.name || (topColor === 'w' ? 'White AI' : 'Black AI')}</span>
                  <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded-full uppercase tracking-wider ${
                    topColor === 'w' 
                      ? 'bg-slate-200 text-slate-900 font-bold' 
                      : 'bg-slate-950 text-slate-300 border border-slate-700'
                  }`}>
                    {topColor === 'w' ? 'White' : 'Black'}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="text-[11px] text-slate-400">{topPlayer?.provider || 'AI Engine'}</span>
                  {/* Captured piece icons */}
                  <div className="flex items-center space-x-0.5 text-xs text-slate-300 font-mono">
                    {(topCaptured || []).map((p, idx) => (
                      <span key={idx}>{PIECE_SYMBOLS[p] || p}</span>
                    ))}
                    {topAdvantage && (
                      <span className="text-[10px] font-bold text-emerald-400 ml-1">{topAdvantage}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {turn === topColor && (
              <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 text-[11px] font-semibold animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                <span>Turn</span>
              </div>
            )}
          </div>

          {/* Chess Board Container (with 3D perspective transform when is3D is true) */}
          <div 
            className={`w-full aspect-square relative border-x border-arena-border/80 bg-slate-950 transition-all duration-500 ease-out ${
              is3D
                ? 'rounded-xl overflow-visible my-1'
                : 'rounded-none overflow-hidden shadow-2xl'
            }`}
            style={is3D ? {
              transform: 'rotateX(20deg) scale(0.97)',
              transformOrigin: 'center bottom',
              boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.95), 0 12px 0 #1e293b, 0 20px 0 #0f172a, inset 0 2px 4px rgba(255, 255, 255, 0.15)',
              borderRadius: '10px'
            } : {}}
          >
            <Chessboard
              options={{
                position: fen,
                boardOrientation: boardOrientation,
                darkSquareStyle: { backgroundColor: currentTheme.dark },
                lightSquareStyle: { backgroundColor: currentTheme.light },
                squareStyles: customSquareStyles,
                allowDragging: interactive,
                onPieceDrop: handleDrop,
                onSquareClick: handleSquareClick,
                pieces: is3D ? pieces3D : undefined,
                animationDurationInMs: 250
              }}
            />
          </div>

          {/* Bottom Player Card */}
          <div className={`w-full p-2.5 rounded-b-xl border border-arena-border/60 transition-all flex items-center justify-between ${
            turn === bottomColor 
              ? 'bg-slate-800/90 border-blue-500/50 shadow-md shadow-blue-500/10' 
              : 'bg-arena-card/80'
          }`}>
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg bg-slate-900 border border-slate-700/80 shadow-inner">
                {bottomPlayer?.avatar || (bottomColor === 'w' ? '♔' : '♚')}
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-xs sm:text-sm text-slate-100">{bottomPlayer?.name || (bottomColor === 'w' ? 'White AI' : 'Black AI')}</span>
                  <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded-full uppercase tracking-wider ${
                    bottomColor === 'w' 
                      ? 'bg-slate-200 text-slate-900 font-bold' 
                      : 'bg-slate-950 text-slate-300 border border-slate-700'
                  }`}>
                    {bottomColor === 'w' ? 'White' : 'Black'}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="text-[11px] text-slate-400">{bottomPlayer?.provider || 'AI Engine'}</span>
                  {/* Captured piece icons */}
                  <div className="flex items-center space-x-0.5 text-xs text-slate-300 font-mono">
                    {(bottomCaptured || []).map((p, idx) => (
                      <span key={idx}>{PIECE_SYMBOLS[p] || p}</span>
                    ))}
                    {bottomAdvantage && (
                      <span className="text-[10px] font-bold text-emerald-400 ml-1">{bottomAdvantage}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {turn === bottomColor && (
              <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 text-[11px] font-semibold animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                <span>Turn</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
