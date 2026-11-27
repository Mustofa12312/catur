import React, { useState } from 'react';
import { 
  Pause, 
  Play, 
  RotateCcw, 
  Flag, 
  Scale, 
  RefreshCw, 
  Download, 
  ArrowUpDown,
  FileJson
} from 'lucide-react';
import { downloadPgnFile, downloadJsonFile } from '../../services/chess/pgnService';

export function MatchControls({
  match,
  isPaused,
  onTogglePause,
  onUndo,
  onResign,
  onDraw,
  onRestart,
  onFlipBoard,
  boardOrientation,
  isGameOver = false,
  movesCount = 0
}) {
  const [showResignConfirm, setShowResignConfirm] = useState(false);

  return (
    <div className="w-full max-w-[560px] mx-auto bg-arena-card border border-arena-border/70 rounded-xl p-3 shadow-lg flex flex-wrap items-center justify-between gap-2">
      {/* Play/Pause & Undo */}
      <div className="flex items-center space-x-1.5">
        <button
          onClick={onTogglePause}
          disabled={isGameOver}
          title={isPaused ? 'Lanjutkan Pertandingan' : 'Jeda Pertandingan'}
          className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
            isPaused
              ? 'bg-amber-600 hover:bg-amber-500 text-white'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700'
          }`}
        >
          {isPaused ? <Play className="w-3.5 h-3.5 fill-white" /> : <Pause className="w-3.5 h-3.5" />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>

        <button
          onClick={onUndo}
          disabled={movesCount === 0 || isGameOver}
          title="Batalkan langkah terakhir"
          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 hover:text-white border border-slate-700 text-xs transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Undo</span>
        </button>

        <button
          onClick={onFlipBoard}
          title="Putar Orientasi Papan"
          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs transition-colors"
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
          <span className="capitalize">{boardOrientation}</span>
        </button>
      </div>

      {/* Resign, Draw, Restart */}
      <div className="flex items-center space-x-1.5">
        {!isGameOver && (
          <>
            {showResignConfirm ? (
              <div className="flex items-center space-x-1 bg-red-950/80 border border-red-500/50 p-1 rounded-lg">
                <button
                  onClick={() => { onResign('White'); setShowResignConfirm(false); }}
                  className="px-2 py-0.5 rounded text-[11px] bg-red-600 hover:bg-red-500 text-white font-semibold"
                >
                  White Menyerah
                </button>
                <button
                  onClick={() => { onResign('Black'); setShowResignConfirm(false); }}
                  className="px-2 py-0.5 rounded text-[11px] bg-purple-600 hover:bg-purple-500 text-white font-semibold"
                >
                  Black Menyerah
                </button>
                <button
                  onClick={() => setShowResignConfirm(false)}
                  className="px-1.5 py-0.5 rounded text-[11px] text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowResignConfirm(true)}
                title="Pemain Menyerah"
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-red-900/60 text-slate-300 hover:text-red-300 border border-slate-700 text-xs transition-colors"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Resign</span>
              </button>
            )}

            <button
              onClick={() => onDraw('Kesepakatan Kedua Pemain')}
              title="Ajukan Remis (Draw)"
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-900/60 text-slate-300 hover:text-amber-300 border border-slate-700 text-xs transition-colors"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Draw</span>
            </button>
          </>
        )}

        <button
          onClick={onRestart}
          title="Mulai Ulang Pertandingan Ini"
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 text-xs transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        {/* Export buttons */}
        <button
          onClick={() => downloadPgnFile(match)}
          title="Ekspor format PGN"
          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 text-xs font-semibold transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>PGN</span>
        </button>

        <button
          onClick={() => downloadJsonFile(match, `${match?.title || 'match'}.json`)}
          title="Ekspor format JSON"
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 text-xs transition-colors"
        >
          <FileJson className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
