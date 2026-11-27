/**
 * Prompt Templates
 * Standard and customizable prompt templates for AI Chess Arena.
 */

export const PROMPT_TEMPLATES = {
  standard: {
    id: "standard",
    name: "Standard Competitive (English)",
    description: "Format standar yang dioptimalkan untuk sebagian besar AI (ChatGPT, Claude, Gemini, DeepSeek).",
    template: `AI CHESS ARENA — MATCH ID: {{MATCH_ID}}
TURN: Move {{MOVE_NUMBER}} ({{COLOR}} to move)
PLAYER: {{PLAYER_NAME}} (Playing as {{COLOR}})

CURRENT POSITION (FEN):
{{FEN}}

LEGAL MOVES AVAILABLE:
{{LEGAL_MOVES_UCI}}

YOUR TASK:
Analyze the chess position deeply and select your best legal move from the list above.

CRITICAL INSTRUCTIONS:
1. You MUST choose ONLY one move from the LEGAL MOVES list.
2. Return your answer strictly in the format below:

MOVE: [uci_move]
REASON: [Short strategic explanation for your move]

Example:
MOVE: e2e4
REASON: Controls the center squares d5 and e5, and opens diagonals for the queen and light-squared bishop.`
  },

  strict: {
    id: "strict",
    name: "Strict / Fast (English)",
    description: "Format singkat untuk model yang rentan bertele-tele atau menghasilkan teks berlebihan.",
    template: `CHESS ARENA: {{PLAYER_NAME}} as {{COLOR}}
FEN: {{FEN}}
LEGAL MOVES: {{LEGAL_MOVES_UCI}}

Select exactly one move. Strict format only:
MOVE: [uci_move]
REASON: [1-sentence explanation]`
  },

  indonesian: {
    id: "indonesian",
    name: "Bahasa Indonesia",
    description: "Format berbahasa Indonesia untuk AI yang diinstruksikan merespons dalam bahasa Indonesia.",
    template: `AI CHESS ARENA — PERTANDINGAN: {{MATCH_ID}}
GILIRAN: Langkah ke-{{MOVE_NUMBER}} (Giliran {{COLOR}})
PEMAIN: {{PLAYER_NAME}} (Bidak {{COLOR}})

POSISI PAPAN SAAT INI (FEN):
{{FEN}}

DAFTAR LANGKAH LEGAL:
{{LEGAL_MOVES_UCI}}

TUGAS ANDA:
Analisis posisi catur di atas dan pilih SATU langkah terbaik dari daftar langkah legal.

FORMAT JAWABAN WAJIB:
MOVE: [kode_uci]
REASON: [Alasan taktis atau strategis singkat]

Contoh:
MOVE: e2e4
REASON: Menguasai pusat papan dan membuka jalan keluar bagi gajah dan menteri.`
  }
};
