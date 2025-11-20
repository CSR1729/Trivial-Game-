import React, { useState, useEffect, useCallback } from 'react';
import { Player, Category, TriviaQuestion, GameState } from './types';
import { CATEGORIES } from './constants';
import { fetchTriviaQuestion } from './services/geminiService';
import { PlayerList } from './components/PlayerList';
import { Scoreboard } from './components/Scoreboard';
import { QuizArea } from './components/QuizArea';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    status: 'SETUP',
    category: Category.MIXED,
    players: [],
    currentQuestion: null,
    isLoadingQuestion: false,
    isHintRevealed: false,
    history: []
  });

  // Setup Handlers
  const addPlayer = (name: string) => {
    const newPlayer: Player = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      score: 0,
      streak: 0
    };
    setGameState(prev => ({ ...prev, players: [...prev.players, newPlayer] }));
  };

  const removePlayer = (id: string) => {
    setGameState(prev => ({ ...prev, players: prev.players.filter(p => p.id !== id) }));
  };

  const startGame = async () => {
    if (gameState.players.length === 0) return;
    setGameState(prev => ({ ...prev, status: 'PLAYING' }));
    await loadNextQuestion();
  };

  // Game Logic Handlers
  const loadNextQuestion = useCallback(async () => {
    setGameState(prev => ({ ...prev, isLoadingQuestion: true, isHintRevealed: false, currentQuestion: null }));
    
    const question = await fetchTriviaQuestion(gameState.category, gameState.history);
    
    setGameState(prev => ({
      ...prev,
      currentQuestion: question,
      isLoadingQuestion: false,
      history: [...prev.history, question.question]
    }));
  }, [gameState.category, gameState.history]);

  const handleHintReveal = (playerId: string) => {
    setGameState(prev => {
      const updatedPlayers = prev.players.map(p => {
        if (p.id === playerId) {
          return { ...p, score: p.score - 0.5 };
        }
        return p;
      });
      return {
        ...prev,
        players: updatedPlayers,
        isHintRevealed: true
      };
    });
  };

  const handleAnswer = (playerId: string, isCorrect: boolean) => {
    setGameState(prev => {
      const updatedPlayers = prev.players.map(p => {
        if (p.id === playerId) {
          return {
            ...p,
            score: p.score + (isCorrect ? 1 : -1),
            streak: isCorrect ? p.streak + 1 : 0
          };
        }
        return p;
      });
      return {
        ...prev,
        players: updatedPlayers
      };
    });
  };

  // Render Setup Screen
  if (gameState.status === 'SETUP') {
    return (
      <div className="min-h-screen bg-game-dark p-4 md:p-8 flex flex-col items-center justify-center">
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 mb-4">
                Nexus Trivia
              </h1>
              <p className="text-slate-400 text-lg">
                The ultimate AI-powered party game. <br/>
                Gather your friends, cast to a TV, and compete.
              </p>
            </div>

            <div className="bg-game-card p-6 rounded-2xl border border-slate-700">
              <h3 className="text-white font-bold mb-4">Select Category</h3>
              <div className="grid grid-cols-2 gap-3">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setGameState(prev => ({ ...prev, category: cat.id }))}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      gameState.category === cat.id 
                        ? `${cat.color} border-transparent text-white shadow-lg scale-105` 
                        : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      <span>{cat.icon}</span> {cat.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            
            <Button 
              onClick={startGame} 
              disabled={gameState.players.length === 0} 
              size="lg" 
              className="w-full py-4 text-xl shadow-xl shadow-indigo-500/20"
            >
              Start Game Loop
            </Button>
          </div>

          <div>
            <PlayerList 
              players={gameState.players} 
              onAddPlayer={addPlayer} 
              onRemovePlayer={removePlayer} 
            />
          </div>
        </div>
      </div>
    );
  }

  // Render Game Screen
  return (
    <div className="min-h-screen bg-game-dark flex flex-col">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-slate-800 p-4 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <span className="text-game-primary">Nexus</span> Trivia
        </h1>
        <div className="flex items-center gap-4">
           <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm font-medium border border-slate-700">
             Mode: {CATEGORIES.find(c => c.id === gameState.category)?.label}
           </span>
           <Button variant="ghost" size="sm" onClick={() => setGameState(prev => ({...prev, status: 'SETUP'}))}>
             Exit
           </Button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
        {/* Main Quiz Area */}
        <div className="lg:col-span-8 lg:order-1 order-2">
          <QuizArea 
            question={gameState.currentQuestion}
            players={gameState.players}
            isHintRevealed={gameState.isHintRevealed}
            onRevealHint={handleHintReveal}
            onAnswer={handleAnswer}
            onNextQuestion={loadNextQuestion}
            isLoading={gameState.isLoadingQuestion}
          />
        </div>

        {/* Live Scoreboard Sidebar */}
        <div className="lg:col-span-4 lg:order-2 order-1 h-[200px] lg:h-[calc(100vh-120px)] sticky top-20">
          <Scoreboard players={gameState.players} />
        </div>
      </main>
    </div>
  );
};

export default App;
