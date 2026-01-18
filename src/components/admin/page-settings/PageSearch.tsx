import { useEffect, useState } from "react";

interface IFetchDataProps{
  page?: number, 
  limit?: number, 
  search?: string
}

interface IPageSearchProps {
  fetchAction: ({ page, limit, search}: IFetchDataProps) => Promise<void>;
}
// TODO: dynamic component
export const PageSearch = ({fetchAction}: Readonly<IPageSearchProps>) => {
  const [searchTerm, setSearchTerm] = useState("");

  // debounce 
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAction({ page: 1, limit: 10, search: searchTerm });
    }, 500)

    return () => {
      clearTimeout(timer)
    }
  },[searchTerm])
  
  return (
    <>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search banners by title..."
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </>
  );
}