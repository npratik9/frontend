import { BreadCrumbComponent } from "../../../components/admin/page-settings/Breadcrumb";
import { PageTitle } from "../../../components/admin/page-settings/PageTitle";
import { LabelComponent } from "../../../components/form/LabelComponent";
import {
  SelectOptionComponent,
  SingleFileComponent,
  TextInputComponent,
} from "../../../components/form/InputComponent";
import { useForm } from "react-hook-form";
import {
  CancelButton,
  SubmitButton,
} from "../../../components/form/ActionButtonsComponent";
import { yupResolver } from "@hookform/resolvers/yup";
import { getRequest, updateRequest } from "../../../config/axios.config";
import { notifySuccess } from "../../../utilities/helpers";
import { useNavigate, useParams } from "react-router";
import {
  BannerDataDTO,
  type IBannerType,
  BannerDefaultData,
} from "./Banner.contract";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "../../../components/ui/spinner";
import { toast } from "sonner";

const BannerEditPage = () => {
  const { control, formState: { errors, isSubmitting }, handleSubmit, setValue } = useForm({
    defaultValues: BannerDefaultData,
    // eslint-disable-next-line
    resolver: yupResolver(BannerDataDTO) as any,
  });
  
  const [loading, setLoading] = useState<boolean>(true);
  const [thumb, setThumb] =useState<string>()
  
  // hook form
  const navigate = useNavigate();
  const params = useParams()

  const submitEvent = async (data: IBannerType) => {
    try {
      await updateRequest("/banner/"+params.id, data, { file: true });
      notifySuccess({ title: "Banner updated successfully" });
    } catch {
      toast.error("Banner cannot be updated at this moment")
    } finally {
      navigate("/admin/banners");
    }
  };

  // data fetch 
  const getBannerDetail = async () => {
    try {
      const response = await getRequest('/banner/'+params.id)
      setValue("title", response.data.title)
      setValue("link", response.data.link);
      setValue("status", response.data.status);
      setThumb(response.data.image.originalUrl);
    } catch {
      toast.error("Banner not found")
      navigate('/admin/banners')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getBannerDetail()
  }, [params])


  return (
    <>
      <BreadCrumbComponent
        links={[
          { title: "Banner Management", url: "/admin/banners" },
          { title: "Banner Edit Page" },
        ]}
      />

      <PageTitle
        title="Banner Edit page"
        // createBtn={{title: "Go Back", url: "/admin/banners"}}
      />

      <div className="rounded-lg overflow-hidden">
        {loading ? (
          <>
            <LoadingSpinner />
          </>
        ) : (
          <>
            <form
              onSubmit={handleSubmit(submitEvent)}
              className="flex gap-5 my-20 flex-col"
            >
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
                    thumb={thumb}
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
          </>
        )}
      </div>
    </>
  );
};

export default BannerEditPage;
