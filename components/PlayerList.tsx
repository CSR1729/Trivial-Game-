import React, { useState } from 'react';
import { Player } from '../types';
import { Button } from './Button';
import { Icons } from '../constants';

interface PlayerListProps {
  players: Player[];
  onAddPlayer: (name: string) => void;
  onRemovePlayer: (id: string) => void;
}

export const PlayerList: React.FC<PlayerListProps> = ({ players, onAddPlayer, onRemovePlayer }) => {
  const [newName, setNewName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      onAddPlayer(newName.trim());
      setNewName('');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-game-card p-6 rounded-2xl shadow-xl border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Icons.Users /> Players
        </h3>
        <span className="text-sm text-slate-400">{players.length} Joined</span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter player name..."
          className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-game-primary focus:border-transparent outline-none"
          autoFocus
        />
        <Button type="submit" disabled={!newName.trim()} size="sm">
          <Icons.Plus />
        </Button>
      </form>

      <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
        {players.length === 0 && (
          <div className="text-center py-8 text-slate-500 italic">
            No players yet. Add someone to start!
          </div>
        )}
        {players.map((player) => (
          <div 
            key={player.id} 
            className="flex items-center justify-between bg-slate-800/50 p-3 rounded-lg border border-slate-700 animate-pulse-fast-once"
            style={{ animationIterationCount: 1 }}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm`}>
                {player.name.charAt(0).toUpperCase()}
              </div>
              <span className="font-semibold text-slate-200">{player.name}</span>
            </div>
            <button 
              onClick={() => onRemovePlayer(player.id)}
              className="text-slate-500 hover:text-game-danger transition-colors p-2"
            >
              <Icons.Trash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
