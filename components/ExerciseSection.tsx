import React, { useState, useEffect } from 'react';
import { ExerciseItem } from '../types';
import { speakText } from '../utils/tts';
import { Volume2, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

interface Props {
  exercises: ExerciseItem[];
}

const ExerciseSection: React.FC<Props> = ({ exercises }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const currentExercise = exercises[currentIndex];

  useEffect(() => {
    resetExercise();
  }, [currentIndex, exercises]);

  const resetExercise = () => {
    setSelectedWords([]);
    // Shuffle words for display
    const shuffled = [...exercises[currentIndex].scrambled_words].sort(() => Math.random() - 0.5);
    setAvailableWords(shuffled);
    setStatus('idle');
  };

  const handleWordSelect = (word: string, index: number) => {
    if (status === 'correct') return;
    const newAvailable = [...availableWords];
    newAvailable.splice(index, 1);
    setAvailableWords(newAvailable);
    setSelectedWords([...selectedWords, word]);
    setStatus('idle');
  };

  const handleWordRemove = (word: string, index: number) => {
    if (status === 'correct') return;
    const newSelected = [...selectedWords];
    newSelected.splice(index, 1);
    setSelectedWords(newSelected);
    setAvailableWords([...availableWords, word]);
    setStatus('idle');
  };

  const checkAnswer = () => {
    const userAnswer = selectedWords.join(' ').toLowerCase();
    const cleanAnswer = currentExercise.answer.toLowerCase();

    if (userAnswer === cleanAnswer) {
      setStatus('correct');
      speakText(currentExercise.tts);
    } else {
      setStatus('incorrect');
    }
  };

  const nextExercise = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Loop back or finish? Let's loop for endless practice
      setCurrentIndex(0);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-800">
          Exercise {currentIndex + 1} of {exercises.length}
        </h3>
        <button 
          onClick={resetExercise}
          className="p-2 text-slate-500 hover:text-indigo-600 transition-colors"
          title="Reset"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="mb-8 min-h-[120px] flex flex-col items-center justify-center">
        <p className="text-sm text-slate-400 mb-2">Translate: <span className="italic text-slate-600">{currentExercise.translation}</span></p>
        
        {/* Answer Drop Area */}
        <div className="flex flex-wrap gap-2 justify-center p-4 w-full min-h-[60px] bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
          {selectedWords.length === 0 && (
            <span className="text-slate-400 text-sm select-none self-center">Tap words to build the sentence</span>
          )}
          {selectedWords.map((word, idx) => (
            <button
              key={`${word}-${idx}`}
              onClick={() => handleWordRemove(word, idx)}
              className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-medium shadow-sm hover:bg-indigo-200 transition-all animate-in fade-in zoom-in duration-200"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Word Bank */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {availableWords.map((word, idx) => (
          <button
            key={`${word}-${idx}`}
            onClick={() => handleWordSelect(word, idx)}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-sm hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md transition-all active:scale-95"
          >
            {word}
          </button>
        ))}
      </div>

      {/* Controls & Feedback */}
      <div className="flex flex-col items-center gap-4">
        {status === 'idle' && (
          <button
            onClick={checkAnswer}
            disabled={selectedWords.length === 0}
            className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Check Answer
          </button>
        )}

        {status === 'correct' && (
          <div className="flex flex-col items-center gap-3 animate-in slide-in-from-bottom-2">
            <div className="flex items-center gap-2 text-green-600 font-bold text-lg">
              <CheckCircle size={24} />
              <span>Correct!</span>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => speakText(currentExercise.tts)}
                className="p-3 bg-green-100 text-green-700 rounded-full hover:bg-green-200"
              >
                <Volume2 size={20} />
              </button>
              <button
                onClick={nextExercise}
                className="px-6 py-2 bg-slate-800 text-white rounded-full hover:bg-slate-700 font-medium"
              >
                Next Exercise
              </button>
            </div>
          </div>
        )}

        {status === 'incorrect' && (
          <div className="flex items-center gap-2 text-red-500 font-medium animate-in shake">
            <XCircle size={20} />
            <span>Try again.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseSection;