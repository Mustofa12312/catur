/**
 * Position Evaluation Service
 * Evaluates chess positions (material, piece activity, center control, king safety)
 * and generates evaluation bar percentage and score.
 */

const PIECE_WEIGHTS = {
  p: 1.0,
  n: 3.1,
  b: 3.3,
  r: 5.0,
  q: 9.5,
  k: 0
};

// Center squares bonus: d4, e4, d5, e5
const CENTER_SQUARES = new Set(['d4', 'e4', 'd5', 'e5']);

export function evaluatePosition(fen) {
  if (!fen) {
    return { score: 0, whitePercentage: 50, label: '0.0', status: 'Seimbang' };
  }

  const parts = fen.trim().split(/\s+/);
  const placement = parts[0];
  const activeColor = parts[1]; // 'w' or 'b'
  const rows = placement.split('/');

  let whiteMaterial = 0;
  let blackMaterial = 0;
  let whiteBishops = 0;
  let blackBishops = 0;
  let whiteCenterPawns = 0;
  let blackCenterPawns = 0;

  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  for (let r = 0; r < 8; r++) {
    const rank = 8 - r;
    let f = 0;
    for (const char of rows[r]) {
      if (/\d/.test(char)) {
        f += parseInt(char, 10);
      } else {
        const square = `${files[f]}${rank}`;
        const isWhite = char === char.toUpperCase();
        const type = char.toLowerCase();
        const val = PIECE_WEIGHTS[type] || 0;

        if (isWhite) {
          whiteMaterial += val;
          if (type === 'b') whiteBishops++;
          if (type === 'p' && CENTER_SQUARES.has(square)) whiteCenterPawns++;
        } else {
          blackMaterial += val;
          if (type === 'b') blackBishops++;
          if (type === 'p' && CENTER_SQUARES.has(square)) blackCenterPawns++;
        }
        f++;
      }
    }
  }

  // Bishop pair bonus
  if (whiteBishops >= 2) whiteMaterial += 0.4;
  if (blackBishops >= 2) blackMaterial += 0.4;

  // Center pawn bonus
  whiteMaterial += whiteCenterPawns * 0.15;
  blackMaterial += blackCenterPawns * 0.15;

  const rawDiff = whiteMaterial - blackMaterial;
  const roundedScore = Number(rawDiff.toFixed(1));

  // Convert to 0% - 100% evaluation bar range using sigmoid/logistic formula
  // 0 score -> 50%
  // +3 score -> ~70%
  // -3 score -> ~30%
  const k = 0.35;
  const whitePercentage = Math.round(100 / (1 + Math.exp(-k * roundedScore)));

  let status = 'Posisi Seimbang';
  let label = '0.0';

  if (roundedScore > 0.3) {
    status = 'Putih Unggul';
    label = `+${roundedScore.toFixed(1)}`;
  } else if (roundedScore < -0.3) {
    status = 'Hitam Unggul';
    label = `${roundedScore.toFixed(1)}`;
  }

  return {
    score: roundedScore,
    whitePercentage: Math.min(95, Math.max(5, whitePercentage)),
    label,
    status,
    whiteMaterial: Math.round(whiteMaterial),
    blackMaterial: Math.round(blackMaterial)
  };
}
