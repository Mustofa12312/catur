import React, { useState, useMemo } from 'react';
import { Send, ClipboardCheck, AlertCircle, Sparkles, Trash2, ArrowRight } from 'lucide-react';
import { parseAIResponse } from '../../services/chess/moveParser';

export function MoveInputSection({
  engine,
  onApplyMove,
  isGameOver = false,
  isPaused = false,
  legalMovesUci = [],
  legalMovesSan = [],
  turnColor = 'White',
  activePlayer = null
}) {
  const [rawInput, setRawInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Real-time parsing of input text
  const parseResult = useMemo(() => {
    if (!rawInput.trim()) return null;
    return parseAIResponse(rawInput);
  }, [rawInput]);

  // Real-time move validation with chess engine
  const validationResult = useMemo(() => {
    if (!parseResult || !parseResult.success) return null;
    return engine.validateMove(parseResult.move);
  }, [parseResult, engine]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    setErrorMessage('');

    if (isGameOver) {
      setErrorMessage('Pertandingan telah selesai.');
      return;
    }
    if (isPaused) {
      setErrorMessage('Pertandingan sedang dijeda. Lanjutkan terlebih dahulu.');
      return;
    }

    if (!parseResult || !parseResult.success) {
      setErrorMessage(parseResult?.error || 'Tidak ada langkah yang terdeteksi. Silakan tempelkan jawaban AI.');
      return;
    }

    if (!validationResult || !validationResult.valid) {
      setErrorMessage(validationResult?.error || `Langkah "${parseResult.move}" adalah langkah ILEGAL.`);
      return;
    }

    try {
      onApplyMove(parseResult.move, parseResult.reason);
      setRawInput('');
      setErrorMessage('');
    } catch (err) {
      setErrorMessage(err.message || 'Gagal menerapkan langkah.');
    }
  };

  // Quick helper to insert sample AI responses
  const handleInsertQuickMove = (uciMove) => {
    setRawInput(`MOVE: ${uciMove}\nREASON: Langkah otomatis rekomendasi taktis.`);
  };

  return (
    <div className="bg-arena-card border border-arena-border rounded-xl p-4 space-y-3.5 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ClipboardCheck className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Hybrid Move Input (Copy & Paste)
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-[11px] text-slate-400">Menunggu:</span>
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
            {activePlayer?.name || turnColor}
          </span>
          {rawInput && (
            <button
              type="button"
              onClick={() => { setRawInput(''); setErrorMessage(''); }}
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center space-x-1 ml-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Bersihkan</span>
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Textarea */}
        <div className="relative">
          <textarea
            rows={4}
            value={rawInput}
            onChange={(e) => {
              setRawInput(e.target.value);
              setErrorMessage('');
            }}
            placeholder="Tempelkan seluruh jawaban dari AI di sini...&#10;Contoh:&#10;MOVE: e2e4&#10;REASON: Menguasai petak pusat dan membuka jalan gajah."
            disabled={isGameOver || isPaused}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none leading-relaxed disabled:opacity-50"
          />
        </div>

        {/* Real-time Parsed Status / Preview Box */}
        {parseResult && (
          <div className={`p-3 rounded-lg border text-xs transition-all ${
            parseResult.success && validationResult?.valid
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : parseResult.success && !validationResult?.valid
              ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              : 'bg-red-950/40 border-red-500/40 text-red-200'
          }`}>
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-slate-400">Langkah Terdeteksi:</span>
                  {parseResult.success ? (
                    <span className="px-2 py-0.5 rounded bg-slate-900 font-mono font-bold text-white border border-slate-700">
                      {parseResult.move} {validationResult?.move?.san ? `(${validationResult.move.san})` : ''}
                    </span>
                  ) : (
                    <span className="text-red-400 font-medium">Tidak terdeteksi</span>
                  )}
                  {parseResult.success && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      validationResult?.valid
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {validationResult?.valid ? 'LEGAL' : 'ILEGAL'}
                    </span>
                  )}
                </div>

                {parseResult.reason && (
                  <p className="text-[11px] text-slate-300 italic line-clamp-2">
                    &ldquo;{parseResult.reason}&rdquo;
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Error message */}
        {errorMessage && (
          <div className="flex items-center space-x-2 p-2.5 rounded-lg bg-red-950/60 border border-red-500/50 text-red-300 text-xs animate-shake">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Apply Move Button */}
        <button
          type="submit"
          disabled={!parseResult?.success || !validationResult?.valid || isGameOver || isPaused}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-600/20 active:scale-98 transition-all flex items-center justify-center space-x-2"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Terapkan Langkah Bidak</span>
        </button>

        {/* Quick Testing Move Suggestions */}
        {!isGameOver && !isPaused && legalMovesUci.length > 0 && (
          <div className="pt-1 flex items-center space-x-1.5 overflow-x-auto text-[11px] text-slate-400">
            <span className="text-[10px] text-slate-500 whitespace-nowrap">Coba Cepat:</span>
            {legalMovesUci.slice(0, 4).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleInsertQuickMove(m)}
                className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[10px] whitespace-nowrap transition-colors"
              >
                {m}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
