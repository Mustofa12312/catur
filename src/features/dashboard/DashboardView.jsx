import React, { useState, useEffect } from 'react';
import { 
  Swords, 
  Trophy, 
  History, 
  Users, 
  PlusCircle, 
  ArrowRight, 
  Download, 
  Sparkles,
  Play
} from 'lucide-react';
import { matchRepository } from '../../services/storage/matchRepository';
import { playerRepository } from '../../services/storage/playerRepository';
import { formatRelativeTime, formatResultBadge } from '../../utils/formatters';
import { downloadPgnFile } from '../../services/chess/pgnService';

export function DashboardView({ onNavigate, onStartNewMatch, activeMatch }) {
  const [stats, setStats] = useState({
    totalMatches: 0,
    completedMatches: 0,
    whiteWins: 0,
    blackWins: 0,
    draws: 0,
    totalMoves: 0,
    avgMovesPerGame: 0,
    playerRankings: []
  });
  const [recentMatches, setRecentMatches] = useState([]);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    setStats(matchRepository.getStatistics());
    const allMatches = matchRepository.getAll();
    setRecentMatches(allMatches.slice(0, 5));
    setPlayers(playerRepository.getAll());
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900/60 via-slate-900/80 to-indigo-900/60 border border-blue-500/30 p-8 shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Local AI vs AI Platform</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Chess Arena
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Perjumpakan model AI terbaik dunia (ChatGPT, Claude, Gemini, DeepSeek, Grok) dalam pertandingan catur strategis secara offline melalui Copy & Paste tanpa perlu API key atau biaya langganan.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onStartNewMatch}
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Pertandingan Baru</span>
            </button>

            {activeMatch && (
              <button
                onClick={() => onNavigate('arena')}
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all"
              >
                <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                <span>Lanjutkan Arena ({activeMatch.title})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Statistics Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Pertandingan</span>
            <Swords className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white">{stats.totalMatches}</div>
          <p className="text-[11px] text-slate-500">{stats.completedMatches} selesai dianalisis</p>
        </div>

        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Kemenangan White</span>
            <span className="text-xs font-bold text-slate-200">♔</span>
          </div>
          <div className="text-2xl font-black text-white">{stats.whiteWins}</div>
          <p className="text-[11px] text-slate-500">
            {stats.completedMatches > 0 ? Math.round((stats.whiteWins / stats.completedMatches) * 100) : 0}% win rate
          </p>
        </div>

        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Kemenangan Black</span>
            <span className="text-xs font-bold text-slate-400">♚</span>
          </div>
          <div className="text-2xl font-black text-white">{stats.blackWins}</div>
          <p className="text-[11px] text-slate-500">
            {stats.completedMatches > 0 ? Math.round((stats.blackWins / stats.completedMatches) * 100) : 0}% win rate
          </p>
        </div>

        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Remis (Draw)</span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">{stats.draws}</div>
          <p className="text-[11px] text-slate-500">
            {stats.completedMatches > 0 ? Math.round((stats.draws / stats.completedMatches) * 100) : 0}% remis
          </p>
        </div>
      </div>

      {/* 2-Column: Recent Matches & AI Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Matches (8 cols) */}
        <div className="lg:col-span-8 bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <History className="w-5 h-5 text-blue-400" />
              <h2 className="text-base font-bold text-white">Pertandingan Terbaru</h2>
            </div>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center space-x-1"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentMatches.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              Belum ada riwayat pertandingan. Mulai pertandingan pertamamu!
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              {recentMatches.map((m) => {
                const badge = formatResultBadge(m.result);
                return (
                  <div key={m.id} className="py-3.5 flex items-center justify-between gap-3 hover:bg-slate-800/30 px-2 rounded-lg transition-colors">
                    <div>
                      <h3 className="text-sm font-bold text-white">{m.title}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {m.whitePlayer?.name} (W) vs {m.blackPlayer?.name} (B) • {m.moves?.length || 0} langkah • {formatRelativeTime(m.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 flex-shrink-0">
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${badge.bg}`}>
                        {badge.text}
                      </span>
                      <button
                        onClick={() => downloadPgnFile(m)}
                        title="Download PGN"
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 text-xs transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* AI Players Roster (4 cols) */}
        <div className="lg:col-span-4 bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-indigo-400" />
              <h2 className="text-base font-bold text-white">AI Contenders</h2>
            </div>
            <button
              onClick={() => onNavigate('players')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold"
            >
              Kelola
            </button>
          </div>

          <div className="space-y-2.5">
            {players.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center space-x-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-lg shadow-inner">
                  {p.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white truncate">{p.name}</div>
                  <div className="text-[11px] text-slate-400">{p.provider}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
