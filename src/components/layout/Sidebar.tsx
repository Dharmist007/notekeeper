import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Home, LogOut } from "lucide-react";
import { PROTECTED_ROUTES_PATHS } from "@/routes/protectedRoutes";
import { logout } from "@/utils";
// import logo from "@/assets/images/logo.png";

const iconMap = {
  [PROTECTED_ROUTES_PATHS.DASHBOARD.path]: Home,
};

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(navigate);
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background">
      <div className="flex h-16 items-center justify-center border-b px-4">
        <h1 className="text-xl font-semibold">Hyre Health</h1>
      </div>
      <nav className="flex flex-col h-[calc(100vh-4rem)]">
        <div className="flex-1 space-y-1 p-4"></div>
        <div className="p-4 border-t">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 px-4 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </div>
      </nav>
    </aside>
  );
}
