import React from 'react';

/**
 * 3D Staunton Pieces Renderer
 * High-definition 3D rendered SVG chess pieces with depth gradients,
 * specular lighting, beveled bases, and ambient ground cast shadows.
 */

// Shared SVG Definitions for 3D materials
const Defs3D = () => (
  <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
    <defs>
      {/* White piece gradients (Ivory / Marble) */}
      <linearGradient id="whiteBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="35%" stopColor="#f3f4f6" />
        <stop offset="70%" stopColor="#d1d5db" />
        <stop offset="100%" stopColor="#9ca3af" />
      </linearGradient>

      <linearGradient id="whiteHighlight" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#9ca3af" stopOpacity="0.6" />
      </linearGradient>

      {/* Black piece gradients (Obsidian / Dark Titanium) */}
      <linearGradient id="blackBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4b5563" />
        <stop offset="40%" stopColor="#1f2937" />
        <stop offset="80%" stopColor="#111827" />
        <stop offset="100%" stopColor="#030712" />
      </linearGradient>

      <linearGradient id="blackHighlight" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor="#9ca3af" stopOpacity="0.8" />
        <stop offset="40%" stopColor="#4b5563" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
      </linearGradient>

      {/* Gold Trim for Royals */}
      <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="50%" stopColor="#eab308" />
        <stop offset="100%" stopColor="#854d0e" />
      </linearGradient>

      {/* 3D Drop Shadow filter */}
      <filter id="pieceShadow3D" x="-20%" y="-20%" width="150%" height="160%">
        <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.65" />
      </filter>
    </defs>
  </svg>
);

// Helper for piece wrapper with 3D drop-shadow and upright translation
const PieceContainer = ({ children, isWhite }) => (
  <div 
    className="w-full h-full flex items-center justify-center relative select-none transition-transform duration-150 hover:scale-105 active:scale-95"
    style={{
      filter: 'drop-shadow(0 6px 4px rgba(0, 0, 0, 0.55)) drop-shadow(0 2px 2px rgba(0,0,0,0.4))',
      transform: 'translateY(-6%)'
    }}
  >
    {children}
  </div>
);

// 3D PAWN
const Pawn3D = ({ isWhite }) => {
  const baseFill = isWhite ? 'url(#whiteBaseGrad)' : 'url(#blackBaseGrad)';
  const strokeColor = isWhite ? '#9ca3af' : '#111827';
  const highlightFill = isWhite ? 'url(#whiteHighlight)' : 'url(#blackHighlight)';

  return (
    <PieceContainer isWhite={isWhite}>
      <svg viewBox="0 0 100 100" className="w-[82%] h-[82%] overflow-visible">
        {/* Base shadow ellipse */}
        <ellipse cx="50" cy="88" rx="28" ry="6" fill="#000000" opacity="0.35" />
        
        {/* Base pedestal 3D */}
        <path d="M 24 86 C 24 80, 76 80, 76 86 C 76 92, 24 92, 24 86 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 30 80 L 70 80 L 64 74 L 36 74 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1" />
        
        {/* Stem 3D */}
        <path d="M 38 74 C 42 56, 42 46, 36 42 L 64 42 C 58 46, 58 56, 62 74 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Collar ring */}
        <ellipse cx="50" cy="42" rx="16" ry="4" fill={highlightFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Sphere head 3D with specular light */}
        <circle cx="50" cy="27" r="16" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        {/* Specular highlight */}
        <ellipse cx="44" cy="21" rx="6" ry="4" fill="#ffffff" opacity={isWhite ? 0.75 : 0.45} transform="rotate(-25 44 21)" />
      </svg>
    </PieceContainer>
  );
};

// 3D KNIGHT
const Knight3D = ({ isWhite }) => {
  const baseFill = isWhite ? 'url(#whiteBaseGrad)' : 'url(#blackBaseGrad)';
  const strokeColor = isWhite ? '#9ca3af' : '#111827';
  const highlightFill = isWhite ? 'url(#whiteHighlight)' : 'url(#blackHighlight)';

  return (
    <PieceContainer isWhite={isWhite}>
      <svg viewBox="0 0 100 100" className="w-[86%] h-[86%] overflow-visible">
        {/* Base shadow */}
        <ellipse cx="50" cy="88" rx="28" ry="6" fill="#000000" opacity="0.35" />
        {/* Pedestal */}
        <path d="M 24 86 C 24 80, 76 80, 76 86 C 76 92, 24 92, 24 86 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 28 80 L 72 80 L 65 72 L 35 72 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1" />

        {/* Horse Head 3D Profile */}
        <path 
          d="M 36 72 C 34 56, 26 48, 22 42 C 20 38, 24 34, 30 35 C 32 28, 38 18, 48 18 C 50 18, 52 14, 55 12 C 58 14, 57 20, 56 22 C 65 24, 76 34, 76 50 C 76 64, 68 70, 65 72 Z" 
          fill={baseFill} 
          stroke={strokeColor} 
          strokeWidth="1.5" 
        />
        {/* Mane 3D ridges */}
        <path d="M 48 22 C 58 26, 68 38, 70 54" stroke={isWhite ? '#ffffff' : '#9ca3af'} strokeWidth="2.5" fill="none" opacity="0.6" />
        {/* Snout & Jaw */}
        <path d="M 22 42 C 28 48, 36 46, 42 42" stroke={strokeColor} strokeWidth="1.5" fill="none" />
        {/* Eye */}
        <circle cx="38" cy="30" r="2.5" fill={isWhite ? '#1e293b' : '#60a5fa'} />
        {/* Specular gleam */}
        <ellipse cx="44" cy="24" rx="5" ry="3" fill="#ffffff" opacity={isWhite ? 0.7 : 0.35} />
      </svg>
    </PieceContainer>
  );
};

// 3D BISHOP
const Bishop3D = ({ isWhite }) => {
  const baseFill = isWhite ? 'url(#whiteBaseGrad)' : 'url(#blackBaseGrad)';
  const strokeColor = isWhite ? '#9ca3af' : '#111827';
  const highlightFill = isWhite ? 'url(#whiteHighlight)' : 'url(#blackHighlight)';

  return (
    <PieceContainer isWhite={isWhite}>
      <svg viewBox="0 0 100 100" className="w-[86%] h-[86%] overflow-visible">
        <ellipse cx="50" cy="88" rx="28" ry="6" fill="#000000" opacity="0.35" />
        <path d="M 24 86 C 24 80, 76 80, 76 86 C 76 92, 24 92, 24 86 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 30 80 L 70 80 L 64 72 L 36 72 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1" />
        <path d="M 38 72 C 43 56, 43 46, 38 42 L 62 42 C 57 46, 57 56, 62 72 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Collar */}
        <ellipse cx="50" cy="42" rx="17" ry="4" fill={highlightFill} stroke={strokeColor} strokeWidth="1.5" />

        {/* Mitre (Head) */}
        <path d="M 35 42 C 32 28, 42 16, 50 14 C 58 16, 68 28, 65 42 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        {/* Miter slit */}
        <path d="M 44 24 L 56 34" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
        {/* Finial top sphere */}
        <circle cx="50" cy="12" r="3.5" fill={isWhite ? 'url(#goldTrim)' : '#eab308'} stroke="#854d0e" strokeWidth="0.8" />
        {/* Specular */}
        <ellipse cx="44" cy="26" rx="4" ry="7" fill="#ffffff" opacity={isWhite ? 0.65 : 0.35} transform="rotate(-15 44 26)" />
      </svg>
    </PieceContainer>
  );
};

// 3D ROOK (CASTLE)
const Rook3D = ({ isWhite }) => {
  const baseFill = isWhite ? 'url(#whiteBaseGrad)' : 'url(#blackBaseGrad)';
  const strokeColor = isWhite ? '#9ca3af' : '#111827';
  const highlightFill = isWhite ? 'url(#whiteHighlight)' : 'url(#blackHighlight)';

  return (
    <PieceContainer isWhite={isWhite}>
      <svg viewBox="0 0 100 100" className="w-[84%] h-[84%] overflow-visible">
        <ellipse cx="50" cy="88" rx="28" ry="6" fill="#000000" opacity="0.35" />
        <path d="M 24 86 C 24 80, 76 80, 76 86 C 76 92, 24 92, 24 86 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 28 80 L 72 80 L 66 72 L 34 72 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1" />
        {/* Tower Body */}
        <path d="M 35 72 L 40 38 L 60 38 L 65 72 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        {/* Cornice */}
        <path d="M 32 38 L 68 38 L 70 30 L 30 30 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1.5" />
        {/* Crenellations (Battlements) */}
        <path d="M 30 30 L 30 20 L 38 20 L 38 25 L 46 25 L 46 20 L 54 20 L 54 25 L 62 25 L 62 20 L 70 20 L 70 30 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        {/* Specular shine */}
        <line x1="42" y1="36" x2="44" y2="70" stroke="#ffffff" strokeWidth="2.5" opacity={isWhite ? 0.7 : 0.3} strokeLinecap="round" />
      </svg>
    </PieceContainer>
  );
};

// 3D QUEEN
const Queen3D = ({ isWhite }) => {
  const baseFill = isWhite ? 'url(#whiteBaseGrad)' : 'url(#blackBaseGrad)';
  const strokeColor = isWhite ? '#9ca3af' : '#111827';
  const highlightFill = isWhite ? 'url(#whiteHighlight)' : 'url(#blackHighlight)';

  return (
    <PieceContainer isWhite={isWhite}>
      <svg viewBox="0 0 100 100" className="w-[90%] h-[90%] overflow-visible">
        <ellipse cx="50" cy="88" rx="30" ry="6" fill="#000000" opacity="0.35" />
        <path d="M 22 86 C 22 79, 78 79, 78 86 C 78 93, 22 93, 22 86 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 28 80 L 72 80 L 65 70 L 35 70 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1" />
        {/* Body Stem */}
        <path d="M 36 70 C 44 54, 44 44, 34 38 L 66 38 C 56 44, 56 54, 64 70 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Coronet Collar */}
        <ellipse cx="50" cy="38" rx="19" ry="4.5" fill={highlightFill} stroke={strokeColor} strokeWidth="1.5" />

        {/* Crown 5 Points with Pearl spheres */}
        <path d="M 31 38 L 26 22 L 38 29 L 50 18 L 62 29 L 74 22 L 69 38 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Pearls */}
        <circle cx="26" cy="20" r="3" fill="url(#goldTrim)" stroke="#854d0e" strokeWidth="0.8" />
        <circle cx="38" cy="27" r="3" fill="url(#goldTrim)" stroke="#854d0e" strokeWidth="0.8" />
        <circle cx="50" cy="16" r="3.5" fill="url(#goldTrim)" stroke="#854d0e" strokeWidth="0.8" />
        <circle cx="62" cy="27" r="3" fill="url(#goldTrim)" stroke="#854d0e" strokeWidth="0.8" />
        <circle cx="74" cy="20" r="3" fill="url(#goldTrim)" stroke="#854d0e" strokeWidth="0.8" />
        
        {/* Specular */}
        <ellipse cx="44" cy="52" rx="4" ry="10" fill="#ffffff" opacity={isWhite ? 0.65 : 0.3} />
      </svg>
    </PieceContainer>
  );
};

// 3D KING
const King3D = ({ isWhite }) => {
  const baseFill = isWhite ? 'url(#whiteBaseGrad)' : 'url(#blackBaseGrad)';
  const strokeColor = isWhite ? '#9ca3af' : '#111827';
  const highlightFill = isWhite ? 'url(#whiteHighlight)' : 'url(#blackHighlight)';

  return (
    <PieceContainer isWhite={isWhite}>
      <svg viewBox="0 0 100 100" className="w-[92%] h-[92%] overflow-visible">
        <ellipse cx="50" cy="88" rx="30" ry="6" fill="#000000" opacity="0.35" />
        <path d="M 22 86 C 22 79, 78 79, 78 86 C 78 93, 22 93, 22 86 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 28 80 L 72 80 L 65 70 L 35 70 Z" fill={highlightFill} stroke={strokeColor} strokeWidth="1" />
        {/* Royal Robe Stem */}
        <path d="M 36 70 C 44 54, 44 42, 34 36 L 66 36 C 56 42, 56 54, 64 70 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Imperial Collar */}
        <ellipse cx="50" cy="36" rx="20" ry="4.5" fill={highlightFill} stroke={strokeColor} strokeWidth="1.5" />

        {/* Crown Arches */}
        <path d="M 30 36 C 28 22, 40 18, 50 18 C 60 18, 72 22, 70 36 Z" fill={baseFill} stroke={strokeColor} strokeWidth="1.5" />
        
        {/* Cross Finial (Gold) */}
        <path 
          d="M 48 6 L 52 6 L 52 10 L 56 10 L 56 14 L 52 14 L 52 18 L 48 18 L 48 14 L 44 14 L 44 10 L 48 10 Z" 
          fill="url(#goldTrim)" 
          stroke="#854d0e" 
          strokeWidth="0.8" 
        />
        
        {/* Specular */}
        <ellipse cx="44" cy="50" rx="4" ry="11" fill="#ffffff" opacity={isWhite ? 0.65 : 0.3} />
      </svg>
    </PieceContainer>
  );
};

export { Defs3D };

export const pieces3D = {
  wP: () => <Pawn3D isWhite={true} />,
  wR: () => <Rook3D isWhite={true} />,
  wN: () => <Knight3D isWhite={true} />,
  wB: () => <Bishop3D isWhite={true} />,
  wQ: () => <Queen3D isWhite={true} />,
  wK: () => <King3D isWhite={true} />,
  bP: () => <Pawn3D isWhite={false} />,
  bR: () => <Rook3D isWhite={false} />,
  bN: () => <Knight3D isWhite={false} />,
  bB: () => <Bishop3D isWhite={false} />,
  bQ: () => <Queen3D isWhite={false} />,
  bK: () => <King3D isWhite={false} />
};
