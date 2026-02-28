import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wind, 
  Timer as TimerIcon, 
  BookOpen, 
  PenTool, 
  LayoutGrid, 
  Leaf,
  ChevronRight,
  History as HistoryIcon,
  Sparkles,
  Calendar,
  Clock,
  MessageSquare,
  X as XIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { useSerenityState } from './hooks/useSerenityState';
import { SESSIONS } from './constants';
import { Session, Mood, SessionLog } from './types';

import Atmosphere from './components/Atmosphere';
import BreathingCircle from './components/BreathingCircle';
import Timer from './components/Timer';
import MoodSelector from './components/MoodSelector';
import SketchPad from './components/SketchPad';
import ThoughtDump from './components/ThoughtDump';
import ThemeSelector from './components/ThemeSelector';
import GuidedSessionPlayer from './components/GuidedSessionPlayer';
import AIJourneyGenerator from './components/AIJourneyGenerator';

type View = 'home' | 'breathing' | 'timer' | 'guided' | 'sketch' | 'mood-check' | 'thought-dump' | 'ai-generator' | 'journal' | 'history';

export default function App() {
  const { theme, setTheme, progress, addSessionLog } = useSerenityState();
  const [view, setView] = useState<View>('home');
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [moodBefore, setMoodBefore] = useState<Mood>(3);
  const [moodAfter, setMoodAfter] = useState<Mood>(3);
  const [sessionType, setSessionType] = useState<'guided' | 'breathing' | 'timer' | 'ai' | null>(null);
  const [isPostSession, setIsPostSession] = useState(false);
  const [reflection, setReflection] = useState('');
  const [thoughtDump, setThoughtDump] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');

  const isSessionActive = ['breathing', 'timer', 'guided'].includes(view) || (view === 'guided' && selectedSession);

  const startSessionFlow = (type: 'guided' | 'breathing' | 'timer' | 'ai', session?: Session) => {
    setSessionType(type);
    if (session) setSelectedSession(session);
    
    if (type === 'ai') {
      setView('ai-generator');
    } else {
      setView('mood-check');
    }
  };

  const handleMoodCheck = () => {
    if (view === 'mood-check' && !isPostSession) {
      setView('thought-dump');
    } else if (view === 'mood-check' && isPostSession) {
      setView('journal');
    }
  };

  const handleJournalSubmit = () => {
    const logData = {
      duration: selectedSession?.duration || 5,
      type: sessionType || 'meditation',
      title: selectedSession?.title || 'Daily Session',
      content: selectedSession?.content || '',
      prompt: aiPrompt,
      thoughtDump: thoughtDump,
      reflection,
      moodBefore,
      moodAfter
    };

    addSessionLog(logData);
    
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#2dd4bf', '#3b82f6', '#eab308']
    });

    setView('home');
    resetSession();
  };

  const resetSession = () => {
    setSessionType(null);
    setIsPostSession(false);
    setSelectedSession(null);
    setReflection('');
    setThoughtDump('');
    setAiPrompt('');
    setMoodBefore(3);
    setMoodAfter(3);
  };

  const finishSession = () => {
    setIsPostSession(true);
    setView('mood-check');
  };

  const getMoodLabel = (m: Mood) => {
    const labels = ['Stressed', 'Anxious', 'Neutral', 'Calm', 'Peaceful'];
    return labels[m - 1];
  };

  return (
    <div className={`min-h-screen theme-${theme} transition-all duration-1000`}>
      <Atmosphere theme={theme} />
      
      {/* Dim Overlay during sessions */}
      <div className="dim-overlay" style={{ opacity: isSessionActive ? 0.6 : 0 }} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-50">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-6"
        >
          <button onClick={() => setView('home')} className="flex items-center space-x-4 hover:opacity-80 transition-opacity group">
            <h1 className="text-3xl font-serif italic tracking-tighter group-hover:scale-105 transition-transform">Serenity</h1>
          </button>
          <div className="h-6 w-px bg-white/10" />
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                boxShadow: progress.streak > 0 ? ['0 0 10px #2dd4bf', '0 0 30px #2dd4bf', '0 0 10px #2dd4bf'] : 'none',
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className={`w-8 h-8 rounded-full flex items-center justify-center ${progress.streak > 0 ? 'bg-teal-500 text-white' : 'bg-white/5 text-white/20'}`}
            >
              <Leaf size={16} fill={progress.streak > 0 ? "currentColor" : "none"} />
            </motion.div>
            <span className={`text-sm font-mono font-bold ${progress.streak > 0 ? 'text-teal-500' : 'text-white/20'}`}>{progress.streak}</span>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-4"
        >
          <button 
            onClick={() => setView('history')}
            className={`p-3 rounded-full glass glass-hover ${view === 'history' ? 'bg-white/20 border-white/40' : ''}`}
          >
            <HistoryIcon size={20} />
          </button>
          <ThemeSelector current={theme} onSelect={setTheme} />
        </motion.div>
      </header>

      <main className="pt-32 pb-12 px-8 max-w-7xl mx-auto h-screen overflow-y-auto scrollbar-hide relative z-10">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {/* Main Actions */}
              <div className="lg:col-span-2 space-y-10">
                <section className="space-y-6">
                  <h2 className="text-xs uppercase tracking-[0.4em] opacity-30 px-2 font-medium">AI Personalized</h2>
                  <button 
                    onClick={() => startSessionFlow('ai')}
                    className="w-full glass p-10 rounded-[40px] flex items-center justify-between glass-hover group overflow-hidden relative"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Sparkles size={160} />
                    </div>
                    <div className="flex items-center space-x-8 relative z-10">
                      <div className="w-20 h-20 rounded-3xl bg-teal-500/10 flex items-center justify-center text-teal-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl shadow-teal-500/20">
                        <Sparkles size={40} />
                      </div>
                      <div className="text-left">
                        <h3 className="text-3xl font-serif italic mb-1">AI Journey</h3>
                        <p className="text-base opacity-40">A custom meditation crafted for your soul</p>
                      </div>
                    </div>
                    <ChevronRight size={28} className="opacity-20 group-hover:translate-x-3 group-hover:opacity-100 transition-all duration-500" />
                  </button>
                </section>

                <section className="space-y-6">
                  <h2 className="text-xs uppercase tracking-[0.4em] opacity-30 px-2 font-medium">Daily Practice</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <button 
                      onClick={() => startSessionFlow('breathing')}
                      className="glass p-10 rounded-[40px] flex flex-col items-start space-y-6 glass-hover group btn-float"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shadow-xl shadow-blue-500/10">
                        <Wind size={28} />
                      </div>
                      <div className="text-left">
                        <h3 className="text-2xl font-serif italic">Breathing</h3>
                        <p className="text-sm opacity-40">Find your natural rhythm</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => startSessionFlow('timer')}
                      className="glass p-10 rounded-[40px] flex flex-col items-start space-y-6 glass-hover group btn-float"
                      style={{ animationDelay: '1s' }}
                    >
                      <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform shadow-xl shadow-purple-500/10">
                        <TimerIcon size={28} />
                      </div>
                      <div className="text-left">
                        <h3 className="text-2xl font-serif italic">Silent Timer</h3>
                        <p className="text-sm opacity-40">The beauty of pure silence</p>
                      </div>
                    </button>
                  </div>
                </section>

                <section className="space-y-6">
                  <h2 className="text-xs uppercase tracking-[0.4em] opacity-30 px-2 font-medium">Guided Library</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SESSIONS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => startSessionFlow('guided', s)}
                        className="glass p-8 rounded-3xl flex items-center justify-between glass-hover group"
                      >
                        <div className="flex items-center space-x-5">
                          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity">
                            <BookOpen size={20} />
                          </div>
                          <div className="text-left">
                            <h4 className="font-serif italic text-lg">{s.title}</h4>
                            <div className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.2em] opacity-30">
                              <span>{s.category}</span>
                              <span>•</span>
                              <span>{s.duration}m</span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={18} className="opacity-0 group-hover:opacity-40 transition-all" />
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar Actions */}
              <div className="space-y-10">
                <section className="space-y-6">
                  <h2 className="text-xs uppercase tracking-[0.4em] opacity-30 px-2 font-medium">Creative Calm</h2>
                  <button 
                    onClick={() => setView('sketch')}
                    className="w-full glass p-10 rounded-[40px] flex flex-col items-center space-y-6 glass-hover group aspect-square justify-center relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-20 h-20 rounded-[32px] bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl shadow-emerald-500/20">
                      <PenTool size={40} />
                    </div>
                    <div className="text-center relative z-10">
                      <h3 className="text-2xl font-serif italic">Sketch Pad</h3>
                      <p className="text-sm opacity-40">Let your mind flow on canvas</p>
                    </div>
                  </button>
                </section>

                <section className="glass p-10 rounded-[40px] space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-5">
                    <HistoryIcon size={120} />
                  </div>
                  <div className="flex items-center justify-between relative z-10">
                    <h2 className="text-xs uppercase tracking-[0.4em] opacity-30 font-medium">Your Journey</h2>
                    <HistoryIcon size={16} className="opacity-20" />
                  </div>
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-end justify-between">
                      <div className="space-y-2">
                        <span className="text-5xl font-mono tracking-tighter text-teal-500">{progress.streak}</span>
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">Day Streak</p>
                      </div>
                      <div className="flex space-x-2">
                        {[...Array(7)].map((_, i) => (
                          <motion.div 
                            key={i} 
                            animate={{
                              height: i < progress.streak % 7 ? [24, 32, 24] : 24,
                              opacity: i < progress.streak % 7 ? 1 : 0.1,
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                            className={`w-2 rounded-full ${i < progress.streak % 7 ? 'bg-teal-500 shadow-[0_0_10px_#2dd4bf]' : 'bg-white'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="space-y-3">
                       <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] opacity-30">
                         <span>Total Sessions</span>
                         <span>{progress.logs?.length || 0}</span>
                       </div>
                    </div>
                  </div>
                </section>
              </div>
            </motion.div>
          )}

          {view === 'ai-generator' && (
            <motion.div
              key="ai-generator"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="h-full flex flex-col items-center justify-center"
            >
              <AIJourneyGenerator 
                currentMood={getMoodLabel(moodBefore)}
                onGenerated={(session, prompt) => {
                  setSelectedSession(session);
                  setAiPrompt(prompt);
                  setView('mood-check');
                }}
              />
              <button onClick={() => setView('home')} className="mt-10 text-xs uppercase tracking-[0.4em] opacity-30 hover:opacity-100 transition-opacity">Back to Home</button>
            </motion.div>
          )}

          {view === 'mood-check' && (
            <motion.div
              key="mood-check"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="h-full flex flex-col items-center justify-center space-y-20"
            >
              <MoodSelector 
                label={!isPostSession ? "How are you feeling before we begin?" : "How are you feeling now?"}
                value={!isPostSession ? moodBefore : moodAfter}
                onChange={!isPostSession ? setMoodBefore : setMoodAfter}
              />
              <button
                onClick={handleMoodCheck}
                className="px-16 py-5 rounded-full glass glass-hover uppercase tracking-[0.4em] text-sm font-medium shadow-2xl"
              >
                Continue
              </button>
            </motion.div>
          )}

          {view === 'thought-dump' && (
            <motion.div
              key="thought-dump"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col items-center justify-center space-y-12"
            >
              <ThoughtDump value={thoughtDump} onChange={setThoughtDump} />
              <button
                onClick={() => {
                  if (sessionType === 'breathing') setView('breathing');
                  else if (sessionType === 'timer') setView('timer');
                  else if (sessionType === 'guided' || sessionType === 'ai') setView('guided');
                }}
                className="px-16 py-5 rounded-full bg-white text-black hover:bg-white/90 transition-all uppercase tracking-[0.4em] text-sm font-bold shadow-2xl"
              >
                Begin Session
              </button>
            </motion.div>
          )}

          {view === 'journal' && (
            <motion.div
              key="journal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col items-center justify-center space-y-10 w-full max-w-2xl mx-auto"
            >
              <div className="text-center space-y-3">
                <h2 className="text-4xl font-serif italic">Journal Reflection</h2>
                <p className="text-sm opacity-30 uppercase tracking-[0.3em]">Capture the essence of your stillness</p>
              </div>
              <div className="w-full glass rounded-[40px] p-10 shadow-2xl">
                <textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="What did you discover in the silence?"
                  className="w-full h-56 bg-transparent border-none focus:ring-0 text-xl font-serif italic resize-none placeholder:opacity-10"
                />
              </div>
              <button
                onClick={handleJournalSubmit}
                className="px-16 py-5 rounded-full bg-white text-black hover:bg-white/90 transition-all uppercase tracking-[0.4em] text-sm font-bold shadow-2xl"
              >
                Save Reflection
              </button>
            </motion.div>
          )}

          {view === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10 pb-32"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-5xl font-serif italic">Your Journey</h2>
                <button onClick={() => setView('home')} className="p-3 glass rounded-full glass-hover"><XIcon size={24} /></button>
              </div>

              {(!progress.logs || progress.logs.length === 0) ? (
                <div className="glass p-20 rounded-[40px] text-center space-y-6">
                  <Calendar className="mx-auto opacity-10" size={64} />
                  <p className="opacity-30 italic text-lg">Your path is waiting to be walked.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {progress.logs.map((log) => (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="glass p-10 rounded-[40px] space-y-8 glass-hover"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-serif italic">{log.title}</h3>
                            <button
                              onClick={() => startSessionFlow(log.type as any, { id: log.id, title: log.title, duration: log.duration, content: log.content, category: 'AI Custom' })}
                              className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-teal-500 hover:text-teal-400 transition-colors bg-teal-500/5 px-4 py-2 rounded-full border border-teal-500/10"
                            >
                              <HistoryIcon size={12} />
                              <span>Experience Again</span>
                            </button>
                          </div>
                          <div className="flex items-center space-x-6 text-[10px] uppercase tracking-[0.2em] opacity-30">
                            <span className="flex items-center gap-2"><Calendar size={12} /> {new Date(log.date).toLocaleDateString()}</span>
                            <span className="flex items-center gap-2"><Clock size={12} /> {log.duration}m</span>
                            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5">{log.type}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 bg-white/5 p-4 rounded-3xl">
                          <div className="text-center">
                            <div className="text-[8px] uppercase tracking-[0.2em] opacity-30 mb-1">Before</div>
                            <div className="text-xs font-medium opacity-60">{getMoodLabel(log.moodBefore)}</div>
                          </div>
                          <ChevronRight size={14} className="opacity-10" />
                          <div className="text-center">
                            <div className="text-[8px] uppercase tracking-[0.2em] opacity-30 mb-1">After</div>
                            <div className="text-xs font-bold text-emerald-400">{getMoodLabel(log.moodAfter)}</div>
                          </div>
                        </div>
                      </div>

                      {log.prompt && (
                        <div className="space-y-3">
                          <div className="text-[10px] uppercase tracking-[0.3em] opacity-20 flex items-center gap-2">
                            <Sparkles size={12} className="text-teal-500" /> Original Intent
                          </div>
                          <p className="text-lg font-serif italic opacity-80">
                            "{log.prompt}"
                          </p>
                        </div>
                      )}

                      {log.content && (
                        <div className="space-y-3">
                          <div className="text-[10px] uppercase tracking-[0.3em] opacity-20 flex items-center gap-2">
                            <BookOpen size={12} className="text-teal-500" /> Meditation Script
                          </div>
                          <p className="text-base opacity-50 italic leading-relaxed line-clamp-2 hover:line-clamp-none transition-all duration-500 cursor-pointer">
                            {log.content}
                          </p>
                        </div>
                      )}

                      {log.thoughtDump && (
                        <div className="space-y-3 pt-6 border-t border-white/5">
                          <div className="text-[10px] uppercase tracking-[0.3em] opacity-20 flex items-center gap-2">
                            <PenTool size={12} /> Thought Dump
                          </div>
                          <p className="text-base opacity-50 italic leading-relaxed">
                            {log.thoughtDump}
                          </p>
                        </div>
                      )}

                      {log.reflection && (
                        <div className="space-y-3 pt-6 border-t border-white/5">
                          <div className="text-[10px] uppercase tracking-[0.3em] opacity-20 flex items-center gap-2">
                            <MessageSquare size={12} /> Reflection
                          </div>
                          <p className="text-lg font-serif italic opacity-80 leading-relaxed">
                            "{log.reflection}"
                          </p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {view === 'breathing' && (
            <motion.div
              key="breathing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center"
            >
              <BreathingCircle />
              <button
                onClick={finishSession}
                className="mt-24 px-10 py-4 rounded-full glass opacity-20 hover:opacity-100 transition-all text-xs uppercase tracking-[0.4em] font-medium"
              >
                End Session
              </button>
            </motion.div>
          )}

          {view === 'timer' && (
            <motion.div
              key="timer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center"
            >
              <Timer />
              <button
                onClick={finishSession}
                className="mt-24 px-10 py-4 rounded-full glass opacity-20 hover:opacity-100 transition-all text-xs uppercase tracking-[0.4em] font-medium"
              >
                End Session
              </button>
            </motion.div>
          )}

          {view === 'sketch' && (
            <motion.div
              key="sketch"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-serif italic">Sketch Pad</h2>
                <button onClick={() => setView('home')} className="p-3 glass rounded-full glass-hover"><XIcon size={24} /></button>
              </div>
              <div className="flex-1">
                <SketchPad />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {selectedSession && view === 'guided' && (
          <GuidedSessionPlayer 
            session={selectedSession} 
            onClose={finishSession} 
          />
        )}
      </main>

      {/* Navigation for mobile/tablet */}
      {view !== 'home' && view !== 'guided' && view !== 'sketch' && view !== 'history' && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
           <button 
            onClick={() => setView('home')}
            className="p-5 glass rounded-full glass-hover shadow-2xl"
          >
            <LayoutGrid size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
