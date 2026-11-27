import { describe, it, expect } from 'vitest';
import { parseAIResponse } from '../src/services/chess/moveParser.js';

describe('moveParser - Hybrid Move Parser', () => {
  it('parses standard MOVE: e2e4 and REASON', () => {
    const raw = `Setelah menganalisis posisi secara mendalam, berikut langkah saya:

MOVE: e2e4

REASON: Menguasai petak pusat d5 dan e5, serta membuka diagonal bagi gajah dan menteri.`;
    
    const result = parseAIResponse(raw);
    expect(result.success).toBe(true);
    expect(result.move).toBe('e2e4');
    expect(result.reason).toContain('Menguasai petak pusat');
  });

  it('parses Markdown formatted bold response like **MOVE:** `g1f3`', () => {
    const raw = `Here is my strategic calculation:
**MOVE:** \`g1f3\`
**REASON:** Developing the knight towards center and preparing kingside castling.`;

    const result = parseAIResponse(raw);
    expect(result.success).toBe(true);
    expect(result.move).toBe('g1f3');
    expect(result.reason).toContain('Developing the knight');
  });

  it('parses uppercase UCI and promotion like e7e8q', () => {
    const raw = `MOVE: E7E8Q
REASON: Promoting pawn to Queen with decisive advantage.`;

    const result = parseAIResponse(raw);
    expect(result.success).toBe(true);
    expect(result.move).toBe('e7e8q');
  });

  it('handles response where only UCI code is provided in backticks', () => {
    const raw = `I choose \`d2d4\` because it controls the center.`;
    const result = parseAIResponse(raw);
    expect(result.success).toBe(true);
    expect(result.move).toBe('d2d4');
  });

  it('handles SAN move notation like MOVE: Nf3 or MOVE: O-O', () => {
    const raw = `MOVE: O-O\nREASON: King safety`;
    const result = parseAIResponse(raw);
    expect(result.success).toBe(true);
    expect(result.move).toBe('O-O');
  });

  it('returns failure on invalid/empty response without any chess code', () => {
    const raw = `Halo! Saya siap bermain catur. Siapa yang memulai duluan?`;
    const result = parseAIResponse(raw);
    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });
});
