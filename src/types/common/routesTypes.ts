import type { ReactNode } from "react";
// import { UserRole } from "./userDataTypes";

export interface BaseRouteType {
  path: string;
  element: React.ComponentType;
  layout?: React.ComponentType<{ children: ReactNode }>; // layout component
  breadcrumb?: string;
  icon?: React.ReactNode;
  showInSidebar?: boolean;
  children?: ProtectedRoutesType[]; // nested routes
  userRole?: string[];
  label?: string;
}

export type PublicRoutesType = BaseRouteType;
export type ProtectedRoutesType = BaseRouteType;
export type SharedRoutesType = BaseRouteType;
