import React, { useState, useEffect } from 'react';
import { BarChart3, Trophy, Swords, PieChart, TrendingUp, Award } from 'lucide-react';
import { matchRepository } from '../../services/storage/matchRepository';

export function StatisticsView() {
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

  useEffect(() => {
    setStats(matchRepository.getStatistics());
  }, []);

  const whiteWinRate = stats.completedMatches > 0 
    ? Math.round((stats.whiteWins / stats.completedMatches) * 100) 
    : 0;
  const blackWinRate = stats.completedMatches > 0 
    ? Math.round((stats.blackWins / stats.completedMatches) * 100) 
    : 0;
  const drawRate = stats.completedMatches > 0 
    ? Math.round((stats.draws / stats.completedMatches) * 100) 
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-blue-400" />
          <span>Statistik & Analisis AI</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Performa dan perbandingan tingkat kemenangan (win rate) antar berbagai AI catur di arena lokal Anda.
        </p>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Pertandingan</span>
          <div className="text-2xl font-black text-white">{stats.totalMatches}</div>
          <p className="text-[11px] text-slate-500">{stats.completedMatches} pertandingan selesai</p>
        </div>

        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Rata-rata Langkah / Game</span>
          <div className="text-2xl font-black text-white">{stats.avgMovesPerGame}</div>
          <p className="text-[11px] text-slate-500">Total {stats.totalMoves} gerakan tercatat</p>
        </div>

        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Keuntungan Putih (White Win %)</span>
          <div className="text-2xl font-black text-blue-400">{whiteWinRate}%</div>
          <p className="text-[11px] text-slate-500">{stats.whiteWins} kemenangan White</p>
        </div>

        <div className="bg-arena-card border border-arena-border rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Keuntungan Hitam (Black Win %)</span>
          <div className="text-2xl font-black text-purple-400">{blackWinRate}%</div>
          <p className="text-[11px] text-slate-500">{stats.blackWins} kemenangan Black</p>
        </div>
      </div>

      {/* Color Outcome Distribution Bar */}
      <div className="bg-arena-card border border-arena-border rounded-2xl p-6 space-y-3">
        <h2 className="text-sm font-bold text-white flex items-center space-x-2">
          <PieChart className="w-4 h-4 text-emerald-400" />
          <span>Distribusi Hasil Pertandingan</span>
        </h2>
        {stats.completedMatches === 0 ? (
          <p className="text-xs text-slate-500 py-3">Belum ada pertandingan yang selesai untuk dikalkulasi.</p>
        ) : (
          <div className="space-y-2">
            <div className="w-full h-4 rounded-full overflow-hidden flex bg-slate-900 border border-slate-700">
              <div 
                style={{ width: `${whiteWinRate}%` }} 
                className="bg-blue-500 h-full transition-all"
                title={`White: ${whiteWinRate}%`}
              />
              <div 
                style={{ width: `${drawRate}%` }} 
                className="bg-amber-500 h-full transition-all"
                title={`Draw: ${drawRate}%`}
              />
              <div 
                style={{ width: `${blackWinRate}%` }} 
                className="bg-purple-600 h-full transition-all"
                title={`Black: ${blackWinRate}%`}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span>White: {whiteWinRate}% ({stats.whiteWins})</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>Remis: {drawRate}% ({stats.draws})</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                <span>Black: {blackWinRate}% ({stats.blackWins})</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* AI Leaderboard / Ranking Table */}
      <div className="bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-400" />
          <h2 className="text-base font-bold text-white">AI Contenders Leaderboard</h2>
        </div>

        {stats.playerRankings.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            Belum ada data pertandingan untuk menghitung peringkat AI.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] text-slate-400 uppercase tracking-wider bg-slate-900/60 border-b border-arena-border">
                <tr>
                  <th className="py-3 px-4 w-12">Rank</th>
                  <th className="py-3 px-4">Nama AI</th>
                  <th className="py-3 px-4 text-center">Main</th>
                  <th className="py-3 px-4 text-center">Menang</th>
                  <th className="py-3 px-4 text-center">Kalah</th>
                  <th className="py-3 px-4 text-center">Remis</th>
                  <th className="py-3 px-4 text-right">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {stats.playerRankings.map((p, idx) => (
                  <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-400">
                      {idx === 0 ? '🥇 1' : idx === 1 ? '🥈 2' : idx === 2 ? '🥉 3' : `${idx + 1}`}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      {p.name}
                    </td>
                    <td className="py-3.5 px-4 text-center text-slate-300 font-mono">
                      {p.played}
                    </td>
                    <td className="py-3.5 px-4 text-center text-emerald-400 font-mono font-bold">
                      {p.wins}
                    </td>
                    <td className="py-3.5 px-4 text-center text-red-400 font-mono">
                      {p.losses}
                    </td>
                    <td className="py-3.5 px-4 text-center text-amber-400 font-mono">
                      {p.draws}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <div className="w-20 bg-slate-800 rounded-full h-2 overflow-hidden hidden sm:block">
                          <div 
                            style={{ width: `${p.winRate}%` }} 
                            className="bg-blue-500 h-full rounded-full" 
                          />
                        </div>
                        <span className="font-mono font-bold text-blue-400 text-xs">
                          {p.winRate}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
