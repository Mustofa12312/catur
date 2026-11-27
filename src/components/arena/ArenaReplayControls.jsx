import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipBack, 
  SkipForward, 
  ChevronLeft, 
  ChevronRight, 
  FastForward,
  Radio,
  Sparkles,
  Info
} from 'lucide-react';
import { sounds } from '../../utils/sound';

export function ArenaReplayControls({
  moves = [],
  currentStep,
  onStepChange,
  isLive = true,
  onJumpToLive,
  isGameOver = false
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1200); // ms per move
  const timerRef = useRef(null);

  const totalMoves = moves.length;
  const currentMove = currentStep > 0 && currentStep <= totalMoves ? moves[currentStep - 1] : null;

  // Handle auto-play loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        onStepChange(prev => {
          if (prev >= totalMoves) {
            setIsPlaying(false);
            return totalMoves;
          }
          sounds.playMove();
          return prev + 1;
        });
      }, playbackSpeed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, totalMoves, playbackSpeed, onStepChange]);

  const handleTogglePlay = () => {
    if (currentStep >= totalMoves) {
      onStepChange(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(prev => !prev);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    onStepChange(prev => Math.max(0, prev - 1));
    sounds.playMove();
  };

  const handleNext = () => {
    setIsPlaying(false);
    onStepChange(prev => Math.min(totalMoves, prev + 1));
    sounds.playMove();
  };

  const handleFirst = () => {
    setIsPlaying(false);
    onStepChange(0);
  };

  const handleLast = () => {
    setIsPlaying(false);
    onStepChange(totalMoves);
  };

  if (totalMoves === 0) return null;

  return (
    <div className="w-full max-w-[560px] mx-auto bg-slate-900/90 border border-blue-500/30 rounded-2xl p-4 shadow-xl space-y-3.5 backdrop-blur-md animate-fadeIn">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Interactive Game Review / Replay</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {!isLive && (
            <button
              onClick={onJumpToLive}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold shadow-md shadow-emerald-600/30 flex items-center space-x-1 transition-all"
            >
              <Radio className="w-3 h-3 text-white animate-pulse" />
              <span>Kembali ke Posisi Live</span>
            </button>
          )}

          <div className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
            {currentStep} / {totalMoves} Langkah
          </div>
        </div>
      </div>

      {/* Scrubbing Slider */}
      <div className="space-y-1">
        <input
          type="range"
          min="0"
          max={totalMoves}
          value={currentStep}
          onChange={(e) => {
            setIsPlaying(false);
            onStepChange(parseInt(e.target.value, 10));
          }}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>0 (Mulai)</span>
          <span>{totalMoves} (Selesai)</span>
        </div>
      </div>

      {/* Controller Buttons */}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
        {/* Navigation Controls */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={handleFirst}
            disabled={currentStep === 0}
            title="Ke Langkah Pertama"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            title="Langkah Sebelumnya"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleTogglePlay}
            title={isPlaying ? 'Jeda Putar Otomatis' : 'Putar Otomatis Seluruh Langkah'}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all active:scale-95"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>{currentStep >= totalMoves ? 'Putar Ulang' : 'Putar'}</span>
              </>
            )}
          </button>

          <button
            onClick={handleNext}
            disabled={currentStep >= totalMoves}
            title="Langkah Selanjutnya"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleLast}
            disabled={currentStep >= totalMoves}
            title="Ke Langkah Terakhir"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center space-x-1">
          {[
            { label: '0.8x', val: 1600 },
            { label: '1x', val: 1200 },
            { label: '2x', val: 600 }
          ].map(s => (
            <button
              key={s.label}
              onClick={() => setPlaybackSpeed(s.val)}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                playbackSpeed === s.val
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Current Move Details Card */}
      {currentMove ? (
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                currentMove.color === 'w' ? 'bg-slate-200 text-slate-900' : 'bg-slate-800 text-white border border-slate-700'
              }`}>
                {currentMove.color === 'w' ? 'White' : 'Black'}
              </span>
              <span className="text-xs font-bold text-white">
                {currentMove.playerName}
              </span>
            </div>
            <span className="text-xs font-mono font-black text-blue-400">
              {currentMove.san} <span className="text-slate-500 font-normal">({currentMove.uci})</span>
            </span>
          </div>

          {currentMove.reason && (
            <p className="text-[11px] text-slate-300 italic bg-slate-900/60 p-2 rounded-lg border border-slate-800/70">
              &ldquo;{currentMove.reason}&rdquo;
            </p>
          )}
        </div>
      ) : (
        <div className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 text-center text-xs text-slate-400">
          Posisi awal papan sebelum langkah dimulai.
        </div>
      )}
    </div>
  );
}
