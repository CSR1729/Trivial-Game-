import React from 'react';
import { Player } from '../types';
import { Icons } from '../constants';

interface ScoreboardProps {
  players: Player[];
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ players }) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="bg-game-card rounded-2xl shadow-xl border border-slate-700 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-700 bg-slate-800/50">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Icons.Trophy /> Leaderboard
        </h2>
      </div>
      
      <div className="overflow-y-auto flex-1 p-2 space-y-2">
        {sortedPlayers.map((player, index) => (
          <div 
            key={player.id}
            className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
              index === 0 ? 'bg-yellow-500/10 border-yellow-500/50' : 'bg-slate-800 border-slate-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`
                w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm
                ${index === 0 ? 'bg-yellow-500 text-black' : 'bg-slate-700 text-slate-300'}
              `}>
                {index + 1}
              </div>
              <div className="flex flex-col">
                <span className={`font-bold ${index === 0 ? 'text-yellow-400' : 'text-white'}`}>
                  {player.name}
                </span>
                {player.streak > 1 && (
                  <span className="text-[10px] uppercase tracking-wider text-game-secondary font-bold">
                    🔥 {player.streak} Streak
                  </span>
                )}
              </div>
            </div>
            <div className="text-xl font-black text-white">
              {player.score} <span className="text-xs font-medium text-slate-400">pts</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
