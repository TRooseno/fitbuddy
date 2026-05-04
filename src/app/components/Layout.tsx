import { Outlet, useLocation, Link } from "react-router";
import { Home, Dumbbell, User } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/workouts", icon: Dumbbell, label: "Workouts" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white max-w-md mx-auto">
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-gray-900/80 backdrop-blur-xl border-t border-gray-800">
        <div className="flex justify-around items-center h-20 px-6 safe-area-bottom">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center gap-1.5 transition-all relative"
              >
                <div className={`p-2.5 rounded-2xl transition-all ${
                  isActive ? "bg-gradient-to-br from-blue-500 to-purple-600 scale-110" : ""
                }`}>
                  <Icon
                    size={22}
                    strokeWidth={2}
                    className={`transition-colors ${isActive ? "text-white" : "text-gray-400"}`}
                  />
                </div>
                <span className={`text-[10px] font-medium transition-colors ${
                  isActive ? "text-white" : "text-gray-500"
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
