import { useForm } from "react-hook-form";
import { EmailInputComponent } from "../../components/form/InputComponent";
import { LabelComponent } from "../../components/form/LabelComponent";
import { useEffect } from "react";
import useAuth from "../../hooks/auth.hook";
import { notifySuccess } from "../../utilities/helpers";
import { useNavigate } from "react-router";


interface ForgetPasswordFormData {
  email: string;
}

const ForgetPasswordPage = () => {
  const navigate = useNavigate()
  const {
    control,
    handleSubmit,
    formState: { errors , isSubmitting},
  } = useForm<ForgetPasswordFormData>({
    defaultValues: {
      email: "",
    },
  });

  const submitHandle = (data: ForgetPasswordFormData) => {
    console.log("Forget Password Data:", data);
    // In a real application, you would send this email to your backend
    // to initiate the password reset process.
    alert(`Password reset link sent to ${data.email} (if account exists).`);
  };

  const { loggedInUser } = useAuth();
  useEffect(() => {
    if (loggedInUser && Object.entries(loggedInUser).length !== 0) {
      notifySuccess({ title: "You are already Logged in..." });
      navigate("/" + loggedInUser.role);
    }
  }, [loggedInUser]);


  return (
    <>
      <h1 className="text-4xl font-semibold underline underline-offset-8 text-start">
        Forget your password?
      </h1>

      <form
        onSubmit={handleSubmit(submitHandle)}
        className="flex flex-col gap-3 mt-5"
      >
        <div className="flex gap-5 w-full items-center">
          <LabelComponent htmlFor="email" value="Email: " />
          <div className="w-2/3 flex flex-col gap-1">
            <EmailInputComponent
              control={control}
              name="email"
              errorMessage={errors.email?.message}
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

      <div className="w-full flex flex-col gap-10 mt-5">
        <div className="w-full flex gap-3">
          Or Already have an account?{" "}
          <a
            href="/"
            className="italic text-gray-900 font-light dark:text-gray-300 underline"
          >
            Login!!!
          </a>
        </div>
      </div>
    </>
  );
};
export default ForgetPasswordPage;