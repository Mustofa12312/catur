import { describe, it, expect, beforeEach } from 'vitest';
import { storage } from '../src/services/storage/localStorage.js';
import { matchRepository } from '../src/services/storage/matchRepository.js';
import { playerRepository } from '../src/services/storage/playerRepository.js';

describe('Storage & Repositories', () => {
  beforeEach(() => {
    // In node environment, mock localStorage if not present
    if (typeof localStorage === 'undefined') {
      let store = {};
      global.localStorage = {
        getItem: (k) => store[k] || null,
        setItem: (k, v) => { store[k] = String(v); },
        removeItem: (k) => { delete store[k]; },
        clear: () => { store = {}; }
      };
    } else {
      localStorage.clear();
    }
  });

  it('initializes default players', () => {
    const players = playerRepository.getAll();
    expect(players.length).toBeGreaterThanOrEqual(6);
    expect(players.some(p => p.id === 'chatgpt')).toBe(true);
  });

  it('saves and calculates match statistics', () => {
    const testMatch1 = {
      id: 'm1',
      title: 'ChatGPT vs Gemini',
      whitePlayer: { id: 'chatgpt', name: 'ChatGPT' },
      blackPlayer: { id: 'gemini', name: 'Gemini' },
      status: 'completed',
      result: '1-0',
      moves: [
        { uci: 'e2e4', san: 'e4' },
        { uci: 'e7e5', san: 'e5' }
      ]
    };

    matchRepository.save(testMatch1);
    const stats = matchRepository.getStatistics();

    expect(stats.totalMatches).toBe(1);
    expect(stats.whiteWins).toBe(1);
    expect(stats.totalMoves).toBe(2);
    expect(stats.playerRankings[0].id).toBe('chatgpt');
    expect(stats.playerRankings[0].winRate).toBe(100);
  });
});
