/**
 * PGN Service
 * Generates portable game notation (PGN) format including AI reasoning comments
 * and provides download trigger.
 */

export function generatePgn(match) {
  if (!match) return "";

  const date = match.createdAt ? new Date(match.createdAt).toISOString().split('T')[0].replace(/-/g, '.') : "????.??.??";
  const whiteName = match.whitePlayer?.name || "AI White";
  const blackName = match.blackPlayer?.name || "AI Black";
  const result = match.result || "*";

  const headers = [
    `[Event "${match.title || 'AI Chess Arena Match'}"]`,
    `[Site "AI Chess Arena (Localhost)"]`,
    `[Date "${date}"]`,
    `[Round "1"]`,
    `[White "${whiteName}"]`,
    `[Black "${blackName}"]`,
    `[Result "${result}"]`,
    `[SetUp "1"]`,
    `[FEN "${match.initialFen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'}"]`
  ];

  // Build move text with comments
  let moveText = "";
  if (match.moves && match.moves.length > 0) {
    match.moves.forEach((m, idx) => {
      const isWhite = idx % 2 === 0;
      const moveNum = Math.floor(idx / 2) + 1;

      if (isWhite) {
        moveText += `${moveNum}. `;
      }

      moveText += `${m.san} `;
      if (m.reason && m.reason.trim()) {
        const cleanReason = m.reason.replace(/[{}\n\r]/g, ' ').trim();
        moveText += `{ ${cleanReason} } `;
      }
    });
  }

  moveText += result;

  return `${headers.join('\n')}\n\n${moveText.trim()}`;
}

export function downloadPgnFile(match) {
  const pgnContent = generatePgn(match);
  const blob = new Blob([pgnContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const filename = `${(match.title || 'match').replace(/\s+/g, '_')}_${match.id || 'export'}.pgn`;
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadJsonFile(data, filename = 'ai_chess_arena_export.json') {
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
