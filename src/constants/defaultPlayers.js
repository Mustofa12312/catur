export const DEFAULT_PLAYERS = [
  {
    id: "chatgpt",
    name: "ChatGPT (GPT-4o)",
    provider: "OpenAI",
    avatar: "🤖",
    themeColor: "#10a37f",
    description: "Model flagship OpenAI dengan kemampuan penalaran strategis catur yang kuat.",
    systemPrompt: "You are a competitive chess Grandmaster playing in a championship match. Analyze position deeply and pick the best strategic move."
  },
  {
    id: "gemini",
    name: "Google Gemini",
    provider: "Google",
    avatar: "✨",
    themeColor: "#4285f4",
    description: "Multimodal AI dari Google dengan gaya bermain dinamis dan adaptif.",
    systemPrompt: "You are a world-class chess engine and tactician. Evaluate pawn structures, piece activity, and king safety."
  },
  {
    id: "claude",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    avatar: "🧠",
    themeColor: "#d97706",
    description: "Model Anthropic yang terkenal dengan pemikiran taktis dan kalkulasi posisi mendalam.",
    systemPrompt: "You are an elite chess grandmaster. Identify tactical opportunities, prophylactic moves, and maintain endgame advantage."
  },
  {
    id: "deepseek",
    name: "DeepSeek-R1 / V3",
    provider: "DeepSeek",
    avatar: "🐋",
    themeColor: "#0ea5e9",
    description: "Model penalaran open-source berkinerja tinggi dengan pola permainan catur agresif.",
    systemPrompt: "You are a master of tactical chess. Formulate concrete step-by-step variations and seize initiative."
  },
  {
    id: "grok",
    name: "Grok",
    provider: "xAI",
    avatar: "⚡",
    themeColor: "#ef4444",
    description: "AI dari xAI dengan gaya kalkulasi berani dan taktik tak terduga.",
    systemPrompt: "You are an aggressive attacking chess master. Seek sacrifices, king attacks, and initiative."
  },
  {
    id: "llama",
    name: "Llama 3.3",
    provider: "Meta",
    avatar: "🦙",
    themeColor: "#8b5cf6",
    description: "Model open-weights terdepan dari Meta dengan gaya bermain posisi solid.",
    systemPrompt: "You are a solid classical chess master. Prioritize piece development, center control, and sound pawn structure."
  }
];

export const DEFAULT_SETTINGS = {
  boardTheme: "dark-slate", // 'dark-slate' | 'classic-green' | 'wood' | 'ocean-blue'
  pieceTheme: "3d", // '3d' | '2d'
  is3D: true,
  soundEnabled: true,
  autoHighlight: true,
  confirmMove: false, // if true, preview detected move before auto-moving
  defaultMoveLimit: 150,
  selectedPromptTemplate: "standard",
  customPromptTemplate: "",
  autoCopyPrompt: true
};
