import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { NewMatchModal } from '../components/match/NewMatchModal';
import { DashboardView } from '../features/dashboard/DashboardView';
import { ArenaView } from '../features/arena/ArenaView';
import { PlayersView } from '../features/players/PlayersView';
import { MatchHistoryView } from '../features/match-history/MatchHistoryView';
import { StatisticsView } from '../features/statistics/StatisticsView';
import { SettingsView } from '../features/settings/SettingsView';
import { useChessGame } from '../hooks/useChessGame';
import { storage, STORAGE_KEYS } from '../services/storage/localStorage';
import { DEFAULT_SETTINGS } from '../constants/defaultPlayers';

export function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [newMatchModalOpen, setNewMatchModalOpen] = useState(false);

  // Settings in LocalStorage
  const [settings, setSettings] = useState(() => {
    return storage.get(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  });

  const handleUpdateSettings = (newSettings) => {
    setSettings(newSettings);
    storage.set(STORAGE_KEYS.SETTINGS, newSettings);
  };

  // Chess Game Hook
  const chessGameState = useChessGame(null, settings);

  const handleStartMatch = (matchConfig) => {
    chessGameState.startMatch(matchConfig);
    setActivePage('arena');
  };

  const handleToggleSound = () => {
    handleUpdateSettings({
      ...settings,
      soundEnabled: !settings.soundEnabled
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-arena-bg text-slate-100 selection:bg-blue-600 selection:text-white font-sans">
      {/* Top Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onNewMatch={() => setNewMatchModalOpen(true)}
        soundEnabled={settings.soundEnabled ?? true}
        onToggleSound={handleToggleSound}
      />

      {/* Main Content Pages */}
      <main className="flex-1">
        {activePage === 'dashboard' && (
          <DashboardView
            onNavigate={setActivePage}
            onStartNewMatch={() => setNewMatchModalOpen(true)}
            activeMatch={chessGameState.match}
          />
        )}

        {activePage === 'arena' && (
          <ArenaView
            gameState={chessGameState}
            settings={settings}
            onOpenNewMatchModal={() => setNewMatchModalOpen(true)}
          />
        )}

        {activePage === 'players' && (
          <PlayersView />
        )}

        {activePage === 'history' && (
          <MatchHistoryView />
        )}

        {activePage === 'statistics' && (
          <StatisticsView />
        )}

        {activePage === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* New Match Modal */}
      <NewMatchModal
        isOpen={newMatchModalOpen}
        onClose={() => setNewMatchModalOpen(false)}
        onStartMatch={handleStartMatch}
      />
    </div>
  );
}

export default App;
