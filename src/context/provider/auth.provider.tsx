import { useState, type ReactNode } from "react"
import AuthContext from "../auth.context"
import type { ICredentials } from "../../pages/auth/Auth.contract"
import { getRequest, postRequest } from "../../config/axios.config"
import type { IUserProfile } from "../auth.context"
import { toast } from "sonner"

const AuthProvider = ({children}: Readonly<{children: ReactNode}>) => {
  const [loggedInUser, setLoggedInUser] = useState<IUserProfile>({} as IUserProfile)
  // const navigate = useNavigate()


  const getLoggedInUser = async (): Promise<IUserProfile | void> => {
    try {
      const response = await getRequest("auth/me");
      setLoggedInUser(response.data)

      return response.data
    } catch (exception) {
      console.log("Auth provide: ", exception);
      // TODO: handle exception
      setLoggedInUser({} as IUserProfile)
      localStorage.removeItem("token")
    }
  };
  
  const login = async (credentials: ICredentials): Promise<void> => {
    try {
      const response = await postRequest('auth/login', credentials, {file: false})
      localStorage.setItem("token", response.data)

      const userProfile = await getLoggedInUser() as IUserProfile
      toast.success("Welcome to "+userProfile.role+" Panel!")
      window.location.href = "/"+userProfile.role
      // 
      // eslint-disable-next-line
    }catch(exception: any) {
      console.error(exception)
    }
  }
  
  return (<>
    <AuthContext.Provider value={{
      loggedInUser: loggedInUser,
      login: login,
      getLoggedInUser: getLoggedInUser
    }}>
      {children}
    </AuthContext.Provider>
  </>)
}

export default AuthProvider