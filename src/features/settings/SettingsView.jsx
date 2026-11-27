import React, { useState } from 'react';
import { Settings, Palette, Volume2, ShieldCheck, Database, RefreshCw, Upload, Download, Check } from 'lucide-react';
import { storage } from '../../services/storage/localStorage';
import { sounds } from '../../utils/sound';
import { PROMPT_TEMPLATES } from '../../services/prompt/promptTemplates';
import { downloadJsonFile } from '../../services/chess/pgnService';

export function SettingsView({ settings, onUpdateSettings }) {
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [importError, setImportError] = useState('');

  const themes = [
    { id: 'dark-slate', name: 'Dark Slate (Default)', dark: '#1e293b', light: '#334155' },
    { id: 'classic-green', name: 'Classic Green', dark: '#769656', light: '#eeeed2' },
    { id: 'wood', name: 'Warm Wood', dark: '#b58863', light: '#f0d9b5' },
    { id: 'ocean-blue', name: 'Ocean Blue', dark: '#1e40af', light: '#93c5fd' }
  ];

  const handleTestSound = () => {
    sounds.playMove();
    setTimeout(() => sounds.playCheck(), 200);
  };

  const handleExportBackup = () => {
    const data = storage.exportAll();
    downloadJsonFile(data, `ai_chess_arena_backup_${new Date().toISOString().slice(0, 10)}.json`);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        storage.importAll(parsed);
        alert('Data berhasil diimpor! Halaman akan dimuat ulang.');
        window.location.reload();
      } catch (err) {
        setImportError('File JSON tidak valid atau rusak.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetAllData = () => {
    if (confirm('PERINGATAN: Ini akan menghapus seluruh data pertandingan, pemain custom, dan pengaturan. Lanjutkan?')) {
      storage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
          <Settings className="w-6 h-6 text-blue-400" />
          <span>Pengaturan Arena</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Sesuaikan tema visual papan catur, audio suara langkah, template prompt AI, dan cadangan data.
        </p>
      </div>

      {/* Board Theme Settings */}
      <div className="bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-white">Tema Visual Papan Catur</h2>
          </div>
          <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-xs font-semibold text-slate-300">Mode 3D (Staunton):</span>
            <input
              type="checkbox"
              checked={settings.is3D ?? true}
              onChange={(e) => onUpdateSettings({ ...settings, is3D: e.target.checked })}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => onUpdateSettings({ ...settings, boardTheme: t.id })}
              className={`p-3 rounded-xl border text-left transition-all ${
                settings.boardTheme === t.id
                  ? 'border-blue-500 bg-blue-500/10 shadow-md shadow-blue-500/20 ring-2 ring-blue-500/30'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="w-full h-12 rounded-lg overflow-hidden flex border border-slate-700 mb-2">
                <div style={{ backgroundColor: t.light }} className="w-1/2 h-full" />
                <div style={{ backgroundColor: t.dark }} className="w-1/2 h-full" />
              </div>
              <div className="text-xs font-bold text-white truncate">{t.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Audio & Sound Effects */}
      <div className="bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Volume2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">Efek Suara Sintetis (Web Audio API)</h2>
          </div>
          <button
            type="button"
            onClick={handleTestSound}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700"
          >
            Tes Bunyi
          </button>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div>
            <div className="text-xs font-bold text-white">Bunyi Langkah & Skak</div>
            <div className="text-[11px] text-slate-400">Putar nada halus saat bidak bergerak, memakan lawan, atau checkmate.</div>
          </div>
          <input
            type="checkbox"
            checked={settings.soundEnabled ?? true}
            onChange={(e) => onUpdateSettings({ ...settings, soundEnabled: e.target.checked })}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-900 cursor-pointer"
          />
        </div>
      </div>

      {/* Prompt Template Settings */}
      <div className="bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4 shadow-xl">
        <h2 className="text-base font-bold text-white">Template Prompt Bawaan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {Object.values(PROMPT_TEMPLATES).map((tmpl) => (
            <button
              key={tmpl.id}
              onClick={() => onUpdateSettings({ ...settings, selectedPromptTemplate: tmpl.id })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                settings.selectedPromptTemplate === tmpl.id
                  ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/30'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-bold text-white">{tmpl.name}</div>
              <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{tmpl.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Backup, Export & Restore */}
      <div className="bg-arena-card border border-arena-border rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center space-x-2">
          <Database className="w-5 h-5 text-purple-400" />
          <h2 className="text-base font-bold text-white">Cadangan & Pemulihan Data</h2>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Seluruh data tersimpan secara lokal pada browser ini. Anda dapat mencadangkan seluruh data pertandingan dan pemain ke file JSON untuk dipindahkan ke komputer lain atau disimpan dengan aman.
        </p>

        {importError && (
          <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-300 text-xs">
            {importError}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExportBackup}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Semua Data (.JSON)</span>
          </button>

          <label className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            <span>Impor Cadangan (.JSON)</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>

          <button
            onClick={handleResetAllData}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-red-950/50 hover:bg-red-900/60 text-red-400 hover:text-red-300 text-xs font-semibold border border-red-500/30 transition-colors ml-auto"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Data Pabrik</span>
          </button>
        </div>
      </div>
    </div>
  );
}
