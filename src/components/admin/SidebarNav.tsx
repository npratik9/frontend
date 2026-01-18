import { Link } from "react-router";
import type { ReactNode } from "react";

export type AdminNavItem = {
  name: string;
  icon: ReactNode;
  path: string;
};

type SidebarNavProps = {
  isOpen: boolean;
  navItems: AdminNavItem[];
};

const SidebarNav = ({ isOpen, navItems }: SidebarNavProps) => {
  const sidebarWidthClass = isOpen ? "w-64" : "w-20";

  return (
    <aside
      className={`fixed inset-y-0 left-0 bg-white dark:bg-gray-800 shadow-lg transform transition-all duration-300 ease-in-out ${sidebarWidthClass} z-30`}
    >
      <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700">
        {isOpen ? (
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Admin Panel</h1>
        ) : (
          <span className="text-2xl font-bold text-gray-800 dark:text-gray-100">AP</span>
        )}
      </div>
      <nav className="flex flex-col p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="flex items-center p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition-colors duration-200"
          >
            <div className="flex-shrink-0">{item.icon}</div>
            {isOpen && (
              <span className="ml-3 text-sm font-medium">{item.name}</span>
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default SidebarNav;


