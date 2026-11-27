import React, { useState, useEffect } from 'react';
import { History, Download, Trash2, Search, Play, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Chessboard } from 'react-chessboard';
import { ChessEngine } from '../../services/chess/chessEngine';
import { matchRepository } from '../../services/storage/matchRepository';
import { formatDate, formatResultBadge } from '../../utils/formatters';
import { downloadPgnFile, downloadJsonFile } from '../../services/chess/pgnService';

export function MatchHistoryView() {
  const [matches, setMatches] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterResult, setFilterResult] = useState('all'); // 'all' | '1-0' | '0-1' | '1/2-1/2'
  const [replayMatch, setReplayMatch] = useState(null);
  const [replayStep, setReplayStep] = useState(0);

  const loadMatches = () => {
    setMatches(matchRepository.getAll());
  };

  useEffect(() => {
    loadMatches();
  }, []);

  const handleDelete = (id) => {
    if (confirm('Hapus pertandingan ini dari riwayat?')) {
      matchRepository.delete(id);
      loadMatches();
    }
  };

  const handleClearAll = () => {
    if (confirm('Apakah Anda yakin ingin menghapus SELURUH riwayat pertandingan?')) {
      matchRepository.clearAll();
      loadMatches();
    }
  };

  // Filtered matches
  const filteredMatches = matches.filter(m => {
    const q = searchQuery.toLowerCase();
    const titleMatch = (m.title || '').toLowerCase().includes(q);
    const whiteMatch = (m.whitePlayer?.name || '').toLowerCase().includes(q);
    const blackMatch = (m.blackPlayer?.name || '').toLowerCase().includes(q);
    const textMatch = titleMatch || whiteMatch || blackMatch;

    if (filterResult === 'all') return textMatch;
    return textMatch && m.result === filterResult;
  });

  // Replay helpers
  const handleOpenReplay = (match) => {
    setReplayMatch(match);
    setReplayStep(match.moves ? match.moves.length : 0);
  };

  // Replay board FEN
  const currentReplayFen = React.useMemo(() => {
    if (!replayMatch) return 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    if (replayStep === 0) return replayMatch.initialFen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const move = replayMatch.moves[replayStep - 1];
    return move ? move.fenAfter : replayMatch.initialFen;
  }, [replayMatch, replayStep]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
            <History className="w-6 h-6 text-blue-400" />
            <span>Riwayat Pertandingan</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Seluruh pertandingan tersimpan otomatis di browser LocalStorage. Anda dapat menganalisis ulang atau mengekspor PGN.
          </p>
        </div>

        {matches.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-500/30 text-xs font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Semua Riwayat</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-arena-card border border-arena-border rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari AI atau judul..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs w-full sm:w-auto">
          <span className="text-slate-400">Hasil:</span>
          {['all', '1-0', '0-1', '1/2-1/2'].map((res) => (
            <button
              key={res}
              onClick={() => setFilterResult(res)}
              className={`px-2.5 py-1.5 rounded-lg font-semibold transition-colors ${
                filterResult === res
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {res === 'all' ? 'Semua' : res}
            </button>
          ))}
        </div>
      </div>

      {/* Matches Table / List */}
      <div className="bg-arena-card border border-arena-border rounded-2xl overflow-hidden shadow-xl">
        {filteredMatches.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            Tidak ada riwayat pertandingan yang sesuai kriteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] text-slate-400 uppercase tracking-wider bg-slate-900/80 border-b border-arena-border">
                <tr>
                  <th className="py-3 px-4">Pertandingan</th>
                  <th className="py-3 px-4">White (Putih)</th>
                  <th className="py-3 px-4">Black (Hitam)</th>
                  <th className="py-3 px-4">Hasil</th>
                  <th className="py-3 px-4">Total Langkah</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-sans">
                {filteredMatches.map((m) => {
                  const badge = formatResultBadge(m.result);
                  return (
                    <tr key={m.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-white max-w-xs truncate">
                        {m.title}
                      </td>
                      <td className="py-3.5 px-4 text-slate-200">
                        {m.whitePlayer?.name || 'White AI'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-200">
                        {m.blackPlayer?.name || 'Black AI'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg}`}>
                          {badge.text}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-400 font-mono">
                        {m.moves?.length || 0} moves
                      </td>
                      <td className="py-3.5 px-4 text-slate-400">
                        {formatDate(m.createdAt)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleOpenReplay(m)}
                            className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30"
                            title="Replay Interaktif"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => downloadPgnFile(m)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                            title="Download PGN"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(m.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/60 text-slate-400 hover:text-red-300"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Interactive Replay Modal */}
      {replayMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-arena-card border border-arena-border rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-arena-border bg-slate-900/80">
              <div>
                <h2 className="text-base font-bold text-white">{replayMatch.title}</h2>
                <p className="text-xs text-slate-400">
                  {replayMatch.whitePlayer?.name} (W) vs {replayMatch.blackPlayer?.name} (B) • Skor: {replayMatch.result}
                </p>
              </div>
              <button 
                onClick={() => setReplayMatch(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 overflow-y-auto items-center">
              {/* Chessboard */}
              <div className="md:col-span-7 flex justify-center">
                <div className="w-full max-w-[360px] aspect-square rounded-xl overflow-hidden shadow-2xl border border-slate-700">
                  <Chessboard
                    position={currentReplayFen}
                    arePiecesDraggable={false}
                    customDarkSquareStyle={{ backgroundColor: '#1e293b' }}
                    customLightSquareStyle={{ backgroundColor: '#334155' }}
                    options={{
                      position: currentReplayFen,
                      allowDragging: false,
                      darkSquareStyle: { backgroundColor: '#1e293b' },
                      lightSquareStyle: { backgroundColor: '#334155' }
                    }}
                  />
                </div>
              </div>

              {/* Controls & Move info */}
              <div className="md:col-span-5 space-y-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs text-slate-400">Langkah ke:</span>
                  <div className="text-xl font-bold text-white font-mono">
                    {replayStep} / {replayMatch.moves?.length || 0}
                  </div>
                  {replayStep > 0 && replayMatch.moves[replayStep - 1] && (
                    <div className="space-y-1 pt-2 border-t border-slate-800 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-blue-400">
                          {replayMatch.moves[replayStep - 1].playerName}:
                        </span>
                        <span className="font-mono font-bold text-white">
                          {replayMatch.moves[replayStep - 1].san} ({replayMatch.moves[replayStep - 1].uci})
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 italic">
                        &ldquo;{replayMatch.moves[replayStep - 1].reason}&rdquo;
                      </p>
                    </div>
                  )}
                </div>

                {/* Step navigation */}
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => setReplayStep(0)}
                    disabled={replayStep === 0}
                    className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-300"
                  >
                    ⏮ Awal
                  </button>
                  <button
                    onClick={() => setReplayStep(prev => Math.max(0, prev - 1))}
                    disabled={replayStep === 0}
                    className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-300 flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setReplayStep(prev => Math.min(replayMatch.moves.length, prev + 1))}
                    disabled={replayStep >= (replayMatch.moves?.length || 0)}
                    className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-300 flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setReplayStep(replayMatch.moves?.length || 0)}
                    disabled={replayStep >= (replayMatch.moves?.length || 0)}
                    className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-300"
                  >
                    Akhir ⏭
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
