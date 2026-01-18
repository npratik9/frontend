import { useEffect, useState } from "react";
import { DashboardIcon, BannerIcon, BrandIcon, CategoryIcon, UserManagementIcon, ProductIcon, OrderIcon, TransactionIcon, ChatIcon } from "../../assets/icons";
import SidebarNav, { type AdminNavItem } from "../../components/admin/SidebarNav";
import AdminHeader from "../../components/admin/AdminHeader";
import { Outlet } from "react-router";
import useAuth from "../../hooks/auth.hook";
import { useNavigate } from "react-router";

const AdminLayoutPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate()
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Tailwind classes for main content margin to accommodate sidebar
  const mainContentMarginClass = isSidebarOpen ? "ml-64" : "ml-20";

  const navItems: AdminNavItem[] = [
    { name: "Dashboard", icon: <DashboardIcon />, path: "/admin" },
    { name: "Banner Management", icon: <BannerIcon />, path: "/admin/banners" },
    { name: "Brand Management", icon: <BrandIcon />, path: "/admin/brands" },
    {
      name: "Category Management",
      icon: <CategoryIcon />,
      path: "/admin/categories",
    },
    {
      name: "User Management",
      icon: <UserManagementIcon />,
      path: "/admin/users",
    },
    {
      name: "Product Management",
      icon: <ProductIcon />,
      path: "/admin/products",
    },
    { name: "Order Management", icon: <OrderIcon />, path: "/admin/orders" },
    {
      name: "Transactions",
      icon: <TransactionIcon />,
      path: "/admin/transactions",
    },
    { name: "Chat", icon: <ChatIcon />, path: "/admin/chat" },
  ];

  const {loggedInUser} = useAuth()

  useEffect(() => {
    // console.log(loggedInUser)
    if(Object.entries(loggedInUser).length === 0) {
      navigate('/')
    }
  },[])

  return (
    <div className="flex h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <SidebarNav isOpen={isSidebarOpen} navItems={navItems} />

      {/* Main content area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${mainContentMarginClass}`}
      >
        <AdminHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
        />

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          <Outlet context={{ setIsSidebarOpen }} />
        </main>
      </div>
    </div>
  );
};

export default AdminLayoutPage;
