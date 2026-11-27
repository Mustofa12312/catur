import { describe, it, expect } from 'vitest';
import { evaluatePosition } from '../src/services/chess/evaluationService';

describe('evaluationService - Position Heuristics & Advantage Bar', () => {
  it('evaluates starting position as equal (0.0)', () => {
    const startFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const evalResult = evaluatePosition(startFen);
    expect(evalResult.score).toBe(0);
    expect(evalResult.whitePercentage).toBe(50);
    expect(evalResult.status).toBe('Posisi Seimbang');
  });

  it('detects White material advantage when White is up a Queen', () => {
    // White has queen, Black has no queen
    const whiteUpFen = 'rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const evalResult = evaluatePosition(whiteUpFen);
    expect(evalResult.score).toBeGreaterThan(5);
    expect(evalResult.whitePercentage).toBeGreaterThan(70);
    expect(evalResult.status).toBe('Putih Unggul');
  });

  it('detects Black material advantage when Black is up a Queen', () => {
    const blackUpFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR b KQkq - 0 1';
    const evalResult = evaluatePosition(blackUpFen);
    expect(evalResult.score).toBeLessThan(-5);
    expect(evalResult.whitePercentage).toBeLessThan(30);
    expect(evalResult.status).toBe('Hitam Unggul');
  });
});
