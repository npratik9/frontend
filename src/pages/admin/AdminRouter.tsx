import { lazy } from "react";

import AdminLayoutPage from "../layouts/AdminLayoutPage";
import AdminDashboardPage from "./AdminDashboardPage";
import BannerCreatePage from "./banner/BannerCreatePage";
import BannerEditPage from "./banner/BannerEditPage";
import ChatPage from "../chat/ChatPage";

// import BannerListPage from "./banner/BannerListPage";
const BannerListPage = lazy(async() => await import('./banner/BannerListPage'))

export const AdminRouter = [
  {
    path: "/admin", element: <AdminLayoutPage />, children: [
      { index: true,Component: AdminDashboardPage},
      { path: "banners", Component: BannerListPage },
      { path: "banner/create", Component: BannerCreatePage},
      { path: "banner/edit/:id", Component: BannerEditPage },
      { path: "chat", Component: ChatPage }
    ],
  },
];