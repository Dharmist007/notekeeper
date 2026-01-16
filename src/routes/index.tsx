import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedLayout from "../layouts/ProtectedLayout";
import Dashboard from "../pages/protected/dashboard";
import LoginPage from "../pages/public/LoginPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";
import ResetPasswordPage from "../pages/public/ResetPasswordPage";
import { isUserAuthenticated } from "../utils";

const AppRoutes = () => {
  const isAuthenticated = isUserAuthenticated();
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <ProtectedLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Dashboard />} />
        {/* <Route path="team" element={<Team />} /> */}
        {/* <Route path="quotes">
          <Route index element={<Quotes />} />
          <Route path="new" element={<CreateQuote />} />
          <Route path=":id/edit" element={<EditQuote />} />
        </Route> */}
      </Route>

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
