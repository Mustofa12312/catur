import { useState, useEffect, useCallback, useRef } from 'react';
import { ChessEngine } from '../services/chess/chessEngine';
import { matchRepository } from '../services/storage/matchRepository';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

export function useChessGame(initialMatch = null, settings = {}) {
  const [match, setMatch] = useState(() => {
    if (initialMatch) return initialMatch;
    const active = matchRepository.getActiveMatch();
    if (active) return active;
    return null;
  });

  const [engine, setEngine] = useState(() => new ChessEngine(match?.currentFen));
  const [fen, setFen] = useState(() => engine.getFen());
  const [lastMove, setLastMove] = useState(null);
  const [moves, setMoves] = useState(() => match?.moves || []);
  const [isPaused, setIsPaused] = useState(false);
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [gameStatus, setGameStatus] = useState(() => engine.getGameStatus());
  const [captured, setCaptured] = useState(() => engine.getCapturedPieces());

  // Update sound settings
  useEffect(() => {
    sounds.setEnabled(settings.soundEnabled ?? true);
  }, [settings.soundEnabled]);

  // Synchronize active match changes to repository
  useEffect(() => {
    if (match) {
      matchRepository.saveActiveMatch(match);
      matchRepository.save(match);
    }
  }, [match]);

  // Trigger win confetti
  const triggerConfetti = useCallback(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  }, []);

  /**
   * Load or start a new match
   */
  const startMatch = useCallback((newMatchData) => {
    const freshEngine = new ChessEngine(newMatchData.initialFen);
    const startFen = freshEngine.getFen();

    const createdMatch = {
      id: newMatchData.id || `match_${Date.now()}`,
      title: newMatchData.title || `${newMatchData.whitePlayer.name} vs ${newMatchData.blackPlayer.name}`,
      whitePlayer: newMatchData.whitePlayer,
      blackPlayer: newMatchData.blackPlayer,
      initialFen: startFen,
      currentFen: startFen,
      status: 'in_progress', // 'in_progress' | 'completed' | 'paused'
      result: '*',
      resultReason: '',
      moves: [],
      moveLimit: newMatchData.moveLimit || 150,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setEngine(freshEngine);
    setFen(startFen);
    setMoves([]);
    setLastMove(null);
    setIsPaused(false);
    setGameStatus(freshEngine.getGameStatus());
    setCaptured(freshEngine.getCapturedPieces());
    setMatch(createdMatch);

    return createdMatch;
  }, []);

  /**
   * Execute move in the game
   */
  const makeMove = useCallback((moveInput, reason = '') => {
    if (isPaused) {
      throw new Error('Pertandingan sedang dijeda (Paused). Lanjutkan pertandingan untuk melangkah.');
    }

    if (gameStatus.isOver) {
      throw new Error('Pertandingan telah selesai.');
    }

    const currentTurn = engine.getTurn(); // 'w' or 'b'
    const activePlayer = currentTurn === 'w' ? match?.whitePlayer : match?.blackPlayer;

    const moveResult = engine.makeMove(moveInput);
    const newFen = engine.getFen();
    const newStatus = engine.getGameStatus();
    const newCaptured = engine.getCapturedPieces();

    // Play appropriate sound
    if (moveResult.isGameOver) {
      sounds.playGameOver();
      if (newStatus.winner && newStatus.winner !== 'Draw') {
        triggerConfetti();
      }
    } else if (moveResult.isCheck) {
      sounds.playCheck();
    } else if (moveResult.captured) {
      sounds.playCapture();
    } else {
      sounds.playMove();
    }

    const moveRecord = {
      id: `move_${Date.now()}_${moves.length + 1}`,
      moveNumber: Math.floor(moves.length / 2) + 1,
      playerId: activePlayer?.id || currentTurn,
      playerName: activePlayer?.name || (currentTurn === 'w' ? 'White' : 'Black'),
      color: currentTurn,
      uci: moveResult.uci,
      san: moveResult.san,
      fenBefore: moveResult.fenBefore,
      fenAfter: newFen,
      reason: reason || 'Tidak ada alasan yang diberikan.',
      timestamp: new Date().toISOString()
    };

    const updatedMoves = [...moves, moveRecord];

    // Check move limit
    let finalStatus = newStatus;
    if (!newStatus.isOver && match?.moveLimit && updatedMoves.length >= match.moveLimit * 2) {
      finalStatus = {
        isOver: true,
        result: '1/2-1/2',
        winner: 'Draw',
        reason: `Mencapai batas maksimum langkah (${match.moveLimit} langkah).`
      };
    }

    const updatedMatch = {
      ...match,
      currentFen: newFen,
      moves: updatedMoves,
      status: finalStatus.isOver ? 'completed' : 'in_progress',
      result: finalStatus.result,
      resultReason: finalStatus.reason,
      updatedAt: new Date().toISOString()
    };

    setFen(newFen);
    setMoves(updatedMoves);
    setLastMove({ from: moveResult.from, to: moveResult.to });
    setGameStatus(finalStatus);
    setCaptured(newCaptured);
    setMatch(updatedMatch);

    return { moveResult, updatedMatch };
  }, [engine, match, moves, isPaused, gameStatus, triggerConfetti]);

  /**
   * Undo last move
   */
  const undoLastMove = useCallback(() => {
    if (moves.length === 0) return false;

    const success = engine.undo();
    if (success) {
      const updatedMoves = moves.slice(0, -1);
      const newFen = engine.getFen();
      const prevMove = updatedMoves.length > 0 ? updatedMoves[updatedMoves.length - 1] : null;

      const updatedMatch = {
        ...match,
        currentFen: newFen,
        moves: updatedMoves,
        status: 'in_progress',
        result: '*',
        resultReason: '',
        updatedAt: new Date().toISOString()
      };

      setFen(newFen);
      setMoves(updatedMoves);
      setLastMove(prevMove ? { from: prevMove.uci.slice(0, 2), to: prevMove.uci.slice(2, 4) } : null);
      setGameStatus(engine.getGameStatus());
      setCaptured(engine.getCapturedPieces());
      setMatch(updatedMatch);

      sounds.playMove();
      return true;
    }
    return false;
  }, [engine, match, moves]);

  /**
   * Resign active player or specified color
   */
  const resign = useCallback((color) => {
    if (gameStatus.isOver) return;

    const resigningColor = color || (engine.getTurn() === 'w' ? 'White' : 'Black');
    const winner = resigningColor === 'White' ? 'Black' : 'White';
    const result = winner === 'White' ? '1-0' : '0-1';

    const finalStatus = {
      isOver: true,
      result,
      winner,
      reason: `${resigningColor} menyerah (Resigned). Kemenangan untuk ${winner}.`
    };

    const updatedMatch = {
      ...match,
      status: 'completed',
      result,
      resultReason: finalStatus.reason,
      updatedAt: new Date().toISOString()
    };

    sounds.playGameOver();
    triggerConfetti();
    setGameStatus(finalStatus);
    setMatch(updatedMatch);
  }, [engine, gameStatus, match, triggerConfetti]);

  /**
   * Agree on Draw
   */
  const declareDraw = useCallback((reason = 'Kesepakatan bersama (Mutual Agreement)') => {
    if (gameStatus.isOver) return;

    const finalStatus = {
      isOver: true,
      result: '1/2-1/2',
      winner: 'Draw',
      reason: `Remis karena ${reason}`
    };

    const updatedMatch = {
      ...match,
      status: 'completed',
      result: '1/2-1/2',
      resultReason: finalStatus.reason,
      updatedAt: new Date().toISOString()
    };

    sounds.playGameOver();
    setGameStatus(finalStatus);
    setMatch(updatedMatch);
  }, [gameStatus, match]);

  /**
   * Restart current match from start
   */
  const restartMatch = useCallback(() => {
    if (!match) return;
    startMatch({
      id: match.id,
      title: match.title,
      whitePlayer: match.whitePlayer,
      blackPlayer: match.blackPlayer,
      initialFen: match.initialFen,
      moveLimit: match.moveLimit
    });
  }, [match, startMatch]);

  /**
   * Toggle Pause
   */
  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  /**
   * Toggle Board Orientation
   */
  const toggleOrientation = useCallback(() => {
    setBoardOrientation(prev => prev === 'white' ? 'black' : 'white');
  }, []);

  return {
    match,
    engine,
    fen,
    moves,
    lastMove,
    isPaused,
    gameStatus,
    captured,
    boardOrientation,
    turn: engine.getTurn(),
    turnColor: engine.getTurnColor(),
    activePlayer: engine.getTurn() === 'w' ? match?.whitePlayer : match?.blackPlayer,
    legalMovesUci: engine.getLegalMovesUci(),
    legalMovesSan: engine.getLegalMovesSan(),
    startMatch,
    makeMove,
    undoLastMove,
    resign,
    declareDraw,
    restartMatch,
    togglePause,
    toggleOrientation,
    setBoardOrientation
  };
}
