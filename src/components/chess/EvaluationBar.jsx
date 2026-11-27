import React from 'react';

export function EvaluationBar({ evaluation, orientation = 'white' }) {
  const { score, whitePercentage, label, status } = evaluation;

  // If orientation is black, flip the bar view
  const topPercent = orientation === 'white' ? (100 - whitePercentage) : whitePercentage;
  const bottomPercent = orientation === 'white' ? whitePercentage : (100 - whitePercentage);

  return (
    <div className="flex flex-col items-center justify-between h-full py-1">
      {/* Top score label */}
      <div className="text-[10px] font-mono font-bold text-slate-400 mb-1">
        {orientation === 'white' && score < 0 ? label : ''}
        {orientation === 'black' && score > 0 ? label : ''}
      </div>

      {/* Vertical Bar */}
      <div 
        className="w-3.5 flex-1 bg-slate-900 rounded-full overflow-hidden border border-slate-700/80 flex flex-col relative shadow-inner"
        title={`Evaluasi: ${label} (${status})`}
      >
        {/* Black side (top in white orientation) */}
        <div 
          style={{ height: `${topPercent}%` }} 
          className="w-full bg-slate-900 transition-all duration-500 ease-out" 
        />
        {/* White side (bottom in white orientation) */}
        <div 
          style={{ height: `${bottomPercent}%` }} 
          className="w-full bg-slate-200 transition-all duration-500 ease-out" 
        />
      </div>

      {/* Bottom score label */}
      <div className="text-[10px] font-mono font-bold text-slate-300 mt-1">
        {orientation === 'white' && score >= 0 ? label : ''}
        {orientation === 'black' && score <= 0 ? label : ''}
      </div>
    </div>
  );
}
