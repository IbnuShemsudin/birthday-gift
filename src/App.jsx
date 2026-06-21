import React, { useState } from 'react';

// Adjusted for a charming, fun, and low-pressure vibe
const CAPSULES = [
  {
    id: 1,
    trigger: "Open first... 🌅",
    emoji: "🎂",
    title: "Happy Birthday! 🎉",
    content: "Since it's your special day, I wanted to build you something completely unique instead of just sending a basic text message. I hope your day is starting off incredibly well!",
    color: "from-amber-50 to-orange-100",
  },
  {
    id: 2,
    trigger: "Open when you need a laugh... 🥞",
    emoji: "🎬",
    title: "The Ultimate Debate",
    content: "Consider this a digital monument to that time we completely disagreed on a movie/food topic. I'm still technically right, of course, but since it's your birthday, I will officially let you win the argument for the next 24 hours.",
    color: "from-rose-50 to-pink-100",
  },
  {
    id: 3,
    trigger: "Open when you're bored later... 🧸",
    emoji: "🔮",
    title: "A Quick Prediction",
    content: "My code predicts that the year ahead is going to be your absolute best yet. You're driven, hilarious, and genuinely great to be around. Keep crushing it!",
    color: "from-purple-50 to-indigo-100",
  },
  {
    id: 4,
    trigger: "Open last... ✨",
    emoji: "☕",
    title: "Your Birthday Present 🎁",
    content: "The final capsule unlocks a real-world upgrade. Your birthday gift is a coffee, drink, or dinner on me at your favorite spot.\n\nLet me know when you're free this week to claim it!",
    color: "from-emerald-50 to-teal-100",
  }
];

export default function App() {
  const [activeCapsule, setActiveCapsule] = useState(null);
  const [hearts, setHearts] = useState([]);

  // Generates micro-interaction tap-to-pop hearts
  const triggerHearts = (e) => {
    const newHeart = {
      id: Date.now(),
      x: e.clientX || window.innerWidth / 2,
      y: e.clientY || window.innerHeight / 2
    };
    setHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setHearts((prev) => prev.filter(h => h.id !== newHeart.id));
    }, 1200);
  };

  return (
    <div className="min-h-screen text-slate-800 font-sans antialiased relative overflow-hidden select-none">
      
      {/* Tap Feedback Floating Particles */}
      {hearts.map(heart => (
        <span 
          key={heart.id}
          className="absolute text-2xl pointer-events-none animate-ping text-rose-500 z-50 transition-all duration-1000 ease-out"
          style={{ left: heart.x - 12, top: heart.y - 12 }}
        >
          ❤️
        </span>
      ))}

      {/* Hero Header */}
      <header className="px-6 pt-16 pb-8 text-center max-w-md mx-auto">
        <button 
          onClick={triggerHearts}
          className="text-5xl animate-bounce transform active:scale-95 transition-transform inline-block mb-4 focus:outline-hidden"
        >
          💝
        </button>
        {/* Replace [Her Name] with her actual name */}
        <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
          Happy Birthday,!
        </h1>
        <p className="mt-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          Tap a capsule to unlock it
        </p>
      </header>

      {/* Mobile Feed */}
      <main className="px-5 pb-24 max-w-md mx-auto flex flex-col gap-4">
        {CAPSULES.map((capsule) => (
          <button
            key={capsule.id}
            onClick={(e) => {
              triggerHearts(e);
              setActiveCapsule(capsule);
            }}
            className="w-full text-left p-5 rounded-2xl bg-white border border-slate-100 shadow-xs active:scale-[0.97] active:bg-slate-50 transition-all duration-200 flex items-center justify-between group focus:outline-hidden focus:ring-2 focus:ring-rose-400"
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl bg-slate-50 p-2 rounded-2xl group-hover:scale-110 transition-transform duration-200">
                {capsule.emoji}
              </span>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Capsule 0{capsule.id}
                </p>
                <h2 className="text-base font-bold text-slate-700 mt-0.5">
                  {capsule.trigger}
                </h2>
              </div>
            </div>
            <span className="text-slate-300 group-hover:text-rose-400 text-xl transition-colors pr-1">
              →
            </span>
          </button>
        ))}
      </main>

      {/* Native-feeling Bottom Sheet Modal */}
      {activeCapsule && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 backdrop-blur-sm animate-fade-in">
          
          {/* Dismiss Backdrop Tap */}
          <div className="absolute inset-0" onClick={() => setActiveCapsule(null)} />
          
          {/* Card Component utilizing custom v4.2 theme animations */}
          <div 
            className={`w-full max-w-md bg-gradient-to-br ${activeCapsule.color} border-t border-t-white rounded-t-[2.5rem] p-8 shadow-2xl z-10 transform translate-y-0 animate-slide-up max-h-[80vh] overflow-y-auto`}
          >
            {/* Native Sheet Pill Handle */}
            <div className="w-12 h-1.5 bg-slate-400/20 rounded-full mx-auto mb-6" onClick={() => setActiveCapsule(null)} />

            <div className="flex justify-between items-start mb-6">
              <span className="text-5xl">{activeCapsule.emoji}</span>
              <button 
                onClick={() => setActiveCapsule(null)}
                className="bg-white/80 hover:bg-white p-2.5 rounded-full text-slate-500 shadow-xs transition-colors focus:outline-hidden"
              >
                ✕
              </button>
            </div>

            <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight">
              {activeCapsule.title}
            </h3>
            
            <p className="text-slate-700 text-base leading-relaxed font-medium whitespace-pre-line">
              {activeCapsule.content}
            </p>

            <div className="mt-10 pt-4 border-t border-slate-900/5 text-center">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                Built entirely by hand just for you
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}