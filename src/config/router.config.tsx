import { createBrowserRouter,  RouterProvider, } from "react-router"
import { ProductRouter } from "../pages/product/ProductRouter";
import { AuthRouter } from "../pages/auth/AuthRouter";
import { Toaster } from "sonner";
import useAuth from "../hooks/auth.hook";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "../components/ui/spinner";
import { AdminRouter } from "../pages/admin/AdminRouter";
import ChatPage from "../pages/chat/ChatPage";
import AuthUserLayoutPage from "../pages/layouts/AuthUserLayoutPage";
// import TestPage from "../pages/test/Testpage";



const routerConfig = createBrowserRouter([
  ...AuthRouter,
  ...ProductRouter,
  ...AdminRouter,

  {
    path: "/customer",
    element: <AuthUserLayoutPage role="customer" />,
    children: [{ index: true, Component: ChatPage }],
  },
  {
    path: "/seller",
    element: <AuthUserLayoutPage role="seller" />,
    children: [{ index: true, Component: ChatPage }],
  },
]);


const RouterConfig = () => {
  const [loading, setLoading] = useState<boolean>(true)
  const {getLoggedInUser} = useAuth()

  const loadLoggedInUser = async () => {
    try {
      await getLoggedInUser()
    } catch(exception) {
      // 
      console.error(exception);
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    loadLoggedInUser()
  }, [])
  // const {loggedInUser} = useAuth()
  // console.log({loggedInUser})
  return (
    <>
      {loading ? (
        <div className="flex h-screen w-full flex-col gap-10 items-center justify-center">
          <LoadingSpinner />
          <p className="text-gray-900 dark:text-white">API server is under progess....</p>
        </div>
      ) : (
        <>
          {/* <BrowserRouter>
              <Routes>
                <Route path="/" Component={HomePage}></Route>
                <Route path="/register" element={<RegisterPage />}></Route>
                <Route path='/forget-password' Component={ForgetPasswordPage} />
              </Routes>
            </BrowserRouter> */}
          <Toaster theme="system" />
          <RouterProvider router={routerConfig} />
        </>
      )}
    </>
  );
}
export default RouterConfig