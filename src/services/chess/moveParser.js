/**
 * Hybrid Move Parser for AI Chess Arena
 * Extracts chess move (UCI or SAN) and reason from raw text responses produced by any AI
 * Handles Markdown, multiple lines, bolding, codeblocks, and dirty text.
 */

export function parseAIResponse(response) {
  if (!response || typeof response !== "string" || !response.trim()) {
    return {
      success: false,
      error: "Respons kosong. Silakan tempelkan jawaban dari AI.",
      rawResponse: response || ""
    };
  }

  const cleanText = response.replace(/\r\n/g, "\n");

  // 1. Primary Regex: Look for standard MOVE: <uci or san> with word boundary
  const explicitMovePattern = /\b(?:MOVE|LANGKAH|GERAKAN|MY MOVE|CHOSEN MOVE|BEST MOVE)\s*[:=*-]?\s*[`*_]*([a-h][1-8][a-h][1-8][qrbnQRBN]?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBNqrbn])?[\+#]?|O-O-O|O-O)[`*_]*/i;
  
  // 2. Reason Pattern: Look for REASON: <text> or ALASAN: <text> with word boundary
  const explicitReasonPattern = /\b(?:REASON|ALASAN|EXPLANATION|PENJELASAN)\s*[:=*-]?\s*([\s\S]*)/i;

  const moveMatch = cleanText.match(explicitMovePattern);
  const reasonMatch = cleanText.match(explicitReasonPattern);

  let rawMove = null;
  let extractedReason = "";

  if (moveMatch && moveMatch[1]) {
    rawMove = moveMatch[1].trim();
  }

  if (reasonMatch && reasonMatch[1]) {
    // If reason contains another header or stops before something else, clean it up
    extractedReason = reasonMatch[1]
      .split(/\n\s*(?:MOVE|NOTE|CATATAN):/i)[0]
      .trim();
  }

  // 3. Fallback move search: if no explicit "MOVE:" header found,
  // scan for standalone UCI notation like `e2e4` or `g1f3` in code blocks or lines
  if (!rawMove) {
    // Check if entire text is just a 4-5 char UCI move
    const trimmed = cleanText.trim();
    if (/^[a-h][1-8][a-h][1-8][qrbn]?$/i.test(trimmed)) {
      rawMove = trimmed;
    } else {
      // Find UCI code inside backticks: `e2e4`
      const backtickUci = cleanText.match(/`([a-h][1-8][a-h][1-8][qrbn]?)`/i);
      if (backtickUci) {
        rawMove = backtickUci[1];
      } else {
        // Line starting with UCI
        const lineUci = cleanText.match(/^\s*([a-h][1-8][a-h][1-8][qrbn]?)\s*$/im);
        if (lineUci) {
          rawMove = lineUci[1];
        }
      }
    }
  }

  // If still no move found, return error
  if (!rawMove) {
    return {
      success: false,
      error: "Kode langkah (UCI atau notasi catur) tidak ditemukan dalam respons AI.",
      rawResponse: response
    };
  }

  // Standardize UCI if it's 4-5 chars
  const isUci = /^[a-h][1-8][a-h][1-8][qrbn]?$/i.test(rawMove);
  const normalizedMove = isUci ? rawMove.toLowerCase() : rawMove;

  // Clean reason: strip leading asterisks/backticks
  if (!extractedReason && cleanText.length > rawMove.length + 10) {
    // If reason wasn't explicitly tagged, use the remaining text as context
    const stripped = cleanText.replace(moveMatch ? moveMatch[0] : rawMove, "").trim();
    if (stripped.length > 5) {
      extractedReason = stripped.slice(0, 300);
    }
  }

  return {
    success: true,
    move: normalizedMove,
    isUci,
    reason: extractedReason || "Tidak ada alasan yang disertakan.",
    rawResponse: response
  };
}
