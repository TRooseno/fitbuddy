import { useState, useEffect } from "react";
import { X, Mic } from "lucide-react";

interface VoiceCommandModalProps {
  onClose: () => void;
}

export function VoiceCommandModal({ onClose }: VoiceCommandModalProps) {
  const [waveScale, setWaveScale] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaveScale((prev) => (prev === 1 ? 1.2 : 1));
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const recentCommands = [
    "Start HIIT workout",
    "Show this week's stats",
    "Record heart rate",
  ];

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-end sm:items-center justify-center">
      <div className="bg-gradient-to-br from-gray-900/95 to-gray-950/95 backdrop-blur-2xl rounded-t-[2rem] sm:rounded-[2rem] max-w-lg w-full p-8 pb-10 relative border-t border-gray-800 sm:border">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-gray-800/50 rounded-full transition-colors"
          aria-label="Close"
        >
          <X size={20} strokeWidth={2} />
        </button>

        <div className="text-center mb-10">
          <div className="relative inline-block mb-6">
            <div
              className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-20 blur-2xl transition-transform duration-500"
              style={{ transform: `scale(${waveScale})` }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-10 blur-3xl transition-transform duration-500 delay-150"
              style={{ transform: `scale(${waveScale * 1.3})` }}
            />
            <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-full p-8 shadow-2xl shadow-blue-500/30">
              <Mic size={40} strokeWidth={2} />
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-2">Listening...</h2>
          <p className="text-sm text-gray-400">Say your command clearly</p>
        </div>

        {/* Sound Wave Visualization */}
        <div className="flex justify-center items-end gap-1.5 h-20 mb-10 px-8">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-gradient-to-t from-blue-500 to-purple-600 rounded-full"
              style={{
                height: `${Math.random() * 70 + 30}%`,
                animation: `wave ${0.6 + Math.random() * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.04}s`,
              }}
            />
          ))}
        </div>

        {/* Recent Commands */}
        <div>
          <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Recent</p>
          <div className="space-y-2">
            {recentCommands.map((command, index) => (
              <div
                key={index}
                className="bg-gray-800/40 backdrop-blur-sm rounded-xl px-4 py-3 border border-gray-700/50 text-sm text-gray-300"
              >
                "{command}"
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes wave {
          0%, 100% { opacity: 0.3; transform: scaleY(0.5); }
          50% { opacity: 1; transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
