import React, { useState } from 'react';
import { lessons } from './data/lessons';
import LessonView from './components/LessonView';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [activeLessonId, setActiveLessonId] = useState(lessons[0].id);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

  const handleLessonChange = (id: string) => {
    setActiveLessonId(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
          <GraduationCap size={28} />
          <span>English Hub</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky md:top-0 h-[calc(100vh-65px)] md:h-screen w-full md:w-72 bg-white border-r border-slate-200 z-10 flex flex-col transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        top-[65px] md:top-0
      `}>
        <div className="hidden md:flex items-center gap-3 p-6 border-b border-slate-100">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <GraduationCap size={24} />
          </div>
          <span className="font-bold text-xl text-slate-800">English Hub</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">Your Lessons</div>
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => handleLessonChange(lesson.id)}
              className={`w-full text-left p-3 rounded-lg flex items-center justify-between group transition-all ${
                activeLessonId === lesson.id 
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex flex-col">
                <span className="text-xs font-bold opacity-70 mb-0.5">Lesson {lesson.number}</span>
                <span className="font-medium truncate text-sm">{lesson.title}</span>
              </div>
              {activeLessonId === lesson.id && <ChevronRight size={16} />}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 text-center text-xs text-slate-400">
          Level A1-A2 • English
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto min-h-screen">
        <LessonView lesson={activeLesson} />
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-0 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default App;