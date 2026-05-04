import { useEffect, useState } from "react";
import { ArrowLeft, Hand } from "lucide-react";

export function Workouts() {
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("tutorial") === "gesture") {
      setShowTutorial(true);
    }
  }, []);

  const gestures = [
    { title: "Start Workout", gesture: "→", desc: "Swipe right to left", color: "from-green-500 to-emerald-600" },
    { title: "Stop", gesture: "←", desc: "Swipe left to right", color: "from-red-500 to-rose-600" },
    { title: "Next Exercise", gesture: "↑", desc: "Swipe up", color: "from-blue-500 to-cyan-600" },
    { title: "Pause", gesture: "✋", desc: "Hold hand for 2s", color: "from-amber-500 to-orange-600" },
  ];

  if (showTutorial) {
    return (
      <div className="min-h-full bg-transparent text-white px-5 pt-8 pb-6">
        <button
          onClick={() => setShowTutorial(false)}
          className="mb-6 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="text-center mb-10">
          <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl mb-4 backdrop-blur-sm border border-purple-500/30">
            <Hand size={40} strokeWidth={2} />
          </div>
          <h1 className="text-2xl font-semibold mb-2">Gesture Control</h1>
          <p className="text-sm text-gray-400">Control FitBuddy with hand gestures</p>
        </div>

        <div className="space-y-4 mb-8">
          {gestures.map((gesture, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-700/50"
            >
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${gesture.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg flex-shrink-0`}>
                  {gesture.gesture}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-1">{gesture.title}</h3>
                  <p className="text-sm text-gray-400">{gesture.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full bg-gradient-to-br from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-medium hover:scale-[1.02] active:scale-98 transition-transform shadow-xl shadow-blue-500/20">
          Try Now
        </button>
      </div>
    );
  }

  const workoutPrograms = [
    { name: "Full Body", duration: "45 min", calories: 450, emoji: "🔥", gradient: "from-orange-500 to-red-600" },
    { name: "Core Strength", duration: "25 min", calories: 220, emoji: "💪", gradient: "from-blue-500 to-cyan-600" },
    { name: "Flexibility", duration: "30 min", calories: 180, emoji: "🧘", gradient: "from-purple-500 to-pink-600" },
    { name: "Cardio Blast", duration: "35 min", calories: 420, emoji: "⚡", gradient: "from-yellow-500 to-orange-600" },
  ];

  return (
    <div className="min-h-full bg-transparent text-white px-5 pt-8 pb-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-1">Workouts</h1>
        <p className="text-sm text-gray-400">Choose your training program</p>
      </div>

      <button
        onClick={() => setShowTutorial(true)}
        className="w-full mb-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl p-4 border border-purple-500/30 hover:border-purple-500/50 transition-all flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Hand size={20} strokeWidth={2} />
          <div className="text-left">
            <div className="text-sm font-medium">Gesture Tutorial</div>
            <div className="text-xs text-gray-400">Learn hand controls</div>
          </div>
        </div>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <div className="space-y-3">
        {workoutPrograms.map((program, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${program.gradient} rounded-3xl p-6 relative overflow-hidden hover:scale-[1.02] active:scale-98 transition-transform cursor-pointer shadow-xl`}
          >
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{program.name}</h3>
                  <div className="flex items-center gap-3 text-sm opacity-90">
                    <span>{program.duration}</span>
                    <span className="w-1 h-1 bg-white/60 rounded-full"></span>
                    <span>{program.calories} kcal</span>
                  </div>
                </div>
                <div className="text-3xl">{program.emoji}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
