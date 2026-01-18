import { NavLink } from "react-router";
interface IPageTitleProps {
  title: string, 
  createBtn?:  {
    title?: string, 
    url?: string
  } | null
}
export const PageTitle =({title, createBtn=null}: Readonly<IPageTitleProps>) => {
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          {title}
        </h1>
        {
          createBtn ? <>
          <NavLink
              to={createBtn.url as string} // Assuming a route for creating banners
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition duration-150 ease-in-out"
            >
              {createBtn.title}
            </NavLink>
          </> : <></>
        }
      </div>
    </>
  );
}