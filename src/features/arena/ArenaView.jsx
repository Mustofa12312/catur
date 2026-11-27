import React, { useState, useMemo } from 'react';
import { ChessboardView } from '../../components/chess/ChessboardView';
import { PromptSection } from '../../components/arena/PromptSection';
import { MoveInputSection } from '../../components/arena/MoveInputSection';
import { MoveHistoryTable } from '../../components/arena/MoveHistoryTable';
import { MatchControls } from '../../components/arena/MatchControls';
import { ArenaReplayControls } from '../../components/arena/ArenaReplayControls';
import { Trophy, Swords, PlusCircle, AlertCircle, PlayCircle, UserCheck, Sparkles, Radio } from 'lucide-react';

export function ArenaView({
  gameState,
  settings,
  onOpenNewMatchModal
}) {
  const {
    match,
    engine,
    fen,
    moves,
    lastMove,
    isPaused,
    gameStatus,
    captured,
    boardOrientation,
    turn,
    turnColor,
    activePlayer,
    legalMovesUci,
    legalMovesSan,
    makeMove,
    undoLastMove,
    resign,
    declareDraw,
    restartMatch,
    togglePause,
    toggleOrientation
  } = gameState;

  // Replay Step state (null = live game position, 0..moves.length = reviewing specific step)
  const [replayStep, setReplayStep] = useState(null);

  // Determine if this is a Human vs AI match
  const isHumanMatch = match?.matchMode === 'human_vs_ai';
  const isHumanTurn = isHumanMatch && (match?.humanColor === turn);

  // Display values for board (either live or during replay)
  const isReviewing = replayStep !== null && replayStep < moves.length;

  const { displayFen, displayLastMove, displayTurn } = useMemo(() => {
    if (replayStep === null || replayStep === moves.length) {
      return {
        displayFen: fen,
        displayLastMove: lastMove,
        displayTurn: turn
      };
    }

    if (replayStep === 0) {
      return {
        displayFen: match?.initialFen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        displayLastMove: null,
        displayTurn: 'w'
      };
    }

    const stepMove = moves[replayStep - 1];
    return {
      displayFen: stepMove ? stepMove.fenAfter : fen,
      displayLastMove: stepMove ? { from: stepMove.uci.slice(0, 2), to: stepMove.uci.slice(2, 4) } : null,
      displayTurn: stepMove ? (stepMove.color === 'w' ? 'b' : 'w') : turn
    };
  }, [replayStep, moves, fen, lastMove, turn, match]);

  // Handle Drag & Drop move from board
  const handlePieceDrop = ({ sourceSquare, targetSquare, piece }) => {
    if (isReviewing || isPaused || gameStatus.isOver) return false;

    const uci = `${sourceSquare}${targetSquare}`;
    const isPawn = typeof piece === 'string' && piece.toLowerCase().includes('p');
    const isPromoRank = targetSquare[1] === '8' || targetSquare[1] === '1';
    const fullMove = (isPawn && isPromoRank) ? `${uci}q` : uci;

    try {
      makeMove(fullMove, isHumanTurn ? 'Langkah manual pemain (Human).' : 'Langkah dari papan interaktif.');
      setReplayStep(null);
      return true;
    } catch {
      return false;
    }
  };

  // If no match has been started yet
  if (!match) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 mx-auto flex items-center justify-center">
          <Swords className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Arena Pertandingan Catur AI</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Belum ada pertandingan aktif. Pilih dua AI (seperti ChatGPT, Gemini, Claude, atau DeepSeek) atau mainkan Anda sendiri melawan AI!
          </p>
        </div>
        <button
          onClick={onOpenNewMatchModal}
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold shadow-lg shadow-blue-500/25 active:scale-95 transition-all text-sm"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Mulai Pertandingan Baru</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Game Over Banner with Replay Button */}
      {gameStatus.isOver && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/60 via-indigo-900/60 to-purple-900/60 border border-blue-500/40 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Pertandingan Selesai • Skor: {gameStatus.result}
                </span>
                <span className="font-extrabold text-base">
                  {gameStatus.winner === 'Draw' ? 'Pertandingan Remis!' : `Kemenangan untuk ${gameStatus.winner}!`}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {gameStatus.reason}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            {/* Prominent Replay Button requested by user */}
            <button
              onClick={() => setReplayStep(0)}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
            >
              <PlayCircle className="w-4 h-4 fill-white" />
              <span>Putar Ulang Pertandingan</span>
            </button>

            <button
              onClick={restartMatch}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors"
            >
              Rematch
            </button>

            <button
              onClick={onOpenNewMatchModal}
              className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/30 transition-colors"
            >
              Pertandingan Baru
            </button>
          </div>
        </div>
      )}

      {/* Review Mode Banner */}
      {isReviewing && (
        <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-500/50 text-blue-200 text-xs flex items-center justify-between shadow-md animate-fadeIn">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>
              Anda sedang meninjau langkah ke-<strong>{replayStep}</strong> dari <strong>{moves.length}</strong> langkah.
            </span>
          </div>
          <button
            onClick={() => setReplayStep(null)}
            className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all"
          >
            Lompat ke Posisi Terkini (Live)
          </button>
        </div>
      )}

      {/* Paused Banner */}
      {isPaused && !gameStatus.isOver && (
        <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-200 text-xs flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            <span>Pertandingan sedang dijeda (Paused).</span>
          </div>
          <button
            onClick={togglePause}
            className="px-3 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs"
          >
            Lanjutkan
          </button>
        </div>
      )}

      {/* Main Arena 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Chessboard, Controls & Replay Controller (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          <ChessboardView
            fen={displayFen}
            boardOrientation={boardOrientation}
            lastMove={displayLastMove}
            isCheck={gameStatus.inCheck && !isReviewing}
            turn={displayTurn}
            whitePlayer={match.whitePlayer}
            blackPlayer={match.blackPlayer}
            captured={captured}
            theme={settings?.boardTheme || 'dark-slate'}
            interactive={isHumanTurn || !isReviewing}
            onPieceDrop={handlePieceDrop}
            moves={moves}
            legalMoves={engine.getLegalMoves()}
          />

          {/* Interactive Replay Controller Component */}
          {moves.length > 0 && (
            <ArenaReplayControls
              moves={moves}
              currentStep={replayStep ?? moves.length}
              onStepChange={setReplayStep}
              isLive={replayStep === null || replayStep === moves.length}
              onJumpToLive={() => setReplayStep(null)}
              isGameOver={gameStatus.isOver}
            />
          )}

          <MatchControls
            match={match}
            isPaused={isPaused}
            onTogglePause={togglePause}
            onUndo={undoLastMove}
            onResign={resign}
            onDraw={declareDraw}
            onRestart={restartMatch}
            onFlipBoard={toggleOrientation}
            boardOrientation={boardOrientation}
            isGameOver={gameStatus.isOver}
            movesCount={moves.length}
          />
        </div>

        {/* Right Column: AI Communication & History (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Match Title & Mode Indicator */}
          <div className="bg-arena-card border border-arena-border rounded-xl p-3.5 flex items-center justify-between shadow-md">
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-sm font-bold text-white truncate max-w-[220px] sm:max-w-xs">
                  {match.title}
                </h2>
                {isHumanMatch && (
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center space-x-1">
                    <UserCheck className="w-3 h-3" />
                    <span>Human Mode</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Langkah ke-{Math.floor(moves.length / 2) + 1} • {turnColor} ({activePlayer?.name})
              </p>
            </div>
            <div className="text-right">
              <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${
                gameStatus.isOver 
                  ? 'bg-slate-800 text-slate-300' 
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}>
                {gameStatus.isOver ? 'Selesai' : 'Aktif'}
              </span>
            </div>
          </div>

          {/* Human Turn Notification Banner */}
          {isHumanTurn && !gameStatus.isOver && !isPaused && (
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/40 text-blue-200 text-xs flex items-center space-x-2 animate-pulse">
              <Sparkles className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>
                <strong>Giliran Anda!</strong> Tarik bidak di papan untuk melangkah, atau ketik langkah di kolom input.
              </span>
            </div>
          )}

          {/* AI Prompt Generator (shown when it's AI's turn or in AI vs AI mode) */}
          {!gameStatus.isOver && (
            <PromptSection
              match={match}
              turn={turn}
              turnColor={turnColor}
              activePlayer={activePlayer}
              fen={fen}
              legalMovesUci={legalMovesUci}
              legalMovesSan={legalMovesSan}
              moveNumber={Math.floor(moves.length / 2) + 1}
              promptTemplateKey={settings?.selectedPromptTemplate || 'standard'}
              customPromptTemplate={settings?.customPromptTemplate || ''}
            />
          )}

          {/* Hybrid Move Input Section */}
          <MoveInputSection
            engine={engine}
            onApplyMove={(moveCode, reason) => {
              makeMove(moveCode, reason);
              setReplayStep(null);
            }}
            isGameOver={gameStatus.isOver}
            isPaused={isPaused}
            legalMovesUci={legalMovesUci}
            legalMovesSan={legalMovesSan}
            turnColor={turnColor}
            activePlayer={activePlayer}
          />

          {/* Move History Table with Click-to-Inspect */}
          <MoveHistoryTable 
            moves={moves} 
            activeStep={replayStep}
            onSelectMove={(step) => setReplayStep(step)}
          />
        </div>
      </div>
    </div>
  );
}
