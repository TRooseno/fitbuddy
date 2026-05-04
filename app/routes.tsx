import { createBrowserRouter } from "react-router";
import { Dashboard } from "./components/Dashboard";
import { Workouts } from "./components/Workouts";
import { Profile } from "./components/Profile";
import { Accessibility } from "./components/Accessibility";
import { Stats } from "./components/Stats";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "workouts", Component: Workouts },
      { path: "profile", Component: Profile },
      { path: "accessibility", Component: Accessibility },
      { path: "stats", Component: Stats },
    ],
  },
]);
