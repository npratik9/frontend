import { useState } from "react";
import { Link } from "react-router";
import { MenuIcon, UserIcon, ChevronDownIcon } from "../../assets/icons";
import useAuth from "../../hooks/auth.hook";
import { FaMoon } from "react-icons/fa6";
import { FaSun } from "react-icons/fa";

type AdminHeaderProps = {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
};

const AdminHeader = ({ isSidebarOpen, onToggleSidebar }: AdminHeaderProps) => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    if (isDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setIsDark(!isDark);
  };


  const {loggedInUser} = useAuth()
  // console.log(loggedInUser)
  return (
    <header className="flex items-center justify-between h-16 bg-white dark:bg-gray-800 shadow-md px-6 z-20">
      <button
        onClick={onToggleSidebar}
        className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 rounded-md p-1"
        aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
      >
        <MenuIcon />
      </button>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {isDark ? (
            <FaSun />
          ) : (
            <FaMoon />
          )}
        </button>
        <div className="relative">
        <button
          onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
          className="flex items-center space-x-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 rounded-md p-1"
          aria-haspopup="true"
          aria-expanded={isProfileDropdownOpen}
        >
          <UserIcon />
          <span className="hidden md:block text-sm font-medium">
            {loggedInUser?.name}
          </span>
          <ChevronDownIcon />
        </button>
        {isProfileDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-40">
            <Link
              to="/admin/profile/change-password"
              className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={() => setIsProfileDropdownOpen(false)}
            >
              Change Password
            </Link>
            <button
              onClick={() => {
                // Implement actual logout logic here (e.g., clear token, redirect)
                // Example: navigate('/login');
                setIsProfileDropdownOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Logout
            </button>
          </div>
        )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;


