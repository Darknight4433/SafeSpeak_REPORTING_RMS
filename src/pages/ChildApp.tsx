import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import {
  Home,
  MessageCircle,
  Heart,
  Gamepad2,
  Calendar,
  Sparkles,
  Mic,
  Send,
  Video,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  RefreshCw,
  Wind,
  Shield,
  HelpCircle,
  Laptop
} from 'lucide-react';
import { DECISION_GAMES } from '@/data/decisionGames';
import { DecisionGame } from '@/types/safespeak';
import { lookupPairingSession, formatPairingCode, savePairedHost, getSavedPairedHost } from '@/lib/pairingService';

export const ChildApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'talk' | 'feel' | 'play' | 'myday'>('home');

  // Pairing State
  const [isPaired, setIsPaired] = useState(false);
  const [pairingInput, setPairingInput] = useState('');
  const [pairingLoading, setPairingLoading] = useState(false);
  const [pairingError, setPairingError] = useState<string | null>(null);
  const [laptopHost, setLaptopHost] = useState<string>('127.0.0.1:8765');

  // Check saved pairing on load
  useEffect(() => {
    const saved = getSavedPairedHost();
    if (saved) {
      setLaptopHost(`${saved.host}:${saved.port}`);
      setIsPaired(true);
    }
  }, []);

  // Talk Chat Messages
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'child'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: "Hi Alex! I'm your SafeSpeak AI companion. Whatever is on your mind today — school, friends, or something that felt tricky — I'm right here with you. How are you feeling right now?",
      time: '10:00 AM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  // Feel State
  const [selectedMood, setSelectedMood] = useState<string>('Calm');
  const [reflectionText, setReflectionText] = useState('');
  const [isSavedReflection, setIsSavedReflection] = useState(false);
  const [isBreathing, setIsBreathing] = useState(false);

  // Play State
  const [selectedGame, setSelectedGame] = useState<DecisionGame | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string>('start');
  const [gameFeedback, setGameFeedback] = useState<string | null>(null);

  // My Day Routine
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Morning positive intention & check-in', category: 'Routine', done: true },
    { id: '2', title: 'Attend afternoon classes', category: 'Education', done: true },
    { id: '3', title: '30-minute physical walk or recreation', category: 'Healthy Habit', done: false },
    { id: '4', title: 'Complete SafeSpeak decision story', category: 'Skill Practice', done: false },
    { id: '5', title: 'Review notes for counselor session', category: 'Continuity of Care', done: false }
  ]);

  const handlePair = async () => {
    setPairingLoading(true);
    setPairingError(null);
    try {
      const res = await lookupPairingSession(pairingInput);
      if (res.success && res.session) {
        setLaptopHost(`${res.session.host}:${res.session.port}`);
        savePairedHost(res.session.host, res.session.port, pairingInput);
        setIsPaired(true);
      } else {
        setPairingError(res.error || 'Pairing code not found or expired.');
      }
    } catch (err: any) {
      setPairingError(err.message || 'Error communicating with Firebase');
    } finally {
      setPairingLoading(false);
    }
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const userMsg = inputText.trim();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'child', text: userMsg, time: now }]);
    setInputText('');

    // Empathetic companion reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: "Thank you for sharing that with me. It takes courage to talk about how you feel. Do you want to talk more about what happened, or would you like to try a calming activity?",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start pb-24 font-sans text-slate-800">
      {/* Mobile Shell Container */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl flex flex-col relative border-x border-slate-200">
        
        {/* Top Header / Pairing Banner */}
        <header className="px-5 py-4 bg-emerald-700 text-white flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-base">
              🌱
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight">SafeSpeak</h1>
              <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isPaired ? 'bg-emerald-300' : 'bg-amber-300'}`} />
                {isPaired ? `AI Linked (${laptopHost})` : 'Awaiting Laptop Pairing'}
              </p>
            </div>
          </div>
          <a
            href="tel:1098"
            className="text-[11px] font-bold bg-rose-500 hover:bg-rose-600 text-white px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm"
          >
            <HelpCircle className="w-3 h-3" /> Helpline 1098
          </a>
        </header>

        {/* Pairing Code Banner (if not paired) */}
        {!isPaired && (
          <div className="m-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <Laptop className="w-4 h-4 text-emerald-600" />
                Pair with Laptop AI Server
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold">Firebase Broker</span>
            </div>
            <p className="text-[11px] text-emerald-700 leading-snug">
              Enter the 8-character code displayed in your laptop terminal:
            </p>
            <div className="flex gap-2">
              <Input
                value={pairingInput}
                onChange={(e) => {
                  setPairingInput(formatPairingCode(e.target.value));
                  setPairingError(null);
                }}
                placeholder="K7M4 - X9P2"
                maxLength={11}
                className="font-mono text-center font-bold text-sm tracking-wider uppercase bg-white border-emerald-300"
              />
              <Button
                onClick={handlePair}
                disabled={pairingLoading || pairingInput.length < 4}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 shrink-0"
              >
                {pairingLoading ? 'Linking...' : 'Pair AI'}
              </Button>
            </div>
            {pairingError && <p className="text-[11px] text-rose-500 font-medium">{pairingError}</p>}
          </div>
        )}

        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <main className="p-5 space-y-5 flex-1 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Good day, Alex 🌟</h2>
              <p className="text-xs text-slate-500">You are safe and supported here today.</p>
            </div>

            {/* AI Companion Card */}
            <div
              onClick={() => setActiveTab('talk')}
              className="p-5 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-600 text-white cursor-pointer shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">SafeSpeak AI Companion</h3>
                  <p className="text-[11px] text-emerald-100">Ready to listen without judgment</p>
                </div>
              </div>
              <p className="mt-3 text-xs italic text-emerald-50 leading-relaxed">
                "How did school go today? Pick up the mic whenever you want to talk."
              </p>
              <div className="mt-3">
                <span className="inline-block bg-white text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm">
                  Start Talking →
                </span>
              </div>
            </div>

            {/* Quick Feel Card */}
            <div
              onClick={() => setActiveTab('feel')}
              className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm cursor-pointer hover:border-emerald-300 transition-all"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-700">How are you feeling right now?</span>
                <span className="text-[11px] text-emerald-600 font-semibold">Check in →</span>
              </div>
              <div className="flex justify-between gap-1 text-xs">
                {['😄 Great', '😌 Calm', '😐 Okay', '😢 Down', '😤 Angry'].map((m) => (
                  <span key={m} className="px-2 py-1 bg-slate-100 rounded-lg text-[11px] text-slate-600">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Today's Routine Snapshot */}
            <div
              onClick={() => setActiveTab('myday')}
              className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm cursor-pointer hover:border-emerald-300 transition-all space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Today's Routine
                </span>
                <span className="text-xs font-bold text-emerald-600">2 of 5 Done</span>
              </div>
              <Progress value={40} className="h-2 bg-slate-100" />
            </div>

            {/* Recommended Decision Game */}
            <div
              onClick={() => {
                setSelectedGame(DECISION_GAMES[0]);
                setCurrentNodeId('start');
                setGameFeedback(null);
                setActiveTab('play');
              }}
              className="p-4 rounded-2xl bg-amber-50 border border-amber-200 cursor-pointer shadow-sm hover:border-amber-300 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🤝</span>
                <div>
                  <h4 className="text-xs font-bold text-amber-900">Today's Story: The Unexpected Argument</h4>
                  <p className="text-[11px] text-amber-700">Practice resolving friendship tension calmly</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-800" />
            </div>

            {/* Next Counselor Consultation */}
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-3">
              <Video className="w-5 h-5 text-emerald-700 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-900">Next Counselor Check-in</h4>
                <p className="text-[11px] text-emerald-700">Tomorrow at 4:30 PM with Dr. Sarah Jenkins</p>
              </div>
            </div>
          </main>
        )}

        {/* TAB 2: TALK */}
        {activeTab === 'talk' && (
          <main className="flex-1 flex flex-col p-4 animate-in fade-in duration-200">
            {/* Messages Scroll Area */}
            <div className="flex-1 space-y-3 overflow-y-auto mb-3 pr-1">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 ${m.sender === 'ai' ? 'justify-start' : 'justify-end'}`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs shrink-0 mt-1">
                      🤖
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm ${
                      m.sender === 'ai'
                        ? 'bg-slate-100 text-slate-800 rounded-tl-sm'
                        : 'bg-emerald-700 text-white rounded-tr-sm'
                    }`}
                  >
                    <p>{m.text}</p>
                    <span className="text-[9px] opacity-60 block mt-1 text-right">{m.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
              <Button
                type="button"
                size="icon"
                variant={isRecording ? 'destructive' : 'secondary'}
                onClick={() => setIsRecording(!isRecording)}
                className="rounded-full shrink-0 w-10 h-10 shadow-sm"
              >
                <Mic className="w-4 h-4" />
              </Button>
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Share how your day went..."
                className="rounded-full text-xs bg-slate-50 border-slate-200 h-10 px-4 focus-visible:ring-emerald-500"
              />
              <Button
                type="button"
                size="icon"
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shrink-0 w-10 h-10 shadow-sm"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </main>
        )}

        {/* TAB 3: FEEL */}
        {activeTab === 'feel' && (
          <main className="p-5 space-y-5 flex-1 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Feel & Reflect</h2>
              <p className="text-xs text-slate-500">Notice how you are doing without any judgment.</p>
            </div>

            {/* Mood Selector */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
              <h3 className="text-xs font-bold text-slate-800">How does your body and mind feel today?</h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: 'Joyful', emoji: '😄' },
                  { name: 'Calm', emoji: '😌' },
                  { name: 'Tired', emoji: '🥱' },
                  { name: 'Worried', emoji: '😟' },
                  { name: 'Angry', emoji: '😤' },
                  { name: 'Lonely', emoji: '🥺' }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedMood(item.name)}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      selectedMood === item.name
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold shadow-sm'
                        : 'border-slate-100 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-[11px]">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4-4-4 Box Breathing */}
            <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200 text-center space-y-3 shadow-sm">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-teal-800">
                <Wind className="w-4 h-4" /> 4-4-4 Calming Box Breathing
              </div>
              <div
                className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center bg-teal-200 transition-all duration-1000 ${
                  isBreathing ? 'scale-125 bg-teal-300' : 'scale-95'
                }`}
              >
                <span className="text-xs font-bold text-teal-900">
                  {isBreathing ? 'Breathe...' : 'Tap Below'}
                </span>
              </div>
              <Button
                onClick={() => setIsBreathing(!isBreathing)}
                size="sm"
                className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-xl"
              >
                {isBreathing ? 'Pause Exercise' : 'Start 2-Minute Breathing'}
              </Button>
            </div>

            {/* Reflection Journal */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
              <h3 className="text-xs font-bold text-slate-800">Daily Reflection Journal</h3>
              <p className="text-[11px] text-slate-500">
                What went well today, or what did you learn?
              </p>
              <textarea
                value={reflectionText}
                onChange={(e) => {
                  setReflectionText(e.target.value);
                  setIsSavedReflection(false);
                }}
                rows={3}
                placeholder="Write your personal thoughts here..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50"
              />
              <Button
                onClick={() => setIsSavedReflection(true)}
                disabled={!reflectionText.trim()}
                size="sm"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs rounded-xl"
              >
                {isSavedReflection ? '✓ Saved to SafeSpeak' : 'Save Reflection'}
              </Button>
            </div>
          </main>
        )}

        {/* TAB 4: PLAY */}
        {activeTab === 'play' && (
          <main className="p-5 space-y-4 flex-1 animate-in fade-in duration-200">
            {!selectedGame ? (
              <>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Decision Games</h2>
                  <p className="text-xs text-slate-500">
                    Practice communication and decision-making through branching interactive stories.
                  </p>
                </div>

                <div className="space-y-3">
                  {DECISION_GAMES.map((game) => (
                    <div
                      key={game.id}
                      onClick={() => {
                        setSelectedGame(game);
                        setCurrentNodeId('start');
                        setGameFeedback(null);
                      }}
                      className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-emerald-300 cursor-pointer transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-3xl p-2 rounded-xl bg-slate-50">{game.badge.icon}</span>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">{game.title}</h4>
                          <span className="text-[10px] font-semibold text-emerald-600 block">
                            {game.subtitle}
                          </span>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {game.description}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-4 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setSelectedGame(null)}
                    className="text-xs font-bold text-emerald-700 hover:underline"
                  >
                    ← All Games
                  </button>
                  <button
                    onClick={() => {
                      setCurrentNodeId('start');
                      setGameFeedback(null);
                    }}
                    className="text-xs text-slate-500 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" /> Restart
                  </button>
                </div>

                {/* Current Situation */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                    Situation
                  </span>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">
                    {selectedGame.nodes[currentNodeId]?.situation}
                  </p>
                </div>

                {/* Choices */}
                {!selectedGame.nodes[currentNodeId]?.isEnding ? (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Choose what to do:</span>
                    {selectedGame.nodes[currentNodeId]?.choices.map((choice) => (
                      <button
                        key={choice.id}
                        onClick={() => {
                          setGameFeedback(choice.feedback);
                          setCurrentNodeId(choice.nextNodeId);
                        }}
                        className="w-full text-left p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50/40 text-xs text-slate-800 font-medium transition-all shadow-sm"
                      >
                        {choice.text}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <span className="text-4xl block">{selectedGame.badge.icon}</span>
                    <h3 className="text-sm font-bold text-emerald-900">
                      Story Complete! Badge: {selectedGame.badge.name}
                    </h3>
                    <p className="text-xs text-emerald-800">{selectedGame.badge.description}</p>
                    {selectedGame.nodes[currentNodeId]?.reflectionQuestion && (
                      <div className="p-3 bg-white rounded-xl text-left border border-emerald-100">
                        <span className="text-[10px] font-bold text-emerald-700 uppercase">Reflection:</span>
                        <p className="text-xs text-slate-700 mt-1">
                          {selectedGame.nodes[currentNodeId]?.reflectionQuestion}
                        </p>
                      </div>
                    )}
                    <Button
                      onClick={() => setSelectedGame(null)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs rounded-xl"
                    >
                      Explore Another Activity
                    </Button>
                  </div>
                )}

                {/* Feedback Toast Card */}
                {gameFeedback && (
                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 leading-relaxed">
                    <span className="font-bold text-teal-800 block mb-0.5">SafeSpeak Insight:</span>
                    {gameFeedback}
                  </div>
                )}
              </div>
            )}
          </main>
        )}

        {/* TAB 5: MY DAY / SUPPORT */}
        {activeTab === 'myday' && (
          <main className="p-5 space-y-5 flex-1 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl font-bold text-slate-900">My Day & Support</h2>
              <p className="text-xs text-slate-500">
                Daily routines, progress milestones, and professional care.
              </p>
            </div>

            {/* Daily Routine */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-slate-800">Daily Routine Checklist</h3>
                <span className="text-xs font-bold text-emerald-600">
                  {tasks.filter((t) => t.done).length} of {tasks.length} Done
                </span>
              </div>
              <div className="space-y-2.5">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() =>
                      setTasks(tasks.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))
                    }
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer"
                  >
                    <Checkbox checked={task.done} className="data-[state=checked]:bg-emerald-600" />
                    <div>
                      <p
                        className={`text-xs ${
                          task.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                        }`}
                      >
                        {task.title}
                      </p>
                      <span className="text-[10px] text-slate-400">{task.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rehabilitation Timeline */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-xs font-bold text-slate-800">Reintegration Timeline</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <span>✅</span>
                  <div>
                    <strong className="block text-slate-800">Transition Home Complete</strong>
                    <span className="text-[11px] text-slate-500">Support plan activated</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span>✅</span>
                  <div>
                    <strong className="block text-slate-800">45-Day Routine Milestone</strong>
                    <span className="text-[11px] text-slate-500">Consistent check-ins</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span>⏳</span>
                  <div>
                    <strong className="block text-slate-800">Upcoming Counselor Review</strong>
                    <span className="text-[11px] text-slate-500">Scheduled tomorrow 4:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Consultation Box */}
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                <Video className="w-4 h-4 text-blue-600" /> Secure Video Room
              </div>
              <p className="text-xs text-blue-800">Dr. Sarah Jenkins (Rehabilitation Counselor)</p>
              <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-xl">
                Join Encrypted Video Session
              </Button>
            </div>

            {/* Urgent Confidential Request */}
            <Button
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-2 shadow-sm"
            >
              <AlertCircle className="w-4 h-4" /> Request Confidential Adult Support
            </Button>
          </main>
        )}

        {/* BOTTOM NAVIGATION BAR (5 TABS) */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 flex justify-around items-center py-2 z-40 shadow-lg">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              activeTab === 'home' ? 'text-emerald-700 font-bold' : 'text-slate-400'
            }`}
          >
            <Home className="w-5 h-5" />
            Home
          </button>
          <button
            onClick={() => setActiveTab('talk')}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              activeTab === 'talk' ? 'text-emerald-700 font-bold' : 'text-slate-400'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            Talk
          </button>
          <button
            onClick={() => setActiveTab('feel')}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              activeTab === 'feel' ? 'text-emerald-700 font-bold' : 'text-slate-400'
            }`}
          >
            <Heart className="w-5 h-5" />
            Feel
          </button>
          <button
            onClick={() => setActiveTab('play')}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              activeTab === 'play' ? 'text-emerald-700 font-bold' : 'text-slate-400'
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            Play
          </button>
          <button
            onClick={() => setActiveTab('myday')}
            className={`flex flex-col items-center gap-0.5 text-[10px] ${
              activeTab === 'myday' ? 'text-emerald-700 font-bold' : 'text-slate-400'
            }`}
          >
            <Calendar className="w-5 h-5" />
            My Day
          </button>
        </nav>
      </div>
    </div>
  );
};

export default ChildApp;
