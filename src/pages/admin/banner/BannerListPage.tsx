import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BreadCrumbComponent } from "../../../components/admin/page-settings/Breadcrumb";
import { PageTitle } from "../../../components/admin/page-settings/PageTitle";
import { PageSearch } from "../../../components/admin/page-settings/PageSearch";
import { type IBannerType } from "./Banner.contract";
import { TableSkeleton } from "../../../components/ui/skeleton";
import { toast } from "sonner";
import { deleteRequest, getRequest } from "../../../config/axios.config";
import { ConfirmModal } from "../../../utilities/helpers";

export default function BannerListPage() {
  const [bannerData, setBanner] = useState<Array<IBannerType>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  // Pagination logic
  const [paginationData, setPaginationData]= useState({
    currentPage: 1,itemsPerPage: 1, indexOfLastItem: 0, indexOfFirstItem: 0, totalPages: 1, totalNoOfItems: 0
  })
  
  const getBannerList = async ({page=1, limit=10, search=""}) => {
    setLoading(true)
    try {
      const response = await getRequest("/banner", {
        params: {
          page: page,
          limit: limit,
          search: search
        }
      })
      // console.log(response);
      const pagination = response.meta.pagination;
      setPaginationData({
        currentPage: pagination.page,
        itemsPerPage: pagination.limit,
        indexOfLastItem: pagination.page * pagination.limit,
        indexOfFirstItem: pagination.page * pagination.limit - pagination.limit,
        totalPages: Math.ceil(pagination.total / pagination.limit),
        totalNoOfItems: pagination.total
      });
      setBanner(response.data)
    } catch {
      toast.error("Error while fetching banner...")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getBannerList({page: 1, limit: 10})
  }, [])

  const deleteBanner =async (_id: string) => {
    try {
      setLoading(true)
      // api call to delete
      await deleteRequest('/banner/'+_id)
      toast.success("Banner has been deleted", {description: "The data has been deleted successfully."})
      await getBannerList({page:1, limit: 10})
    } catch {
      toast.error("Error while deleting Banner!!!")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Breadcrumb */}
      <BreadCrumbComponent links={[{ title: "Banner Management" }]} />

      {/* Page Title and Create Button */}
      <PageTitle
        title="Banner Listing Page"
        createBtn={{ title: "Create Banner", url: "/admin/banner/create" }}
      />

      {/* Search Bar */}
      <PageSearch fetchAction={getBannerList}/>

      {/* Banners Table */}
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Title
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-6 py-3 w-1/6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Image
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                URL
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            {loading ? (
              <>
                <TableSkeleton rows={5} cols={5} />
              </>
            ) : bannerData.length > 0 ? (
              bannerData.map((banner) => (
                <tr key={banner._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                    {banner.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        banner.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                      }`}
                    >
                      {banner.status}
                    </span>
                  </td>
                  <td className="py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <img
                      src={
                        typeof banner.image === "string"
                          ? banner.image
                          : banner.image?.optimizedUrl
                      }
                      alt={banner.title}
                      className="h-10 w-full object-cover rounded-md"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 dark:text-blue-400">
                    <a
                      href={banner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {banner.link}
                    </a>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link
                      to={`/admin/banner/edit/${banner._id}`} // Assuming a route for editing banners
                      className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-200 mr-4"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => ConfirmModal(deleteBanner, banner._id)} // Placeholder for delete action
                      className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                >
                  No banners found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {paginationData.totalPages >= paginationData.currentPage && (
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700 flex items-center justify-between border-t border-gray-200 dark:border-gray-700">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => {
                  getBannerList({
                    page: paginationData.currentPage - 1,
                    limit: paginationData.totalNoOfItems,
                  });
                }}
                disabled={paginationData.currentPage === 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Previous
              </button>
              <button
                // onClick={() => paginate(currentPage + 1)}
                disabled={
                  paginationData.currentPage === paginationData.totalPages
                }
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Showing{" "}
                  <span className="font-medium">
                    {paginationData.indexOfFirstItem + 1}
                  </span>{" "}
                  to{" "}
                  <span className="font-medium">
                    {Math.min(
                      paginationData.indexOfLastItem,
                      bannerData.length
                    )}
                  </span>{" "}
                  of{" "}
                  <span className="font-medium">
                    {paginationData.totalNoOfItems}
                  </span>{" "}
                  results
                </p>
              </div>
              <div>
                <nav
                  className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                  aria-label="Pagination"
                >
                  <button
                    onClick={() =>
                      getBannerList({
                        page: paginationData.currentPage + 1,
                        limit: paginationData.totalNoOfItems,
                      })
                    }
                    disabled={paginationData.currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    <span className="sr-only">Previous</span>
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  {[...Array(paginationData.totalPages)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        getBannerList({
                          page: index + 1,
                          limit: paginationData.totalNoOfItems,
                        })
                      }
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        paginationData.currentPage === index + 1
                          ? "z-10 bg-blue-50 border-blue-500 text-blue-600 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-300"
                          : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                  <button
                    onClick={() =>
                      getBannerList({
                        page: paginationData.currentPage + 1,
                        limit: paginationData.totalNoOfItems,
                      })
                    }
                    disabled={
                      paginationData.currentPage === paginationData.totalPages
                    }
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    <span className="sr-only">Next</span>
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}