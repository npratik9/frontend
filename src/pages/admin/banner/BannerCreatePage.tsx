import { BreadCrumbComponent } from "../../../components/admin/page-settings/Breadcrumb";
import { PageTitle } from "../../../components/admin/page-settings/PageTitle";
import { LabelComponent } from "../../../components/form/LabelComponent";
import { SelectOptionComponent, SingleFileComponent, TextInputComponent } from "../../../components/form/InputComponent";
import { useForm } from "react-hook-form";
import { CancelButton, SubmitButton } from "../../../components/form/ActionButtonsComponent";
import { yupResolver } from "@hookform/resolvers/yup";
import { postRequest } from "../../../config/axios.config";
import { notifySuccess } from "../../../utilities/helpers";
import {  useNavigate } from "react-router";
import { BannerDataDTO, type IBannerType, BannerDefaultData } from "./Banner.contract";


export default function BannerCreatePage() {
  const {control, formState: {errors, isSubmitting}, handleSubmit} = useForm({
    defaultValues: BannerDefaultData,
    // eslint-disable-next-line
    resolver: yupResolver(BannerDataDTO) as any
  })
  // hook form 
  const navigate = useNavigate()

  const submitEvent = async (data: IBannerType)=> {
    try{
      await postRequest("/banner", data, {file: true})
      notifySuccess({title: "Banner Created successfully"})
      navigate('/admin/banners')
    } catch(exception) {
      // 
      console.log(exception)
    }
  } 
  return (
    <>
      <BreadCrumbComponent
        links={[
          { title: "Banner Management", url: "/admin/banners" },
          { title: "Banner Create Page" },
        ]}
      />

      <PageTitle
        title="Banner Create page"
        // createBtn={{title: "Go Back", url: "/admin/banners"}}
      />

      <div className="rounded-lg overflow-hidden">
        <form onSubmit={handleSubmit(submitEvent)} className="flex gap-5 my-20 flex-col">
          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="title" value="Title: " />
            <div className="w-2/3 flex flex-col gap-1">
              <TextInputComponent
                control={control}
                name="title"
                errorMessage={errors?.title?.message}
              />
            </div>
          </div>
          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="Url" value="URL: " />
            <div className="w-2/3 flex flex-col gap-1">
              <TextInputComponent
                control={control}
                name="link"
                type="url"
                errorMessage={errors?.link?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="Status" value="Status: " />
            <div className="w-2/3 flex flex-col gap-1">
              <SelectOptionComponent
                control={control}
                name="status"
                errorMessage={errors?.status?.message}
                options={[
                  { label: "Publish", value: "active" },
                  { label: "Un-Publish", value: "inactive" },
                ]}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <LabelComponent htmlFor="Image" value="Image: " />
            <div className="w-2/3 flex flex-col gap-1">
              <SingleFileComponent
                name="image"
                control={control}
                errorMessage={errors?.image?.message}
              />
            </div>
          </div>

          <div className="flex gap-5 w-full items-center">
            <div className="w-1/3"></div>
            <div className="w-2/3 flex gap-5">
              <CancelButton isDisabled={isSubmitting} />
              <SubmitButton isDisabled={isSubmitting} />
            </div>
          </div>
        </form>
      </div>
    </>
  );
}