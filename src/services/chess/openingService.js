/**
 * Chess Opening Book & ECO Code Detector
 * Identifies standard chess openings based on move sequences.
 */

export const OPENINGS_DATABASE = [
  // E4 Openings
  { uci: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6'], eco: 'C68', name: 'Ruy Lopez: Morphy Defense' },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5'], eco: 'C60', name: 'Ruy Lopez (Spanish Opening)' },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'], eco: 'C53', name: 'Italian Game: Giuoco Piano' },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6'], eco: 'C55', name: 'Italian Game: Two Knights Defense' },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'], eco: 'C50', name: 'Italian Game' },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'g8f6'], eco: 'C42', name: "Petrov's Defense (Russian Game)" },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'd7d6'], eco: 'C41', name: 'Philidor Defense' },
  { uci: ['e2e4', 'e7e5', 'g1f3', 'd8e7'], eco: 'C40', name: 'Gunderam Defense' },
  { uci: ['e2e4', 'e7e5', 'f2f4'], eco: 'C30', name: "King's Gambit" },
  { uci: ['e2e4', 'e7e5', 'b1c3'], eco: 'C25', name: 'Vienna Game' },
  { uci: ['e2e4', 'e7e5', 'd1h5'], eco: 'C20', name: "Danvers Opening (Wayward Queen Attack)" },
  { uci: ['e2e4', 'e7e5'], eco: 'C20', name: "King's Pawn Game: Open Game" },

  // Sicilian Defense
  { uci: ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6', 'b1c3', 'a7a6'], eco: 'B90', name: 'Sicilian Defense: Najdorf Variation' },
  { uci: ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6', 'b1c3', 'g7g6'], eco: 'B70', name: 'Sicilian Defense: Dragon Variation' },
  { uci: ['e2e4', 'c7c5', 'g1f3', 'e7e6'], eco: 'B40', name: 'Sicilian Defense: French Variation' },
  { uci: ['e2e4', 'c7c5', 'g1f3', 'b8c6'], eco: 'B30', name: 'Sicilian Defense: Old Sicilian' },
  { uci: ['e2e4', 'c7c5', 'c2c3'], eco: 'B22', name: 'Sicilian Defense: Alapin Variation' },
  { uci: ['e2e4', 'c7c5'], eco: 'B20', name: 'Sicilian Defense' },

  // French & Caro-Kann
  { uci: ['e2e4', 'e7e6', 'd2d4', 'd7d5'], eco: 'C01', name: 'French Defense: Classical' },
  { uci: ['e2e4', 'e7e6'], eco: 'C00', name: 'French Defense' },
  { uci: ['e2e4', 'c7c6', 'd2d4', 'd7d5'], eco: 'B12', name: 'Caro-Kann Defense: Main Line' },
  { uci: ['e2e4', 'c7c6'], eco: 'B10', name: 'Caro-Kann Defense' },

  // Other Black responses to E4
  { uci: ['e2e4', 'd7d5', 'e4d5', 'd8d5'], eco: 'B01', name: 'Scandinavian Defense (Center Counter)' },
  { uci: ['e2e4', 'd7d5'], eco: 'B01', name: 'Scandinavian Defense' },
  { uci: ['e2e4', 'g8f6'], eco: 'B02', name: "Alekhine's Defense" },
  { uci: ['e2e4', 'd7d6', 'd2d4', 'g8f6'], eco: 'B07', name: 'Pirc Defense' },
  { uci: ['e2e4', 'g7g6'], eco: 'B06', name: 'Modern Defense' },
  { uci: ['e2e4'], eco: 'B00', name: "King's Pawn Opening" },

  // D4 Openings
  { uci: ['d2d4', 'd7d5', 'c1f4'], eco: 'D00', name: 'London System' },
  { uci: ['d2d4', 'g8f6', 'c1f4'], eco: 'A45', name: 'London System (Indian Defense)' },
  { uci: ['d2d4', 'd7d5', 'g1f3', 'g8f6', 'c1f4'], eco: 'D02', name: 'London System: Classical' },
  { uci: ['d2d4', 'd7d5', 'c2c4', 'e7e6'], eco: 'D30', name: "Queen's Gambit Declined" },
  { uci: ['d2d4', 'd7d5', 'c2c4', 'c7c6'], eco: 'D10', name: 'Slav Defense' },
  { uci: ['d2d4', 'd7d5', 'c2c4', 'd5c4'], eco: 'D20', name: "Queen's Gambit Accepted" },
  { uci: ['d2d4', 'd7d5', 'c2c4'], eco: 'D06', name: "Queen's Gambit" },
  { uci: ['d2d4', 'd7d5'], eco: 'D00', name: "Queen's Pawn Game" },

  // Indian Defenses
  { uci: ['d2d4', 'g8f6', 'c2c4', 'g7g6', 'b1c3', 'f8g7'], eco: 'E60', name: "King's Indian Defense" },
  { uci: ['d2d4', 'g8f6', 'c2c4', 'e7e6', 'b1c3', 'f8b4'], eco: 'E20', name: 'Nimzo-Indian Defense' },
  { uci: ['d2d4', 'g8f6', 'c2c4', 'e7e6', 'g1f3', 'b7b6'], eco: 'E12', name: "Queen's Indian Defense" },
  { uci: ['d2d4', 'g8f6', 'c2c4', 'c7c5'], eco: 'A56', name: 'Benoni Defense' },
  { uci: ['d2d4', 'g8f6', 'c2c4', 'e7e5'], eco: 'A51', name: 'Budapest Gambit' },
  { uci: ['d2d4', 'f7f5'], eco: 'A80', name: 'Dutch Defense' },
  { uci: ['d2d4', 'g8f6'], eco: 'A45', name: 'Indian Defense' },
  { uci: ['d2d4'], eco: 'A40', name: "Queen's Pawn Opening" },

  // Flank Openings
  { uci: ['c2c4', 'e7e5'], eco: 'A20', name: 'English Opening: King\'s English' },
  { uci: ['c2c4', 'c7c5'], eco: 'A30', name: 'English Opening: Symmetrical' },
  { uci: ['c2c4'], eco: 'A10', name: 'English Opening' },
  { uci: ['g1f3', 'd7d5', 'g2g3'], eco: 'A07', name: "King's Indian Attack" },
  { uci: ['g1f3'], eco: 'A04', name: 'Réti Opening' },
  { uci: ['f2f4'], eco: 'A02', name: "Bird's Opening" },
  { uci: ['b2b3'], eco: 'A01', name: 'Nimzo-Larsen Attack' }
];

/**
 * Detects the chess opening based on an array of moves (objects with .uci, or array of strings)
 */
export function detectOpening(moves = []) {
  if (!moves || moves.length === 0) {
    return {
      eco: 'A00',
      name: 'Posisi Awal (Starting Position)',
      movesCount: 0
    };
  }

  // Extract UCI sequence (e.g. ['e2e4', 'e7e5', ...])
  const uciSequence = moves.map(m => {
    if (typeof m === 'string') return m.toLowerCase();
    return (m.uci || '').toLowerCase();
  }).filter(Boolean);

  if (uciSequence.length === 0) {
    return {
      eco: 'A00',
      name: 'Posisi Awal (Starting Position)',
      movesCount: 0
    };
  }

  // Find longest matching opening
  let bestMatch = null;
  let maxMatchedLength = 0;

  for (const entry of OPENINGS_DATABASE) {
    const entryLen = entry.uci.length;
    if (uciSequence.length >= entryLen && entryLen > maxMatchedLength) {
      let isMatch = true;
      for (let i = 0; i < entryLen; i++) {
        if (uciSequence[i] !== entry.uci[i]) {
          isMatch = false;
          break;
        }
      }

      if (isMatch) {
        bestMatch = entry;
        maxMatchedLength = entryLen;
      }
    }
  }

  if (bestMatch) {
    return {
      eco: bestMatch.eco,
      name: bestMatch.name,
      movesCount: bestMatch.uci.length
    };
  }

  return {
    eco: 'A00',
    name: 'Pembukaan Khusus / Tidak Biasa',
    movesCount: uciSequence.length
  };
}
