import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import ForgetPasswordPage from "./ForgetPasswordPage";
import AuthLayoutPage from "../layouts/AuthLayoutPage";
import ActivatePage from "./ActivatePage";

export const AuthRouter = [
  {
    path: "/",
    Component: AuthLayoutPage,
    children: [
      { index: true, Component: LoginPage },
      { path: "register", Component: RegisterPage },
      { path: "forget-password", Component: ForgetPasswordPage },
      { path: "activate/:token", Component: ActivatePage}
    ],
  },
];