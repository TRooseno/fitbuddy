import { ArrowLeft, TrendingUp, Award, Calendar } from "lucide-react";
import { useNavigate } from "react-router";

export function Stats() {
  const navigate = useNavigate();

  const weeklyData = [
    { day: "Mon", steps: 8500, calories: 1234 },
    { day: "Tue", steps: 9200, calories: 1456 },
    { day: "Wed", steps: 7800, calories: 1123 },
    { day: "Thu", steps: 10500, calories: 1678 },
    { day: "Fri", steps: 8900, calories: 1345 },
    { day: "Sat", steps: 11200, calories: 1789 },
    { day: "Sun", steps: 6500, calories: 987 },
  ];

  const achievements = [
    { title: "Week Warrior", desc: "7-day streak", emoji: "🔥", color: "from-orange-500 to-red-600" },
    { title: "Step Master", desc: "100k steps this month", emoji: "👟", color: "from-blue-500 to-cyan-600" },
    { title: "Early Bird", desc: "Morning workouts", emoji: "🌅", color: "from-yellow-500 to-orange-600" },
  ];

  const maxSteps = Math.max(...weeklyData.map(d => d.steps));

  return (
    <div className="min-h-full bg-transparent text-white px-5 pt-8 pb-6">
      {/* Header */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="mb-8">
        <div className="inline-block p-5 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl mb-4 backdrop-blur-sm border border-green-500/30">
          <TrendingUp size={32} strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-semibold mb-1">Statistics</h1>
        <p className="text-sm text-gray-400">Track your progress</p>
      </div>

      {/* Weekly Overview */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-300">This Week</h2>
          <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
            View All
          </button>
        </div>

        {/* Steps Chart */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-700/50 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={16} className="text-blue-400" />
            <h3 className="text-sm font-medium">Daily Steps</h3>
          </div>
          <div className="flex items-end justify-between gap-2 h-32">
            {weeklyData.map((data, index) => {
              const height = (data.steps / maxSteps) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg transition-all hover:scale-105 cursor-pointer"
                      style={{ height: `${height}%`, minHeight: '8px' }}
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium opacity-0 hover:opacity-100 transition-opacity">
                        {data.steps.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{data.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm rounded-2xl p-4 border border-blue-500/30">
            <p className="text-xs text-gray-400 mb-1">Avg Steps</p>
            <p className="text-2xl font-semibold">9,086</p>
            <p className="text-xs text-green-400 mt-1">↑ 12% from last week</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm rounded-2xl p-4 border border-orange-500/30">
            <p className="text-xs text-gray-400 mb-1">Avg Calories</p>
            <p className="text-2xl font-semibold">1,373</p>
            <p className="text-xs text-green-400 mt-1">↑ 8% from last week</p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Award size={18} className="text-yellow-400" />
          <h2 className="text-lg font-medium text-gray-300">Achievements</h2>
        </div>
        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${achievement.color} rounded-2xl p-4 relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative z-10 flex items-center gap-4">
                <div className="text-3xl">{achievement.emoji}</div>
                <div className="flex-1">
                  <h3 className="font-medium mb-0.5">{achievement.title}</h3>
                  <p className="text-sm opacity-90">{achievement.desc}</p>
                </div>
                <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  ✓
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Goal */}
      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-5 border border-purple-500/30">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium">Monthly Goal</h3>
          <span className="text-xs text-gray-400">78%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-600 rounded-full transition-all"
            style={{ width: "78%" }}
          />
        </div>
        <p className="text-xs text-gray-400">234,567 / 300,000 steps</p>
      </div>
    </div>
  );
}
