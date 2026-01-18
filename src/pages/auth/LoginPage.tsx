import { useEffect, useState } from "react";
import { LabelComponent } from "../../components/form/LabelComponent"
import { NavLink, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { EmailInputComponent, PasswordInputComponent } from "../../components/form/InputComponent";
import { type IPageSettings, CredentialsDTO } from "./Auth.contract";
import useAuth from "../../hooks/auth.hook";
import { notifySuccess } from "../../utilities/helpers";

// import Cookies from "js-cookie"

// React component
const LoginPage = () => {
  document.title = "Login page"
  const navigate = useNavigate()

  const {login, loggedInUser} = useAuth()

  const [pageSettings] = useState<IPageSettings>({
    pageTitle: "Login Page",
    loading: false,
  })


  const {control, handleSubmit, formState: {errors}} = useForm({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: yupResolver(CredentialsDTO)
  })

  useEffect(() => {
    if(loggedInUser && Object.entries(loggedInUser).length !== 0) {
      notifySuccess({title: "You are already Logged in..."})
      navigate("/"+loggedInUser.role)
    }
  },[loggedInUser])

  return (
    <>
      <h1 className="text-4xl font-semibold underline underline-offset-8 text-start text-black dark:text-gray-50">
        {pageSettings.pageTitle}
      </h1>

      <div className="w-full flex flex-col gap-10">
        <form
          onSubmit={handleSubmit(login)}
          action=""
          className="flex flex-col gap-5"
        >
          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="username" value="Username(email):" />
            <div className="w-2/3 flex flex-col gap-1">
              <EmailInputComponent
                control={control}
                name="email"
                errorMessage={errors?.email?.message}
              />
            </div>
          </div>
          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="password" value="Password: " />

            <div className="w-2/3 flex flex-col gap-1">
              <PasswordInputComponent
                control={control}
                name="password"
                errorMessage={errors?.password?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <div className="w-full flex justify-end">
              <a
                href="/forget-password"
                className="italic text-gray-900 font-light dark:text-gray-300 underline"
              >
                Forgot password?
              </a>
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <div className="w-1/3"></div>
            <div className="justify-end flex w-2/3 gap-5">
              <button
                type="submit"
                disabled={pageSettings.loading}
                className="disabled:cursor-not-allowed disabled:bg-gray-900/40 w-full bg-gray-900 p-2 rounded-md hover:bg-gray-800 hover:scale-98 transition hover:cursor-pointer"
              >
                <em>Submit</em>
              </button>
              <button
                type="reset"
                disabled={pageSettings.loading}
                className="disabled:cursor-not-allowed disabled:bg-red-900/40 w-full bg-red-900 p-2 rounded-md hover:bg-red-800 hover:scale-98 transition hover:cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>

        <div className="w-full flex gap-3  text-gray-900 dark:text-gray-300">
          Or Does not have account?{" "}
          <NavLink to="/register" className="italic font-light  underline">
            Register
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default LoginPage;