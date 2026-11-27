import React, { useState, useEffect } from 'react';
import { X, ArrowRightLeft, Play, Sparkles, Sliders, User, Bot, Swords } from 'lucide-react';
import { playerRepository } from '../../services/storage/playerRepository';

export function NewMatchModal({ isOpen, onClose, onStartMatch }) {
  const [matchMode, setMatchMode] = useState('ai_vs_ai'); // 'ai_vs_ai' | 'human_vs_ai'
  const [humanColor, setHumanColor] = useState('w'); // 'w' | 'b'
  const [players, setPlayers] = useState([]);
  const [whitePlayerId, setWhitePlayerId] = useState('chatgpt');
  const [blackPlayerId, setBlackPlayerId] = useState('gemini');
  const [selectedAiId, setSelectedAiId] = useState('chatgpt');
  const [title, setTitle] = useState('');
  const [moveLimit, setMoveLimit] = useState(150);
  const [customFen, setCustomFen] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const list = playerRepository.getAll();
      setPlayers(list);
      if (list.length >= 2) {
        setWhitePlayerId(list[0].id);
        setBlackPlayerId(list[1].id);
        setSelectedAiId(list[0].id);
      }
    }
  }, [isOpen]);

  const whitePlayer = players.find(p => p.id === whitePlayerId) || players[0];
  const blackPlayer = players.find(p => p.id === blackPlayerId) || players[1];
  const aiOpponent = players.find(p => p.id === selectedAiId) || players[0];

  const handleSwap = () => {
    const temp = whitePlayerId;
    setWhitePlayerId(blackPlayerId);
    setBlackPlayerId(temp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let finalWhite;
    let finalBlack;
    let matchTitle = title.trim();

    const humanPlayer = {
      id: 'human',
      name: 'Anda (Human)',
      provider: 'Player',
      avatar: '👤',
      themeColor: '#3b82f6',
      description: 'Pengguna lokal manusia yang mengendalikan bidak secara langsung di papan catur.',
      isHuman: true
    };

    if (matchMode === 'human_vs_ai') {
      if (humanColor === 'w') {
        finalWhite = humanPlayer;
        finalBlack = aiOpponent;
      } else {
        finalWhite = aiOpponent;
        finalBlack = humanPlayer;
      }
      if (!matchTitle) {
        matchTitle = `${finalWhite.name} vs ${finalBlack.name}`;
      }
    } else {
      finalWhite = whitePlayer;
      finalBlack = blackPlayer;
      if (!matchTitle) {
        matchTitle = `${whitePlayer?.name || 'White'} vs ${blackPlayer?.name || 'Black'}`;
      }
    }

    onStartMatch({
      title: matchTitle,
      whitePlayer: finalWhite,
      blackPlayer: finalBlack,
      matchMode,
      humanColor: matchMode === 'human_vs_ai' ? humanColor : null,
      initialFen: customFen.trim() || undefined,
      moveLimit: parseInt(moveLimit, 10) || 150
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-arena-card border border-arena-border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-arena-border/70 bg-slate-900/60">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white">Mulai Pertandingan Baru</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Mode Switcher: AI vs AI OR Human vs AI */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setMatchMode('ai_vs_ai')}
              className={`flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-bold transition-all ${
                matchMode === 'ai_vs_ai'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>AI vs AI (Otomatis)</span>
            </button>

            <button
              type="button"
              onClick={() => setMatchMode('human_vs_ai')}
              className={`flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-bold transition-all ${
                matchMode === 'human_vs_ai'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Human (Anda) vs AI</span>
            </button>
          </div>

          {/* Conditional Match Setup based on Mode */}
          {matchMode === 'human_vs_ai' ? (
            <div className="space-y-4 p-4 rounded-xl bg-slate-900/40 border border-slate-800 animate-fadeIn">
              {/* Human Color Choice */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Anda Bermain Sebagai:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setHumanColor('w')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      humanColor === 'w'
                        ? 'bg-slate-200 text-slate-900 border-white ring-2 ring-blue-500/50'
                        : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <span>♔ Putih (White) — Melangkah Pertama</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHumanColor('b')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      humanColor === 'b'
                        ? 'bg-slate-950 text-white border-blue-500 ring-2 ring-blue-500/50'
                        : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <span>♚ Hitam (Black) — Menjawab</span>
                  </button>
                </div>
              </div>

              {/* AI Opponent Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Pilih Lawan AI:
                </label>
                <select
                  value={selectedAiId}
                  onChange={(e) => setSelectedAiId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                >
                  {players.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.avatar} {p.name} ({p.provider})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-400 mt-1">
                  Saat giliran Anda, Anda dapat menarik bidak langsung di papan. Saat giliran AI, salin prompt dan tempelkan jawaban AI.
                </p>
              </div>
            </div>
          ) : (
            /* AI vs AI Selection */
            <div className="space-y-3">
              <div className="grid grid-cols-5 gap-2 items-center">
                {/* White AI */}
                <div className="col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-300">
                    Pemain White (Putih)
                  </label>
                  <select
                    value={whitePlayerId}
                    onChange={(e) => setWhitePlayerId(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    {players.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.avatar} {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Swap Button */}
                <div className="col-span-1 flex justify-center pt-5">
                  <button
                    type="button"
                    onClick={handleSwap}
                    title="Tukar Sisi Putih & Hitam"
                    className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-transform active:scale-90"
                  >
                    <ArrowRightLeft className="w-4 h-4" />
                  </button>
                </div>

                {/* Black AI */}
                <div className="col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-300">
                    Pemain Black (Hitam)
                  </label>
                  <select
                    value={blackPlayerId}
                    onChange={(e) => setBlackPlayerId(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  >
                    {players.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.avatar} {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quick Match Presets */}
              <div className="flex items-center space-x-2 pt-1 overflow-x-auto pb-1 text-xs">
                <span className="text-slate-400 text-[11px] whitespace-nowrap">Rekomendasi:</span>
                <button
                  type="button"
                  onClick={() => { setWhitePlayerId('chatgpt'); setBlackPlayerId('gemini'); }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 whitespace-nowrap"
                >
                  ChatGPT vs Gemini
                </button>
                <button
                  type="button"
                  onClick={() => { setWhitePlayerId('claude'); setBlackPlayerId('deepseek'); }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 whitespace-nowrap"
                >
                  Claude vs DeepSeek
                </button>
              </div>
            </div>
          )}

          {/* Match Title */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-300">
              Judul Pertandingan (Opsional)
            </label>
            <input
              type="text"
              placeholder={matchMode === 'human_vs_ai' ? `Anda vs ${aiOpponent?.name || 'AI'}` : `${whitePlayer?.name || 'White'} vs ${blackPlayer?.name || 'Black'}`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Advanced toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center space-x-1.5 text-xs text-blue-400 hover:text-blue-300 font-medium"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{showAdvanced ? 'Sembunyikan Opsi Lanjutan' : 'Tampilkan Opsi Lanjutan (Batas Langkah / FEN)'}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 animate-fadeIn">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Batas Maksimal Langkah (Draw jika tercapai)
                </label>
                <input
                  type="number"
                  min="20"
                  max="300"
                  value={moveLimit}
                  onChange={(e) => setMoveLimit(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Custom FEN Awal (Biarkan kosong untuk posisi standar)
                </label>
                <input
                  type="text"
                  placeholder="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
                  value={customFen}
                  onChange={(e) => setCustomFen(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-arena-border/70">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Mulai Bertanding</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
