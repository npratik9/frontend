import { useEffect, useState } from "react";
import type { IUserProfile } from "../../context/auth.context";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.hook"
import { setActiveUser } from "../../reducers/UserSlice";
import socket from "../../config/socket";

// @reduxjs/toolkit, react-redux
const UserListComponent = () => {
  const userList = useAppSelector((state) => state?.user?.allUsers)
  const [onlineUsers, setOnlineUsers] = useState<Array<string>>([])
  const dispatch = useAppDispatch();

  const setActiveUserData = (userData: IUserProfile) => {
    dispatch(setActiveUser(userData))
  }


  useEffect(() => {
    const setOnlineUserFromSocket = (data: {userId: string}) => {
      setOnlineUsers([
        ...onlineUsers,
        data.userId
      ])
    }
    
    socket.on("userOnline", setOnlineUserFromSocket);
    
    return() => {
      socket.off("userOnline", setOnlineUserFromSocket);
    }
  }, [])

  return (
    <>
      <div className="flex flex-col gap-5">
        {
          userList ? userList.map((user:IUserProfile, index:number) => (
          <div
            key={index}
            className="flex items-center px-4 py-3 cursor-pointer hover:bg-gray-700 transition shadow-lg "
            onClick={() => setActiveUserData(user)}
          >
            <img
              src={user?.image?.originalUrl}
              alt={"User"}
              className="w-12 h-12 rounded-full object-cover mr-3"
            />
            <div>
              <div className="font-semibold text-gray-100">{user?.name}</div>
              <div className="text-xs text-gray-400">{user.email}</div>
              <div>
                {
                  onlineUsers.includes(user._id) ? 'online' : 'offline'
                }
              </div>
            </div>
          </div>
        ))
        :<></>
        }
      </div>
    </>
  );
}

export default UserListComponent