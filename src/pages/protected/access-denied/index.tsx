import React from "react";
import { Link } from "react-router-dom";
import { PROTECTED_ROUTES_PATHS } from "../../../routes/protectedRoutes";

const AccessDenied: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-4">
      <h1 className="text-5xl font-bold text-red-600 mb-4">Access Denied</h1>
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6 max-w-md">
        <p className="text-lg text-gray-700 mb-4">
          You don't have permission to access this page. Please contact your
          administrator if you believe this is an error.
        </p>
        <Link
          to={PROTECTED_ROUTES_PATHS.DASHBOARD.path}
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default AccessDenied;
