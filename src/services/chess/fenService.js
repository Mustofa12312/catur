/**
 * FEN Service
 * Helper utilities for analyzing, validating, and formatting FEN strings.
 */

export function isValidFen(fen) {
  if (!fen || typeof fen !== 'string') return false;
  const parts = fen.trim().split(/\s+/);
  if (parts.length !== 6) return false;

  const [piecePlacement, activeColor, castling, enPassant, halfmove, fullmove] = parts;

  // Check rows
  const rows = piecePlacement.split('/');
  if (rows.length !== 8) return false;

  // Active color
  if (activeColor !== 'w' && activeColor !== 'b') return false;

  return true;
}

export function parseFenDetails(fen) {
  if (!isValidFen(fen)) return null;
  const [piecePlacement, activeColor, castling, enPassant, halfmove, fullmove] = fen.trim().split(/\s+/);
  
  return {
    piecePlacement,
    turn: activeColor === 'w' ? 'White' : 'Black',
    castling,
    enPassant,
    halfmoveClock: parseInt(halfmove, 10),
    fullmoveNumber: parseInt(fullmove, 10)
  };
}
