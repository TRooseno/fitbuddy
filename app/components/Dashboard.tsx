import { useState } from "react";
import { Mic, Hand, Heart, Footprints, Flame, Sparkles, TrendingUp } from "lucide-react";
import { VoiceCommandModal } from "./VoiceCommandModal";
import { useNavigate } from "react-router";

export function Dashboard() {
  const navigate = useNavigate();
  const [showVoiceModal, setShowVoiceModal] = useState(false);

  const metrics = [
    { icon: Footprints, label: "Steps", value: "8,547", goal: "10,000", progress: 85, gradient: "from-blue-500 to-cyan-500" },
    { icon: Heart, label: "Heart Rate", value: "72", unit: "bpm", progress: 100, gradient: "from-red-500 to-pink-500" },
    { icon: Flame, label: "Calories", value: "1,234", unit: "kcal", progress: 62, gradient: "from-orange-500 to-amber-500" },
  ];

  const workouts = [
    { title: "Morning Yoga", duration: "20 min", intensity: "Low", emoji: "🧘" },
    { title: "HIIT Cardio", duration: "30 min", intensity: "High", emoji: "🔥" },
    { title: "Strength", duration: "45 min", intensity: "Medium", emoji: "💪" },
  ];

  return (
    <div className="min-h-full bg-transparent text-white px-5 pt-8 pb-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-sm text-gray-400 mb-1">Monday, May 4</p>
          <h1 className="text-3xl font-semibold">Good Morning 👋</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/stats")}
            className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl backdrop-blur-sm border border-green-500/30 hover:scale-105 transition-transform active:scale-95"
            aria-label="Statistics"
          >
            <TrendingUp size={20} strokeWidth={2} />
          </button>
          <button
            onClick={() => window.location.href = "/workouts?tutorial=gesture"}
            className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl backdrop-blur-sm border border-purple-500/30 hover:scale-105 transition-transform active:scale-95"
            aria-label="Gesture Tutorial"
          >
            <Hand size={20} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="mb-8">
        <h2 className="text-lg font-medium mb-4 text-gray-300">Today's Progress</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div
                key={index}
                className="min-w-[160px] snap-start"
              >
                <div className={`bg-gradient-to-br ${metric.gradient} rounded-3xl p-5 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="relative z-10">
                    <Icon size={24} strokeWidth={2} className="mb-3 opacity-90" />
                    <div className="text-3xl font-bold mb-1">{metric.value}</div>
                    <div className="text-xs opacity-80">{metric.label}</div>
                  </div>
                </div>
                {metric.progress && (
                  <div className="mt-2 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${metric.gradient} rounded-full transition-all`}
                      style={{ width: `${metric.progress}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended Workouts */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-300">For You</h2>
          <Sparkles size={16} className="text-yellow-400" />
        </div>
        <div className="space-y-3">
          {workouts.map((workout, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 hover:border-gray-600/50 transition-all active:scale-98"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center text-2xl">
                  {workout.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-0.5">{workout.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <span>{workout.duration}</span>
                    <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                    <span>{workout.intensity}</span>
                  </div>
                </div>
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 6L9 6M9 6L6 3M9 6L6 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Voice Button */}
      <button
        onClick={() => setShowVoiceModal(true)}
        className="fixed bottom-28 right-5 w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-2xl shadow-blue-500/30 hover:scale-110 transition-all active:scale-95 flex items-center justify-center z-50"
        aria-label="Voice Commands"
      >
        <Mic size={22} strokeWidth={2} />
      </button>

      {/* Voice Command Modal */}
      {showVoiceModal && <VoiceCommandModal onClose={() => setShowVoiceModal(false)} />}
    </div>
  );
}
