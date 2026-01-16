import { lazy } from "react";
import AuthLayout from "../layouts/auth-layout/AuthLayout.tsx";
import type { PublicRoutesType } from "../types/index.ts";

const LoginPage = lazy(() => import("../pages/public/LoginPage.tsx"));
const SignUpPage = lazy(() => import("../pages/public/SignUpPage.tsx"));
const ForgotPasswordPage = lazy(
  () => import("../pages/public/ForgotPasswordPage.tsx")
);
const ResetPasswordPage = lazy(
  () => import("../pages/public/ResetPasswordPage.tsx")
);

export const PUBLIC_ROUTES_PATHS = {
  LOGIN: { path: "/login", label: "Login" },
  SIGNUP: { path: "/signup", label: "Sign Up" },
  FORGOT_PASSWORD: { path: "/forgot-password", label: "Forgot Password" },
  RESET_PASSWORD: { path: "/reset-password/:token", label: "Reset Password" },
  // Add more public route paths here as needed
};

// Public route definitions
export const publicRoutes: PublicRoutesType[] = [
  {
    path: PUBLIC_ROUTES_PATHS?.LOGIN.path, // /login
    element: LoginPage,
    breadcrumb: PUBLIC_ROUTES_PATHS?.LOGIN.label,
  },
  {
    path: PUBLIC_ROUTES_PATHS?.SIGNUP.path, // /signup
    element: SignUpPage,
    breadcrumb: PUBLIC_ROUTES_PATHS?.SIGNUP.label,
  },
  {
    path: PUBLIC_ROUTES_PATHS?.FORGOT_PASSWORD.path, // /forgot-password
    element: ForgotPasswordPage,
    layout: AuthLayout,
    breadcrumb: PUBLIC_ROUTES_PATHS?.FORGOT_PASSWORD.label,
  },
  {
    path: PUBLIC_ROUTES_PATHS?.RESET_PASSWORD.path, // /reset-password/:token
    element: ResetPasswordPage,
    layout: AuthLayout,
    breadcrumb: PUBLIC_ROUTES_PATHS?.RESET_PASSWORD.label,
  },
];
// Add more public routes here as needed
// Example: { path: "/about", element: AboutPage, layout: PublicLayout },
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
