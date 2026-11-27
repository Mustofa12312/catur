import { describe, it, expect } from 'vitest';
import { detectOpening } from '../src/services/chess/openingService';

describe('openingService - Opening Book & ECO Detector', () => {
  it('detects starting position', () => {
    const opening = detectOpening([]);
    expect(opening.eco).toBe('A00');
    expect(opening.name).toContain('Posisi Awal');
  });

  it('detects Sicilian Defense (e4 c5)', () => {
    const moves = [{ uci: 'e2e4' }, { uci: 'c7c5' }];
    const opening = detectOpening(moves);
    expect(opening.eco).toBe('B20');
    expect(opening.name).toBe('Sicilian Defense');
  });

  it('detects Ruy Lopez (e4 e5 Nf3 Nc6 Bb5)', () => {
    const moves = [
      { uci: 'e2e4' },
      { uci: 'e7e5' },
      { uci: 'g1f3' },
      { uci: 'b8c6' },
      { uci: 'f1b5' }
    ];
    const opening = detectOpening(moves);
    expect(opening.eco).toBe('C60');
    expect(opening.name).toContain('Ruy Lopez');
  });

  it('detects Queen\'s Gambit (d4 d5 c4)', () => {
    const moves = [
      { uci: 'd2d4' },
      { uci: 'd7d5' },
      { uci: 'c2c4' }
    ];
    const opening = detectOpening(moves);
    expect(opening.eco).toBe('D06');
    expect(opening.name).toBe("Queen's Gambit");
  });
});
