import { Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoutesWrapper, PublicRoutesWrapper } from "./guards";
import { protectedRoutes, publicRoutes, sharedRoutes } from "./routes";
import type { BaseRouteType } from "./types/index.ts";
import { PROTECTED_ROUTES_PATHS } from "./routes/protectedRoutes";
import { PUBLIC_ROUTES_PATHS } from "./routes/publicRoutes";
import ErrorBoundary from "./components/shared/ErrorBoundary";
import ToasterWrapper from "./components/shared/ToasterWrapper";
import FullPageLoader from "./components/shared/FullPageLoader";
import { QueryProvider } from "./lib/providers/query-provider";
import ProtectedLayout from "./layouts/ProtectedLayout";

const App = () => {
  const _renderRoutes = <T extends BaseRouteType>(
    routes: T[]
  ): React.ReactNode[] => {
    return routes.map(({ path, element: Page, children }) => {
      return (
        <Route key={path} path={path} element={<Page />}>
          {children?.length ? _renderRoutes(children) : null}
        </Route>
      );
    });
  };

  return (
    <QueryProvider>
      <BrowserRouter>
        <ErrorBoundary>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              {/* Public Routes */}
              <Route
                element={
                  <PublicRoutesWrapper
                    redirectRoute={PROTECTED_ROUTES_PATHS.DASHBOARD.path}
                  />
                }
              >
                {_renderRoutes(publicRoutes)}
              </Route>

              {/* Protected Routes */}
              <Route
                element={
                  <ProtectedRoutesWrapper
                    redirectRoute={PUBLIC_ROUTES_PATHS?.LOGIN?.path}
                  />
                }
              >
                <Route element={<ProtectedLayout />}>
                  {_renderRoutes(protectedRoutes)}
                </Route>
              </Route>

              {/* Shared Routes */}
              <Route>{_renderRoutes(sharedRoutes)}</Route>

              {/* Catch-all */}
              <Route
                path="*"
                element={
                  <Navigate to={PUBLIC_ROUTES_PATHS?.LOGIN?.path} replace />
                }
              />
            </Routes>

            {/* Toast notifications container */}
            <ToasterWrapper />

            {/* Full Page Loader */}
            <FullPageLoader />
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>
    </QueryProvider>
  );
};

export default App;
