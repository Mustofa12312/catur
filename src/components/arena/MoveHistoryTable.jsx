import React, { useRef, useEffect } from 'react';
import { History, Info } from 'lucide-react';

export function MoveHistoryTable({ moves = [], activeStep = null, onSelectMove = null }) {
  const tableBottomRef = useRef(null);

  // Auto-scroll to latest move when not manually reviewing
  useEffect(() => {
    if (activeStep === null || activeStep === moves.length) {
      tableBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [moves.length, activeStep]);

  // Pair moves into turns (White, Black)
  const pairedMoves = [];
  for (let i = 0; i < moves.length; i += 2) {
    pairedMoves.push({
      turnNumber: Math.floor(i / 2) + 1,
      white: moves[i],
      whiteIndex: i + 1,
      black: moves[i + 1] || null,
      blackIndex: i + 2
    });
  }

  return (
    <div className="bg-arena-card border border-arena-border rounded-xl p-4 space-y-3 shadow-lg flex flex-col h-64">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-arena-border/60 pb-2">
        <div className="flex items-center space-x-2">
          <History className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Riwayat Langkah ({moves.length})
          </h3>
        </div>
        <span className="text-[11px] text-slate-400 font-medium">
          {pairedMoves.length} Turn{pairedMoves.length !== 1 ? 's' : ''} • Klik untuk review
        </span>
      </div>

      {/* Move list */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-1">
        {pairedMoves.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
            <p>Belum ada langkah yang dimainkan.</p>
            <p className="text-[11px] text-slate-600 mt-1">Salin prompt untuk memulai giliran White.</p>
          </div>
        ) : (
          <table className="w-full text-xs">
            <thead className="text-[10px] text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-1 px-2 text-left w-12">#</th>
                <th className="py-1 px-2 text-left">White</th>
                <th className="py-1 px-2 text-left">Black</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 font-mono">
              {pairedMoves.map((pair) => {
                const isWhiteActive = activeStep === pair.whiteIndex;
                const isBlackActive = activeStep === pair.blackIndex;

                return (
                  <tr key={pair.turnNumber} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-1.5 px-2 text-slate-500 text-[11px] font-sans font-semibold">
                      {pair.turnNumber}.
                    </td>
                    <td className="py-1.5 px-2">
                      {pair.white && (
                        <div 
                          onClick={() => onSelectMove && onSelectMove(pair.whiteIndex)}
                          className={`group relative inline-block px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                            isWhiteActive ? 'bg-blue-600/40 text-blue-200 ring-1 ring-blue-500' : 'text-slate-100 hover:text-blue-400'
                          }`}
                        >
                          <span className="font-semibold">
                            {pair.white.san}
                            <span className="text-[10px] text-slate-400 ml-1">({pair.white.uci})</span>
                          </span>
                          {pair.white.reason && (
                            <div className="hidden group-hover:block absolute left-0 bottom-full mb-1 z-30 w-56 p-2 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-sans text-slate-300 shadow-xl pointer-events-none">
                              <span className="font-bold text-blue-400 block mb-0.5">Alasan {pair.white.playerName}:</span>
                              {pair.white.reason}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="py-1.5 px-2">
                      {pair.black && (
                        <div 
                          onClick={() => onSelectMove && onSelectMove(pair.blackIndex)}
                          className={`group relative inline-block px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                            isBlackActive ? 'bg-purple-600/40 text-purple-200 ring-1 ring-purple-500' : 'text-slate-100 hover:text-purple-400'
                          }`}
                        >
                          <span className="font-semibold">
                            {pair.black.san}
                            <span className="text-[10px] text-slate-400 ml-1">({pair.black.uci})</span>
                          </span>
                          {pair.black.reason && (
                            <div className="hidden group-hover:block absolute left-0 bottom-full mb-1 z-30 w-56 p-2 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-sans text-slate-300 shadow-xl pointer-events-none">
                              <span className="font-bold text-purple-400 block mb-0.5">Alasan {pair.black.playerName}:</span>
                              {pair.black.reason}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        <div ref={tableBottomRef} />
      </div>
    </div>
  );
}
