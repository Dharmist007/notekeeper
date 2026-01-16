import React from "react";
import { Navigate } from "react-router-dom";
import { decodeJWTToken, getToken } from "../utils";
import type { UserRole } from "../types";

const AccessGuard = ({
  allowedRoles,
  children,
}: {
  allowedRoles?: UserRole[];
  children: React.ReactNode;
}) => {
  const token = getToken();
  if (!token) return <Navigate to={"/"} replace />;

  const decodedToken = decodeJWTToken(token);
  console.log("decodedToken", decodedToken);
  const role = decodedToken?.role as UserRole;

  if (!allowedRoles || allowedRoles.includes(role)) {
    return <>{children}</>;
  }

  return <Navigate to="/access-denied" replace />;
  // return <>{children}</>;
};

export default AccessGuard;
