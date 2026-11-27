import { storage, STORAGE_KEYS } from './localStorage';
import { DEFAULT_PLAYERS } from '../../constants/defaultPlayers';

export const playerRepository = {
  getAll() {
    const players = storage.get(STORAGE_KEYS.PLAYERS, null);
    if (!players || !Array.isArray(players) || players.length === 0) {
      storage.set(STORAGE_KEYS.PLAYERS, DEFAULT_PLAYERS);
      return DEFAULT_PLAYERS;
    }
    return players;
  },

  getById(id) {
    const players = this.getAll();
    return players.find(p => p.id === id) || null;
  },

  save(player) {
    const players = this.getAll();
    const existingIndex = players.findIndex(p => p.id === player.id);
    let updated;

    if (existingIndex >= 0) {
      updated = [...players];
      updated[existingIndex] = { ...updated[existingIndex], ...player, updatedAt: new Date().toISOString() };
    } else {
      const newPlayer = {
        ...player,
        id: player.id || `custom_${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      updated = [newPlayer, ...players];
    }

    storage.set(STORAGE_KEYS.PLAYERS, updated);
    return updated;
  },

  delete(id) {
    const players = this.getAll();
    const filtered = players.filter(p => p.id !== id);
    storage.set(STORAGE_KEYS.PLAYERS, filtered);
    return filtered;
  },

  resetDefaults() {
    storage.set(STORAGE_KEYS.PLAYERS, DEFAULT_PLAYERS);
    return DEFAULT_PLAYERS;
  }
};
