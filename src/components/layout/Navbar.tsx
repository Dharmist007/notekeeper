import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "../../utils/cn";
import { Button } from "../ui/button";
import { logout } from "../../utils";
import { LogOut } from "lucide-react";

interface NavItemProps {
  to: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
  isMobile?: boolean;
  icon?: React.ReactNode;
}

const NavItem = ({
  to,
  label,
  isActive,
  onClick,
  isMobile = false,
  icon,
}: NavItemProps) => {
  if (onClick) {
    return (
      <Button
        variant="ghost"
        className={cn(
          isMobile ? "w-full justify-start" : "px-4 py-2 text-base font-medium",
          isActive
            ? "bg-linden-100 text-linden-800"
            : "hover:bg-linden-50 text-gray-700"
        )}
        onClick={onClick}
      >
        {icon}
        <span>{label}</span>
      </Button>
    );
  }

  return (
    <Link to={to} className={isMobile ? "w-full block" : ""}>
      <Button
        variant="ghost"
        className={cn(
          isMobile ? "w-full justify-start" : "px-4 py-2 text-base font-medium",
          isActive
            ? "bg-linden-100 text-linden-800"
            : "hover:bg-linden-50 text-gray-700"
        )}
      >
        {icon}
        <span>{label}</span>
      </Button>
    </Link>
  );
};

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogout = () => {
    logout(navigate);
    setMobileMenuOpen(false);
  };

  // Define role-based access for navigation items based on protected routes
  const getVisibleNavItems = () => {
    const allNavItems = [
      {
        to: "/",
        label: "Dashboard",
      },
      {
        to: "/team",
        label: "Team",
      },
      {
        to: "/clients",
        label: "Client Management",
      },
      {
        to: "/gifts",
        label: "Gift Catalog",
      },
      {
        to: "/preset-gift-boxes",
        label: "Preset Gift Box Setup",
      },
      {
        to: "/packaging",
        label: "Packaging & Delivery",
      },
      {
        to: "/track-orders",
        label: "Track Orders",
      },
      {
        to: "/inventory-management",
        label: "Inventory Management",
      },
      {
        to: "/invoices",
        label: "Invoices & Payments",
      },
      {
        to: "/settings",
        label: "Settings",
      },
    ];

    return allNavItems;
  };

  const navItems = getVisibleNavItems();

  return (
    <nav className="bg-white border-b border-gray-200 fixed w-full top-0 z-50">
      <div className="w-full px-6">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-linden-800">
                {/* TODO: Add logo */}
                {/* <img src={logoImage} alt="linden Pros" className="h-10 w-10" /> */}
              </span>
            </div>
          </div>

          {/* Desktop navigation - centered */}
          <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
            <div className="flex items-center space-x-4">
              {navItems.map((item) => (
                <NavItem
                  key={item.to}
                  to={item.to}
                  label={item.label}
                  isActive={location.pathname === item.to}
                />
              ))}
            </div>
          </div>

          {/* Settings and Logout buttons (desktop) */}
          <div className="hidden md:flex md:items-center space-x-2">
            {/* Settings icon - only show for ADMIN */}

            {/* Logout icon */}
            <NavItem
              to="#"
              label=""
              isActive={false}
              onClick={handleLogout}
              icon={<LogOut className="h-5 w-5" />}
            />
          </div>

          {/* Mobile menu button - Using text instead of icons */}
          <div className="flex md:hidden items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="text-gray-500 hover:text-linden-700"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1 px-6 bg-white shadow-lg">
            {navItems.map((item) => (
              <NavItem
                key={item.to}
                to={item.to}
                label={item.label}
                isActive={location.pathname === item.to}
                isMobile={true}
                onClick={() => setMobileMenuOpen(false)}
              />
            ))}
            <NavItem
              to="#"
              label="Logout"
              isActive={false}
              onClick={handleLogout}
              isMobile={true}
              icon={<LogOut className="h-5 w-5 mr-2" />}
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
