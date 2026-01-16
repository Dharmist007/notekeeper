import { Outlet, Navigate } from "react-router-dom";
import { isUserAuthenticated } from "../utils/auth";

interface ProtectedRoutesWrapperProps {
  redirectRoute: string;
  queryParam?: string;
}

const ProtectedRoutesWrapper = ({
  redirectRoute,
  queryParam,
}: ProtectedRoutesWrapperProps) => {
  // Temporarily bypass authentication for development
  return <Outlet />;
  // return isUserAuthenticated() ? (
  //   <Outlet />
  // ) : (
  //   <Navigate replace to={`${redirectRoute}${queryParam || ""}`} />
  // );
};

export default ProtectedRoutesWrapper;
