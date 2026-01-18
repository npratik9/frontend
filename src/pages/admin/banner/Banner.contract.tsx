import * as Yup from "yup";
export interface IImageType {
  id: string;
  optimizedUrl: string;
  originalUrl: string
}

export interface IBannerType {
  _id?: string,
  title: string;
  link: string;
  status: string;
  image: string | IImageType
}


export const BannerDataDTO = Yup.object({
  title: Yup.string().min(3).max(150),
  link: Yup.string().url().optional().nullable(),
  status: Yup.string()
    .matches(/^(active|inactive)$/, "Must select any one")
    .default("inactive"),
  image: Yup.mixed(),
});

// eslint-disable-next-line
export const BannerDefaultData = {
  title: "",
  link: "",
  status: "",
  image: "",
};