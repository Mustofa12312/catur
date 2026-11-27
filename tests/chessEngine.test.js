import { describe, it, expect } from 'vitest';
import { ChessEngine } from '../src/services/chess/chessEngine.js';

describe('ChessEngine', () => {
  it('initializes with starting position', () => {
    const engine = new ChessEngine();
    expect(engine.getFen()).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    expect(engine.getTurn()).toBe('w');
    expect(engine.getLegalMovesUci().length).toBe(20);
  });

  it('makes legal UCI move e2e4', () => {
    const engine = new ChessEngine();
    const result = engine.makeMove('e2e4');
    expect(result.success).toBe(true);
    expect(result.san).toBe('e4');
    expect(engine.getTurn()).toBe('b');
    expect(engine.getFen()).toContain('4P3');
  });

  it('rejects illegal move', () => {
    const engine = new ChessEngine();
    expect(() => engine.makeMove('e2e5')).toThrow(/ILEGAL/i);
  });

  it('detects checkmate scenario', () => {
    // Scholar's mate
    const engine = new ChessEngine();
    engine.makeMove('e2e4');
    engine.makeMove('e7e5');
    engine.makeMove('d1h5');
    engine.makeMove('b8c6');
    engine.makeMove('f1c4');
    engine.makeMove('g8f6');
    const mate = engine.makeMove('h5f7');
    
    expect(mate.isGameOver).toBe(true);
    expect(engine.getGameStatus().winner).toBe('White');
    expect(engine.getGameStatus().reason).toContain('Skakmat');
  });

  it('supports undo', () => {
    const engine = new ChessEngine();
    engine.makeMove('e2e4');
    expect(engine.getTurn()).toBe('b');
    engine.undo();
    expect(engine.getTurn()).toBe('w');
    expect(engine.getFen()).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  });
});
