import { storage, STORAGE_KEYS } from './localStorage';

export const matchRepository = {
  getAll() {
    return storage.get(STORAGE_KEYS.MATCHES, []) || [];
  },

  getById(id) {
    const matches = this.getAll();
    return matches.find(m => m.id === id) || null;
  },

  save(match) {
    const matches = this.getAll();
    const existingIndex = matches.findIndex(m => m.id === match.id);
    let updated;

    const record = {
      ...match,
      updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      updated = [...matches];
      updated[existingIndex] = record;
    } else {
      record.createdAt = record.createdAt || new Date().toISOString();
      updated = [record, ...matches];
    }

    storage.set(STORAGE_KEYS.MATCHES, updated);
    return record;
  },

  delete(id) {
    const matches = this.getAll();
    const filtered = matches.filter(m => m.id !== id);
    storage.set(STORAGE_KEYS.MATCHES, filtered);
    return filtered;
  },

  clearAll() {
    storage.set(STORAGE_KEYS.MATCHES, []);
    return [];
  },

  // Active match in Arena (for refresh persistence)
  getActiveMatch() {
    return storage.get(STORAGE_KEYS.ACTIVE_MATCH, null);
  },

  saveActiveMatch(match) {
    storage.set(STORAGE_KEYS.ACTIVE_MATCH, match);
  },

  clearActiveMatch() {
    storage.remove(STORAGE_KEYS.ACTIVE_MATCH);
  },

  // Calculate statistics across all completed matches
  getStatistics() {
    const matches = this.getAll();
    const completed = matches.filter(m => m.status === 'completed' || m.result !== '*');

    let whiteWins = 0;
    let blackWins = 0;
    let draws = 0;
    let totalMoves = 0;

    const playerStatsMap = {};

    completed.forEach(m => {
      const movesCount = m.moves ? m.moves.length : 0;
      totalMoves += movesCount;

      const whiteId = m.whitePlayer?.id;
      const blackId = m.blackPlayer?.id;
      const whiteName = m.whitePlayer?.name || 'White';
      const blackName = m.blackPlayer?.name || 'Black';

      if (whiteId && !playerStatsMap[whiteId]) {
        playerStatsMap[whiteId] = { id: whiteId, name: whiteName, played: 0, wins: 0, losses: 0, draws: 0, totalMoves: 0 };
      }
      if (blackId && !playerStatsMap[blackId]) {
        playerStatsMap[blackId] = { id: blackId, name: blackName, played: 0, wins: 0, losses: 0, draws: 0, totalMoves: 0 };
      }

      if (m.result === '1-0') {
        whiteWins++;
        if (whiteId) playerStatsMap[whiteId].wins++;
        if (blackId) playerStatsMap[blackId].losses++;
      } else if (m.result === '0-1') {
        blackWins++;
        if (blackId) playerStatsMap[blackId].wins++;
        if (whiteId) playerStatsMap[whiteId].losses++;
      } else if (m.result === '1/2-1/2') {
        draws++;
        if (whiteId) playerStatsMap[whiteId].draws++;
        if (blackId) playerStatsMap[blackId].draws++;
      }

      if (whiteId) {
        playerStatsMap[whiteId].played++;
        playerStatsMap[whiteId].totalMoves += Math.ceil(movesCount / 2);
      }
      if (blackId) {
        playerStatsMap[blackId].played++;
        playerStatsMap[blackId].totalMoves += Math.floor(movesCount / 2);
      }
    });

    const playerRankings = Object.values(playerStatsMap).map(p => {
      const winRate = p.played > 0 ? ((p.wins + p.draws * 0.5) / p.played) * 100 : 0;
      return {
        ...p,
        winRate: Number(winRate.toFixed(1))
      };
    }).sort((a, b) => b.winRate - a.winRate || b.wins - a.wins);

    const totalCompleted = completed.length;
    const avgMovesPerGame = totalCompleted > 0 ? Math.round(totalMoves / totalCompleted) : 0;

    return {
      totalMatches: matches.length,
      completedMatches: totalCompleted,
      whiteWins,
      blackWins,
      draws,
      totalMoves,
      avgMovesPerGame,
      playerRankings
    };
  }
};
