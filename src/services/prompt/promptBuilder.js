import { PROMPT_TEMPLATES } from './promptTemplates';

/**
 * Prompt Builder
 * Dynamically builds the exact copy-pasteable prompt for the active AI player.
 */
export function buildPrompt({
  matchId,
  moveNumber,
  player,
  color,
  fen,
  legalMovesUci,
  legalMovesSan,
  templateKey = 'standard',
  customTemplate = ''
}) {
  let templateStr = '';

  if (templateKey === 'custom' && customTemplate && customTemplate.trim()) {
    templateStr = customTemplate;
  } else if (PROMPT_TEMPLATES[templateKey]) {
    templateStr = PROMPT_TEMPLATES[templateKey].template;
  } else {
    templateStr = PROMPT_TEMPLATES.standard.template;
  }

  const uciListStr = (legalMovesUci || []).join(', ');
  const colorStr = (color === 'w' || color === 'White') ? 'WHITE' : 'BLACK';
  const colorIdn = (color === 'w' || color === 'White') ? 'PUTIH' : 'HITAM';

  let filled = templateStr
    .replace(/{{MATCH_ID}}/g, matchId || 'MATCH-001')
    .replace(/{{MOVE_NUMBER}}/g, moveNumber || 1)
    .replace(/{{PLAYER_NAME}}/g, player?.name || 'AI Player')
    .replace(/{{COLOR}}/g, colorStr)
    .replace(/{{COLOR_IDN}}/g, colorIdn)
    .replace(/{{FEN}}/g, fen || '')
    .replace(/{{LEGAL_MOVES_UCI}}/g, uciListStr)
    .replace(/{{LEGAL_MOVES_SAN}}/g, (legalMovesSan || []).join(', '));

  return filled;
}
