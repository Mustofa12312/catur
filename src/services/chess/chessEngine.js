import { Chess } from 'chess.js';

/**
 * ChessEngine Service
 * High-level wrapper over chess.js providing UCI/SAN execution, legal move validation,
 * FEN management, captured pieces calculation, and state evaluation.
 */
export class ChessEngine {
  constructor(fen) {
    this.game = new Chess(fen);
  }

  /**
   * Reset game to starting position or specified FEN
   */
  reset(fen) {
    if (fen) {
      this.game.load(fen);
    } else {
      this.game.reset();
    }
  }

  /**
   * Get current FEN
   */
  getFen() {
    return this.game.fen();
  }

  /**
   * Get whose turn it is ('w' or 'b')
   */
  getTurn() {
    return this.game.turn();
  }

  /**
   * Get active color full name
   */
  getTurnColor() {
    return this.game.turn() === 'w' ? 'White' : 'Black';
  }

  /**
   * Get move count
   */
  getMoveNumber() {
    return Math.floor(this.game.history().length / 2) + 1;
  }

  /**
   * Get full list of legal moves in both UCI and SAN format
   */
  getLegalMoves() {
    const verboseMoves = this.game.moves({ verbose: true });
    return verboseMoves.map(m => ({
      from: m.from,
      to: m.to,
      uci: `${m.from}${m.to}${m.promotion || ''}`.toLowerCase(),
      san: m.san,
      piece: m.piece,
      captured: m.captured,
      promotion: m.promotion,
      flags: m.flags
    }));
  }

  /**
   * Get legal moves as UCI string array: ['e2e4', 'd2d4', ...]
   */
  getLegalMovesUci() {
    return this.getLegalMoves().map(m => m.uci);
  }

  /**
   * Get legal moves as SAN string array: ['e4', 'd4', 'Nf3', ...]
   */
  getLegalMovesSan() {
    return this.game.moves();
  }

  /**
   * Validates if a move is legal before executing.
   * Can accept UCI ('e2e4') or SAN ('e4', 'Nf3', 'O-O').
   */
  validateMove(moveInput) {
    if (!moveInput || typeof moveInput !== 'string') {
      return { valid: false, error: 'Input langkah tidak boleh kosong.' };
    }

    const cleaned = moveInput.trim();
    const legalMoves = this.getLegalMoves();

    // Check UCI exact match
    const uciMatch = legalMoves.find(m => m.uci.toLowerCase() === cleaned.toLowerCase());
    if (uciMatch) {
      return { valid: true, move: uciMatch, type: 'uci' };
    }

    // Check SAN match (e.g. 'e4', 'Nf3', 'Bxf7+', 'O-O')
    const sanMatch = legalMoves.find(m => m.san.toLowerCase() === cleaned.toLowerCase());
    if (sanMatch) {
      return { valid: true, move: sanMatch, type: 'san' };
    }

    // Check if user forgot promotion piece on promotion rank (e.g. e7e8 instead of e7e8q)
    const promoCheck = legalMoves.find(m => m.uci.toLowerCase().startsWith(cleaned.toLowerCase()) && m.promotion);
    if (promoCheck) {
      return { valid: true, move: promoCheck, type: 'uci_auto_promoted' };
    }

    const currentTurn = this.getTurnColor();
    return {
      valid: false,
      error: `Langkah "${cleaned}" adalah langkah ILEGAL pada posisi saat ini untuk ${currentTurn}.`
    };
  }

  /**
   * Executes a move on the board if legal.
   * Returns details of move made, or throws error if illegal.
   */
  makeMove(moveInput) {
    const validation = this.validateMove(moveInput);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const targetMove = validation.move;
    const fenBefore = this.getFen();

    // Execute move via chess.js
    const result = this.game.move({
      from: targetMove.from,
      to: targetMove.to,
      promotion: targetMove.promotion || 'q'
    });

    if (!result) {
      throw new Error(`Gagal mengeksekusi langkah ${moveInput}`);
    }

    const fenAfter = this.getFen();

    return {
      success: true,
      from: result.from,
      to: result.to,
      uci: `${result.from}${result.to}${result.promotion || ''}`.toLowerCase(),
      san: result.san,
      piece: result.piece,
      captured: result.captured,
      promotion: result.promotion,
      fenBefore,
      fenAfter,
      isCheck: this.game.inCheck(),
      isGameOver: this.isGameOver(),
      status: this.getGameStatus()
    };
  }

  /**
   * Undo last move
   */
  undo() {
    const undone = this.game.undo();
    return undone !== null;
  }

  /**
   * Check if game has ended
   */
  isGameOver() {
    return this.game.isGameOver();
  }

  /**
   * Comprehensive game status
   */
  getGameStatus() {
    if (this.game.isCheckmate()) {
      const winner = this.game.turn() === 'w' ? 'Black' : 'White';
      return {
        isOver: true,
        result: winner === 'White' ? '1-0' : '0-1',
        winner,
        reason: `Skakmat (Checkmate) - Kemenangan untuk ${winner}`
      };
    }
    if (this.game.isStalemate()) {
      return {
        isOver: true,
        result: '1/2-1/2',
        winner: 'Draw',
        reason: 'Remis karena Pat (Stalemate)'
      };
    }
    if (this.game.isThreefoldRepetition()) {
      return {
        isOver: true,
        result: '1/2-1/2',
        winner: 'Draw',
        reason: 'Remis karena Pengulangan Posisi 3 Kali (Threefold Repetition)'
      };
    }
    if (this.game.isInsufficientMaterial()) {
      return {
        isOver: true,
        result: '1/2-1/2',
        winner: 'Draw',
        reason: 'Remis karena Material Tidak Cukup (Insufficient Material)'
      };
    }
    if (this.game.isDraw()) {
      return {
        isOver: true,
        result: '1/2-1/2',
        winner: 'Draw',
        reason: 'Remis (50-move rule atau aturan remis lainnya)'
      };
    }

    return {
      isOver: false,
      result: '*',
      winner: null,
      inCheck: this.game.inCheck(),
      reason: this.game.inCheck() ? 'Sedang dalam posisi Check!' : 'Permainan sedang berlangsung'
    };
  }

  /**
   * Calculate captured pieces for both sides
   */
  getCapturedPieces() {
    const board = this.game.board();
    const initialCounts = {
      p: 8, n: 2, b: 2, r: 2, q: 1,
      P: 8, N: 2, B: 2, R: 2, Q: 1
    };

    const currentCounts = {
      p: 0, n: 0, b: 0, r: 0, q: 0,
      P: 0, N: 0, B: 0, R: 0, Q: 0
    };

    board.forEach(row => {
      row.forEach(square => {
        if (square) {
          const char = square.color === 'w' ? square.type.toUpperCase() : square.type.toLowerCase();
          if (currentCounts[char] !== undefined) {
            currentCounts[char]++;
          }
        }
      });
    });

    const whiteCaptured = []; // Black pieces captured by White
    const blackCaptured = []; // White pieces captured by Black

    // White pieces lost
    ['P', 'N', 'B', 'R', 'Q'].forEach(type => {
      const lost = initialCounts[type] - currentCounts[type];
      for (let i = 0; i < lost; i++) {
        blackCaptured.push(type.toLowerCase());
      }
    });

    // Black pieces lost
    ['p', 'n', 'b', 'r', 'q'].forEach(type => {
      const lost = initialCounts[type] - currentCounts[type];
      for (let i = 0; i < lost; i++) {
        whiteCaptured.push(type.toLowerCase());
      }
    });

    return { whiteCaptured, blackCaptured };
  }

  /**
   * Board representation for UI
   */
  getBoard() {
    return this.game.board();
  }

  /**
   * History of moves in SAN
   */
  getHistory() {
    return this.game.history();
  }
}
