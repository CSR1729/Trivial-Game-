import React, { useState } from 'react';
import { TriviaQuestion, Player } from '../types';
import { Button } from './Button';
import { Icons } from '../constants';

interface QuizAreaProps {
  question: TriviaQuestion | null;
  players: Player[];
  isHintRevealed: boolean;
  onRevealHint: (playerId: string) => void;
  onAnswer: (playerId: string, isCorrect: boolean) => void;
  onNextQuestion: () => void;
  isLoading: boolean;
}

export const QuizArea: React.FC<QuizAreaProps> = ({
  question,
  players,
  isHintRevealed,
  onRevealHint,
  onAnswer,
  onNextQuestion,
  isLoading
}) => {
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null);
  const [interactionMode, setInteractionMode] = useState<'ANSWER' | 'HINT' | null>(null);
  const [revealAnswer, setRevealAnswer] = useState(false);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] animate-pulse">
        <div className="w-16 h-16 border-4 border-game-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-semibold text-slate-400">Consulting the Oracle...</h2>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Ready for the next round?</h2>
        <Button onClick={onNextQuestion} size="lg" className="animate-bounce">Start Round</Button>
      </div>
    );
  }

  const handlePlayerSelect = (player: Player) => {
    if (interactionMode === 'HINT') {
      onRevealHint(player.id);
      setInteractionMode(null);
      setActivePlayerId(null);
    } else if (interactionMode === 'ANSWER') {
      setActivePlayerId(player.id);
    }
  };

  const handleJudge = (isCorrect: boolean) => {
    if (activePlayerId) {
      onAnswer(activePlayerId, isCorrect);
      if (isCorrect) {
        // If correct, we reveal the answer fully and prepare for next question
        setRevealAnswer(true);
      }
      // Reset selections
      setActivePlayerId(null);
      setInteractionMode(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Question Card */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-game-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-game-secondary/20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
             <span className="px-3 py-1 rounded-full bg-slate-700/50 text-xs font-bold uppercase tracking-wider text-slate-300 border border-slate-600">
              {question.category} • {question.difficulty}
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-8 drop-shadow-sm">
            {question.question}
          </h2>

          {/* Hint Section */}
          {(isHintRevealed || revealAnswer) && (
            <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-200 animate-fadeIn">
              <span className="font-bold mr-2">💡 Hint:</span> {question.hint}
            </div>
          )}

          {/* Answer Reveal (Final state after correct answer or give up) */}
          {revealAnswer && (
            <div className="mb-6 p-4 bg-game-success/20 border border-game-success/30 rounded-xl text-green-200 animate-fadeIn">
              <span className="font-bold mr-2">Answer:</span> {question.answer}
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {!revealAnswer && (
          <>
            <div className="flex flex-col gap-2">
              <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Actions</h3>
              <div className="flex gap-2">
                <Button 
                  variant="secondary" 
                  onClick={() => setInteractionMode(interactionMode === 'HINT' ? null : 'HINT')}
                  disabled={isHintRevealed}
                  className="flex-1"
                >
                  <Icons.Bulb /> <span className="ml-2">Buy Hint (-0.5)</span>
                </Button>
                <Button 
                  variant="primary" 
                  onClick={() => setInteractionMode(interactionMode === 'ANSWER' ? null : 'ANSWER')}
                  className="flex-1"
                >
                  <Icons.Users /> <span className="ml-2">Answer</span>
                </Button>
              </div>
            </div>
          </>
        )}
        
        {revealAnswer && (
           <div className="col-span-2">
              <Button onClick={() => {
                setRevealAnswer(false);
                onNextQuestion();
              }} variant="primary" className="w-full py-4 text-xl">
                Next Question →
              </Button>
           </div>
        )}
      </div>

      {/* Player Selection & Judgment Area */}
      {interactionMode && !revealAnswer && (
        <div className="bg-slate-800/80 backdrop-blur p-6 rounded-2xl border border-slate-600 animate-slideUp">
          <h3 className="text-center text-lg font-bold text-white mb-4">
            {activePlayerId 
              ? `Judging: ${players.find(p => p.id === activePlayerId)?.name}`
              : interactionMode === 'HINT' 
                ? "Who is buying the hint?" 
                : "Who is answering?"
            }
          </h3>
          
          {/* Reveal Answer to Judge if a player is selected for answering */}
          {activePlayerId && (
            <div className="mb-6 p-4 bg-indigo-900/40 border border-indigo-500/30 rounded-xl text-center animate-fadeIn">
               <p className="text-xs text-indigo-300 uppercase tracking-wider font-bold mb-1">Correct Answer</p>
               <p className="text-xl md:text-2xl font-black text-white">{question.answer}</p>
            </div>
          )}
          
          {!activePlayerId ? (
            <div className="flex flex-wrap justify-center gap-3">
              {players.map(player => (
                <button
                  key={player.id}
                  onClick={() => handlePlayerSelect(player)}
                  className="px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold transition-all transform hover:scale-105 active:scale-95 border-b-4 border-slate-900 hover:border-slate-800"
                >
                  {player.name}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => handleJudge(false)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-2 transition-transform hover:scale-105"
              >
                <Icons.X /> Wrong (-1)
              </button>
              <button
                onClick={() => handleJudge(true)}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-2 transition-transform hover:scale-105"
              >
                <Icons.Check /> Correct (+1)
              </button>
            </div>
          )}
           <button 
            onClick={() => {
              setInteractionMode(null);
              setActivePlayerId(null);
            }}
            className="w-full mt-4 text-slate-400 hover:text-white text-sm"
          >
            Cancel
          </button>
        </div>
      )}
       
       {/* Floating controls if answer revealed is not true but question is active and no interaction */}
       {!interactionMode && !revealAnswer && (
         <div className="flex justify-center">
            <button onClick={() => setRevealAnswer(true)} className="text-slate-500 hover:text-slate-300 text-sm underline">
              Give up? Reveal Answer
            </button>
         </div>
       )}

    </div>
  );
};