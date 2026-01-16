import React from "react";
// import PublicLayout from "../layouts/public-layout/PublicLayout";
// import SharedPage from "../pages/shared/SharedPage";
import type { SharedRoutesType } from "../types";

const NotFoundPage = React.lazy(() => import("../pages/shared/NotFoundPage"));

export const SHARED_ROUTES_PATH = {
  PRODUCTS: { path: "/shared-page", label: "Shared Page" },
};

export const SHARED_ROUTES_PATHS = {
  NOT_FOUND: { path: "*", label: "Not Found" },
  // Add more shared route paths here as needed
  // PRODUCTS: { path: "/shared-page", label: "Shared Page" },
};

export const sharedRoutes: SharedRoutesType[] = [
  // {
  //   path: SHARED_ROUTES_PATH?.PRODUCTS?.path,
  //   element: SharedPage,
  //   layout: PublicLayout,
  //   breadcrumb: SHARED_ROUTES_PATH?.PRODUCTS?.label,
  //   label: SHARED_ROUTES_PATH?.PRODUCTS?.label,
  // },
  {
    path: SHARED_ROUTES_PATHS.NOT_FOUND.path, // *
    element: NotFoundPage,
    breadcrumb: SHARED_ROUTES_PATHS.NOT_FOUND.label,
  },
];
