import { Outlet } from "react-router"

const AuthLayoutPage = () =>{
  return (<>
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex flex-col w-5xl bg-gray-200 p-20 rounded-md dark:bg-gray-700 text-gray-300 gap-10">
        
        <Outlet />
        
      </div>
    </div>
  </>)
}

export default AuthLayoutPage