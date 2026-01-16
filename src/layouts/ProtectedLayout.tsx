import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

const ProtectedLayout = () => {
  const location = useLocation();
  const isEditOrAddPage =
    location.pathname.includes("/edit") || location.pathname.includes("/new");

  return (
    <div className="min-h-screen bg-background">
      {/* <Sidebar /> */}
      <div className="">
        <main className="min-h-screen">
          <div
            className={`${isEditOrAddPage ? "mx-auto max-w-7xl" : "w-full"}`}
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProtectedLayout;
