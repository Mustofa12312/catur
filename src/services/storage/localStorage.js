export const STORAGE_KEYS = {
  VERSION: "ai-chess-arena:version",
  MATCHES: "ai-chess-arena:matches",
  PLAYERS: "ai-chess-arena:players",
  SETTINGS: "ai-chess-arena:settings",
  ACTIVE_MATCH: "ai-chess-arena:active-match"
};

export const SCHEMA_VERSION = "1.0.0";

/**
 * Safe local storage wrapper with versioning and error handling
 */
export const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      if (item === null) return defaultValue;
      return JSON.parse(item);
    } catch (err) {
      console.error(`[Storage] Gagal membaca key "${key}":`, err);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.error(`[Storage] Gagal menyimpan key "${key}":`, err);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (err) {
      console.error(`[Storage] Gagal menghapus key "${key}":`, err);
      return false;
    }
  },

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (err) {
      console.error("[Storage] Gagal membersihkan storage:", err);
      return false;
    }
  },

  exportAll() {
    return {
      version: SCHEMA_VERSION,
      timestamp: new Date().toISOString(),
      matches: storage.get(STORAGE_KEYS.MATCHES, []),
      players: storage.get(STORAGE_KEYS.PLAYERS, []),
      settings: storage.get(STORAGE_KEYS.SETTINGS, null),
      activeMatch: storage.get(STORAGE_KEYS.ACTIVE_MATCH, null)
    };
  },

  importAll(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Format data impor tidak valid.");
    }
    if (data.matches && Array.isArray(data.matches)) {
      storage.set(STORAGE_KEYS.MATCHES, data.matches);
    }
    if (data.players && Array.isArray(data.players)) {
      storage.set(STORAGE_KEYS.PLAYERS, data.players);
    }
    if (data.settings && typeof data.settings === "object") {
      storage.set(STORAGE_KEYS.SETTINGS, data.settings);
    }
    if (data.activeMatch) {
      storage.set(STORAGE_KEYS.ACTIVE_MATCH, data.activeMatch);
    }
    storage.set(STORAGE_KEYS.VERSION, SCHEMA_VERSION);
    return true;
  }
};
