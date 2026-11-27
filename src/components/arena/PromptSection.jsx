import React, { useState, useMemo } from 'react';
import { Copy, Check, MessageSquare, Code, Compass, Terminal } from 'lucide-react';
import { buildPrompt } from '../../services/prompt/promptBuilder';
import { copyToClipboard } from '../../utils/clipboard';

export function PromptSection({
  match,
  turn,
  turnColor,
  activePlayer,
  fen,
  legalMovesUci,
  legalMovesSan,
  moveNumber,
  promptTemplateKey = 'standard',
  customPromptTemplate = ''
}) {
  const [copiedType, setCopiedType] = useState(null); // 'full' | 'fen' | 'moves' | null

  // Generated dynamic prompt
  const generatedPrompt = useMemo(() => {
    return buildPrompt({
      matchId: match?.id,
      moveNumber,
      player: activePlayer,
      color: turnColor,
      fen,
      legalMovesUci,
      legalMovesSan,
      templateKey: promptTemplateKey,
      customTemplate: customPromptTemplate
    });
  }, [match, moveNumber, activePlayer, turnColor, fen, legalMovesUci, legalMovesSan, promptTemplateKey, customPromptTemplate]);

  const handleCopy = async (type, text) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    }
  };

  return (
    <div className="bg-arena-card border border-arena-border rounded-xl p-4 space-y-3.5 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            AI Prompt Generator
          </h3>
        </div>
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-slate-400">Giliran:</span>
          <span className={`px-2 py-0.5 rounded font-bold ${
            turn === 'w' ? 'bg-slate-200 text-slate-900' : 'bg-slate-900 text-white border border-slate-700'
          }`}>
            {activePlayer?.name || turnColor}
          </span>
        </div>
      </div>

      {/* Prompt Preview Box */}
      <div className="relative group">
        <pre className="bg-slate-950/90 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-300 max-h-36 overflow-y-auto whitespace-pre-wrap leading-relaxed select-all">
          {generatedPrompt}
        </pre>
      </div>

      {/* Copy Actions */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => handleCopy('full', generatedPrompt)}
          className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 active:scale-95 transition-all"
        >
          {copiedType === 'full' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              <span>Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Prompt</span>
            </>
          )}
        </button>

        <button
          onClick={() => handleCopy('fen', fen)}
          className="flex items-center justify-center space-x-1.5 py-2 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium border border-slate-700 transition-colors"
        >
          {copiedType === 'fen' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>FEN Disalin</span>
            </>
          ) : (
            <>
              <Code className="w-3.5 h-3.5 text-blue-400" />
              <span>Salin FEN</span>
            </>
          )}
        </button>

        <button
          onClick={() => handleCopy('moves', legalMovesUci.join(', '))}
          className="flex items-center justify-center space-x-1.5 py-2 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium border border-slate-700 transition-colors"
        >
          {copiedType === 'moves' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Langkah Disalin</span>
            </>
          ) : (
            <>
              <Compass className="w-3.5 h-3.5 text-purple-400" />
              <span>Langkah Legal ({legalMovesUci.length})</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
