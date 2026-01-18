import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { LabelComponent } from "../../components/form/LabelComponent";
import { yupResolver } from "@hookform/resolvers/yup";
import { TextInputComponent, PasswordInputComponent, EmailInputComponent, SelectOptionComponent, SingleFileComponent } from "../../components/form/InputComponent";
import { RegisterDTO, type IRegisterData } from "./Auth.contract";
import { postRequest } from "../../config/axios.config";
import { notifyError, notifySuccess } from "../../utilities/helpers";
import { useEffect } from "react";
import useAuth from "../../hooks/auth.hook";

// name, email, password, confirmPassword, role, image
const RegisterPage = () => {
  document.title = "Register page"
  const {control, handleSubmit, formState: {errors, isSubmitting}, setError} = useForm({
    defaultValues: {
      name: "", 
      email: "", 
      password: "", 
      confirmPassword:"", 
      role: "", 
      image: null
    },
    // eslint-disable-next-line
    resolver: yupResolver(RegisterDTO) as any
  })
  const navigate = useNavigate()  

  const submitHandle =async (data: IRegisterData) => {
    try {
      const response = await postRequest("auth/register", data, {file:true});
      // console.log(response)
      
      notifySuccess({
        title: "Your account registered successfully.",
        action: {
          label: "Activate",
          onClick: () => navigate("/activate/" + response.data.activationToken),
        },
      });
      //eslint-disable-next-line 
    } catch(exception: any) {
      notifyError({
        title: "Error while registration...",
        description: "Your account cannot be registered at this moment, try sometimes later after reloading..."
      });
      
      if (exception.statusCode === 400) {
        const keys = Object.keys(exception.error) as Array<keyof IRegisterData>
        keys.forEach((key) => {
          setError(key, { message: exception.error[key] });
        });
      }
    }
  }

  const { loggedInUser } = useAuth();
  useEffect(() => {
    if (loggedInUser && Object.entries(loggedInUser).length !== 0) {
      notifySuccess({ title: "You are already Logged in..." });
      navigate("/" + loggedInUser.role);
    }
  }, [loggedInUser]);

  return (
    <>
      <h1 className="text-4xl font-semibold underline underline-offset-8 text-start text-gray-900 dark:text-gray-50">
        Register page
      </h1>

      <div className="w-full flex flex-col gap-10">
        <form
          onSubmit={handleSubmit(submitHandle)}
          className="flex flex-col gap-3"
        >
          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="name" value="Full Name: " />
            <div className="w-2/3 flex flex-col gap-1">
              <TextInputComponent
                control={control}
                name="name"
                errorMessage={errors?.name?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="email" value="Email: " />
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
            <LabelComponent htmlFor="confirmPassword" value="Re-Password: " />
            <div className="w-2/3 flex flex-col gap-1">
              <PasswordInputComponent
                control={control}
                name="confirmPassword"
                errorMessage={errors?.confirmPassword?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="role" value="Role: " />
            <div className="w-2/3 flex gap-1">
              <SelectOptionComponent
                control={control}
                name="role"
                options={[
                  { label: "Buyer", value: "customer" },
                  { label: "Seller", value: "seller" },
                ]}
                errorMessage={errors?.role?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="image" value="Image: " />
            <div className="w-2/3 flex gap-1">
              <SingleFileComponent
                control={control}
                name="image"
                errorMessage={errors?.image?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <div className="w-1/3"></div>
            <div className="justify-end flex w-2/3 gap-5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="disabled:cursor-not-allowed disabled:bg-gray-900/40 w-full bg-gray-900 p-2 rounded-md hover:bg-gray-800 hover:scale-98 transition hover:cursor-pointer"
              >
                <em>Submit</em>
              </button>
              <button
                type="reset"
                disabled={isSubmitting}
                className="disabled:cursor-not-allowed disabled:bg-red-900/40 w-full bg-red-900 p-2 rounded-md hover:bg-red-800 hover:scale-98 transition hover:cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>

        <div className="w-full flex gap-3  text-gray-900 dark:text-gray-50">
          Or Already have an account?{" "}
          <Link
            to="/"
            className="italic text-gray-900 font-light dark:text-gray-300 underline"
          >
            Login!!!
          </Link>
        </div>
      </div>
    </>
  );
}
export default RegisterPage