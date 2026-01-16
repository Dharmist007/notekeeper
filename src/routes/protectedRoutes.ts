import React from "react";
import type { ProtectedRoutesType } from "../types";
import { HomePage } from "@/pages/protected";

// Import components from new module-based structure
const Dashboard = React.lazy(() => import("../pages/protected/dashboard"));

// Define protected route paths
// Add more protected route paths here as needed
// Example: SETTINGS: { path: "/settings", label: "Settings"}

export const PROTECTED_ROUTES_PATHS = {
  ROOT: { path: "/", label: "Home" },
  DASHBOARD: { path: "/dashboard", label: "Dashboard" },
  // Add more protected route paths here as needed
};

// Protected route definitions with ACL
export const protectedRoutes: ProtectedRoutesType[] = [
  {
    path: PROTECTED_ROUTES_PATHS.DASHBOARD.path,
    element: Dashboard,
    breadcrumb: PROTECTED_ROUTES_PATHS.DASHBOARD.label,
  },
  {
    path: PROTECTED_ROUTES_PATHS.ROOT.path,
    element: HomePage,
    breadcrumb: PROTECTED_ROUTES_PATHS.ROOT.label,
  },
];

// Add more protected routes here as needed
// Example: { path: "/profile", component: Profile, label: "Profile", icon: "👤", showInSidebar: true, userRole:["admin", "team-member"] },
// Example:{
//   path: PUBLIC_ROUTES_PATHS.SETTINGS.path, // /settings
//   element: <Settings />,
//   layout: DashboardLayout,
//   breadcrumb: PUBLIC_ROUTES_PATHS.SETTINGS.label,
//   children: [
//     {
//       path: "security", // becomes /settings/security
//       element: <Security />,
//       breadcrumb: "Security",
//     },
//   ],
// },
