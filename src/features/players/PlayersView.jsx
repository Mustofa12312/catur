import React, { useState, useEffect } from 'react';
import { Users, Plus, Edit, Trash2, RotateCcw, Sparkles, X, Check } from 'lucide-react';
import { playerRepository } from '../../services/storage/playerRepository';

export function PlayersView() {
  const [players, setPlayers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    provider: '',
    avatar: '🤖',
    description: '',
    systemPrompt: ''
  });

  const loadPlayers = () => {
    setPlayers(playerRepository.getAll());
  };

  useEffect(() => {
    loadPlayers();
  }, []);

  const handleOpenAdd = () => {
    setEditingPlayer(null);
    setFormData({
      name: '',
      provider: '',
      avatar: '🤖',
      description: '',
      systemPrompt: 'You are an elite chess engine grandmaster. Analyze deep tactical moves.'
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingPlayer(p);
    setFormData({
      name: p.name,
      provider: p.provider,
      avatar: p.avatar,
      description: p.description || '',
      systemPrompt: p.systemPrompt || ''
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingPlayer) {
      playerRepository.save({
        ...editingPlayer,
        ...formData
      });
    } else {
      playerRepository.save(formData);
    }

    setModalOpen(false);
    loadPlayers();
  };

  const handleDelete = (id) => {
    if (confirm('Hapus profil AI ini?')) {
      playerRepository.delete(id);
      loadPlayers();
    }
  };

  const handleResetDefaults = () => {
    if (confirm('Kembalikan semua daftar AI ke profil bawaan?')) {
      playerRepository.resetDefaults();
      loadPlayers();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
            <Users className="w-6 h-6 text-blue-400" />
            <span>Manajemen AI Contenders</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Konfigurasi profil, avatar, instruksi sistem (system prompt), dan provider AI catur Anda.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleResetDefaults}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Bawaan</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah AI Baru</span>
          </button>
        </div>
      </div>

      {/* AI Player Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {players.map((p) => (
          <div
            key={p.id}
            className="bg-arena-card border border-arena-border rounded-2xl p-5 space-y-4 hover:border-slate-600 transition-all shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl shadow-inner">
                    {p.avatar || '🤖'}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{p.name}</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {p.provider}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleOpenEdit(p)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                    title="Edit Profil"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800"
                    title="Hapus Profil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {p.description || 'Tidak ada deskripsi.'}
              </p>

              {p.systemPrompt && (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Instruksi Sistem
                  </span>
                  <p className="text-[11px] font-mono text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-800 line-clamp-3">
                    {p.systemPrompt}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>ID: <code className="text-slate-400">{p.id}</code></span>
              <span>Siap ditandingkan</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-arena-card border border-arena-border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-arena-border/70 bg-slate-900/60">
              <h2 className="text-lg font-bold text-white">
                {editingPlayer ? 'Edit Profil AI' : 'Tambah AI Baru'}
              </h2>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-1 space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">Emoji/Avatar</label>
                  <input
                    type="text"
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-center text-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="col-span-3 space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">Nama AI</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ChatGPT, Claude, Grok"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Provider / Perusahaan</label>
                <input
                  type="text"
                  placeholder="e.g. OpenAI, Anthropic, Google, xAI"
                  value={formData.provider}
                  onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Deskripsi Karakteristik</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Model taktis agresif dengan spesialisasi endgame."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">System Prompt</label>
                <textarea
                  rows={3}
                  placeholder="Instruksi sistem untuk AI..."
                  value={formData.systemPrompt}
                  onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-arena-border">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30"
                >
                  Simpan Profil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
