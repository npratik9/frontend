import * as Yup from "yup";
import { passwordRegex, rolesRegex } from "../../constants/regex";

export interface ICredentials {
  email: string;
  password: string;
}
export interface IPageSettings {
  pageTitle: string;
  loading: boolean;
}

export const CredentialsDTO = Yup.object({
  email: Yup.string().email().required("Email is compulsory"),
  password: Yup.string()
    .matches(passwordRegex, "Your password is not strong enough!!!")
    .required("Password is compulsory"),
});


export interface IRegisterData {
  name: null | string;
  email: null | string;
  password: null | string;
  confirmPassword: null | string;
  role: null | string;
  // eslint-disable-next-line
  image: null | any;
}

export const RegisterDTO = Yup.object({
  name: Yup.string().min(1).max(50).required(),
  email: Yup.string().email().required(),
  password: Yup.string().matches(passwordRegex).required(),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")])
    .required(),
  role: Yup.string().matches(rolesRegex).default("customer"),
  image: Yup.mixed().nullable(),
});