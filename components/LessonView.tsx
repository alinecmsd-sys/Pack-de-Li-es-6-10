import React, { useState } from 'react';
import { Lesson } from '../types';
import { speakText } from '../utils/tts';
import ExerciseSection from './ExerciseSection';
import { Volume2, BookOpen, MessageSquare, Edit3 } from 'lucide-react';

interface Props {
  lesson: Lesson;
}

const LessonView: React.FC<Props> = ({ lesson }) => {
  const [activeTab, setActiveTab] = useState<'vocab' | 'phrases' | 'exercises'>('vocab');

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">Lesson {lesson.number}</span>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1">{lesson.title}</h1>
        <p className="text-slate-500 mt-2 text-lg">{lesson.description}</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab('vocab')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'vocab' 
              ? 'bg-white text-indigo-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <BookOpen size={18} />
          <span>Vocabulary</span>
        </button>
        <button
          onClick={() => setActiveTab('phrases')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'phrases' 
              ? 'bg-white text-indigo-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <MessageSquare size={18} />
          <span>Phrases</span>
        </button>
        <button
          onClick={() => setActiveTab('exercises')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'exercises' 
              ? 'bg-white text-indigo-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Edit3 size={18} />
          <span>Exercises</span>
        </button>
      </div>

      {/* Content */}
      <div className="animate-in fade-in duration-300">
        
        {/* Vocabulary Grid */}
        {activeTab === 'vocab' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {lesson.vocabulary.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center cursor-pointer group"
                onClick={() => speakText(item.tts)}
              >
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                   <Volume2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">{item.word}</h3>
                <p className="text-slate-500">{item.translation}</p>
              </div>
            ))}
          </div>
        )}

        {/* Phrases List */}
        {activeTab === 'phrases' && (
          <div className="space-y-3">
            {lesson.phrases.map((phrase) => (
              <div 
                key={phrase.id}
                onClick={() => speakText(phrase.tts)}
                className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-200 cursor-pointer flex items-center justify-between group transition-all"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${
                      phrase.type === 'affirmative' ? 'bg-green-100 text-green-700' :
                      phrase.type === 'negative' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {phrase.type}
                    </span>
                  </div>
                  <p className="text-lg font-medium text-slate-800">{phrase.text}</p>
                  <p className="text-slate-500 text-sm">{phrase.translation}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <Volume2 size={20} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Exercises */}
        {activeTab === 'exercises' && (
          <ExerciseSection exercises={lesson.exercises} />
        )}
      </div>
    </div>
  );
};

export default LessonView;