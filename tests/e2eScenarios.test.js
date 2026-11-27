import { describe, it, expect, beforeEach } from 'vitest';
import { ChessEngine } from '../src/services/chess/chessEngine';
import { parseAIResponse } from '../src/services/chess/moveParser';
import { generatePgn } from '../src/services/chess/pgnService';
import { storage, STORAGE_KEYS } from '../src/services/storage/localStorage';
import { matchRepository } from '../src/services/storage/matchRepository';
import { Chess } from 'chess.js';

describe('PRD Section 6 Mandatory Test Scenarios', () => {
  beforeEach(() => {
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

  // 1. AI memberikan e2e4 -> Pion berpindah
  it('Scenario 1: AI memberikan e2e4 -> Pion berpindah dan FEN diperbarui', () => {
    const rawAiResponse = `Analisis taktis posisi:
MOVE: e2e4
REASON: Mengontrol petak pusat d5 dan membuka jalan bishop.`;

    const parsed = parseAIResponse(rawAiResponse);
    expect(parsed.success).toBe(true);
    expect(parsed.move).toBe('e2e4');

    const engine = new ChessEngine();
    const result = engine.makeMove(parsed.move);
    expect(result.success).toBe(true);
    expect(result.san).toBe('e4');
    expect(engine.getTurn()).toBe('b');
    expect(engine.getFen()).toContain('4P3');
  });

  // 2. AI memberikan langkah ilegal -> Ditolak
  it('Scenario 2: AI memberikan langkah ilegal -> Ditolak', () => {
    const engine = new ChessEngine();
    const validation = engine.validateMove('e2e5'); // Pawn can't jump 3 squares
    expect(validation.valid).toBe(false);
    expect(validation.error).toMatch(/ILEGAL/i);

    expect(() => engine.makeMove('e2e5')).toThrow(/ILEGAL/i);
  });

  // 3. AI memberikan kode tanpa MOVE -> Parser memberikan error
  it('Scenario 3: AI memberikan respons tanpa kode MOVE -> Parser memberikan error', () => {
    const rawAiResponse = `Halo, menurut saya langkah terbaik adalah menggerakkan pion ke tengah papan agar lebih kuat.`;
    const parsed = parseAIResponse(rawAiResponse);
    expect(parsed.success).toBe(false);
    expect(parsed.error).toContain('tidak ditemukan');
  });

  // 4. AI melakukan promosi -> Pilihan promosi diproses
  it('Scenario 4: AI melakukan promosi pion -> Diproses dengan tepat', () => {
    // Position where White pawn is on e7, e8 is empty, Black king is on d8
    const fenBeforePromo = '3k4/4P3/8/8/8/8/8/4K3 w - - 0 1';
    const engine = new ChessEngine(fenBeforePromo);

    const rawPromo = `MOVE: e7e8q\nREASON: Promosi ke Ratu untuk menang mutlak.`;
    const parsed = parseAIResponse(rawPromo);
    expect(parsed.success).toBe(true);
    expect(parsed.move).toBe('e7e8q');

    const result = engine.makeMove(parsed.move);
    expect(result.success).toBe(true);
    expect(result.promotion).toBe('q');
    expect(result.san).toBe('e8=Q+');
    expect(engine.getFen()).toContain('3kQ3');
  });

  // 5. Terjadi checkmate -> Pertandingan selesai
  it('Scenario 5: Terjadi checkmate -> Status pertandingan selesai dengan skor', () => {
    const engine = new ChessEngine();
    // Fool's mate (fastest checkmate in chess)
    engine.makeMove('f2f3');
    engine.makeMove('e7e5');
    engine.makeMove('g2g4');
    const mateMove = engine.makeMove('d8h4');

    expect(mateMove.isGameOver).toBe(true);
    const status = engine.getGameStatus();
    expect(status.isOver).toBe(true);
    expect(status.result).toBe('0-1');
    expect(status.winner).toBe('Black');
    expect(status.reason).toContain('Skakmat');
  });

  // 6. Browser direfresh -> Pertandingan dapat dipulihkan
  it('Scenario 6: Pertandingan disimpan ke storage dan dapat dipulihkan', () => {
    const activeMatch = {
      id: 'match_test_123',
      title: 'ChatGPT vs Claude',
      whitePlayer: { id: 'chatgpt', name: 'ChatGPT' },
      blackPlayer: { id: 'claude', name: 'Claude' },
      initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      currentFen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
      status: 'in_progress',
      result: '*',
      moves: [
        { uci: 'e2e4', san: 'e4', reason: 'Control center' }
      ]
    };

    matchRepository.saveActiveMatch(activeMatch);
    matchRepository.save(activeMatch);

    // Simulate page reload
    const restored = matchRepository.getActiveMatch();
    expect(restored).not.toBeNull();
    expect(restored.id).toBe('match_test_123');
    expect(restored.currentFen).toBe(activeMatch.currentFen);
    expect(restored.moves.length).toBe(1);

    // Engine initialized with restored FEN
    const restoredEngine = new ChessEngine(restored.currentFen);
    expect(restoredEngine.getTurn()).toBe('b');
  });

  // 7. Undo dilakukan -> Posisi sebelumnya pulih
  it('Scenario 7: Undo dilakukan -> Posisi sebelumnya pulih', () => {
    const engine = new ChessEngine();
    const startFen = engine.getFen();
    engine.makeMove('e2e4');
    expect(engine.getFen()).not.toBe(startFen);

    const undone = engine.undo();
    expect(undone).toBe(true);
    expect(engine.getFen()).toBe(startFen);
  });

  // 8. Ekspor PGN -> File dapat dibuka kembali oleh chess engine
  it('Scenario 8: Ekspor PGN menghasilkan format PGN valid yang dapat dibaca chess.js', () => {
    const sampleMatch = {
      id: 'match_001',
      title: 'GPT-4 vs Gemini',
      createdAt: '2026-11-27T10:00:00.000Z',
      whitePlayer: { name: 'ChatGPT' },
      blackPlayer: { name: 'Gemini' },
      result: '1-0',
      initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      moves: [
        { san: 'e4', uci: 'e2e4', reason: 'Control center' },
        { san: 'e5', uci: 'e7e5', reason: 'Symmetric response' },
        { san: 'Qh5', uci: 'd1h5', reason: 'Attacking pawn' },
        { san: 'Nc6', uci: 'b8c6', reason: 'Defending pawn' },
        { san: 'Bc4', uci: 'f1c4', reason: 'Attacking f7' },
        { san: 'Nf6', uci: 'g8f6', reason: 'Developing knight' },
        { san: 'Qxf7#', uci: 'h5f7', reason: 'Scholar checkmate' }
      ]
    };

    const pgn = generatePgn(sampleMatch);
    expect(pgn).toContain('[Event "GPT-4 vs Gemini"]');
    expect(pgn).toContain('[White "ChatGPT"]');
    expect(pgn).toContain('[Black "Gemini"]');
    expect(pgn).toContain('{ Control center }');

    // Test that standard chess.js can load this PGN
    const testEngine = new Chess();
    testEngine.loadPgn(pgn);
    expect(testEngine.isGameOver()).toBe(true);
    expect(testEngine.isCheckmate()).toBe(true);
  });
});
