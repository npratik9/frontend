import React, { useEffect } from "react"
import { useOutletContext } from "react-router"
import UserListComponent from "../../components/chat/UserList"
import ChatUserDetailHeader from "../../components/chat/ChatUserDetail"
import ChatDetail from "../../components/chat/ChatDetail"
import SendChat from "../../components/chat/SendChat"
import { useAppDispatch, useAppSelector } from "../../hooks/redux.hook"
import { getAllUsers } from "../../reducers/UserSlice"
import socket from "../../config/socket"
import useAuth from "../../hooks/auth.hook"

interface IOutletContextType {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const ChatPage = () => {
  const { setIsSidebarOpen } = useOutletContext<IOutletContextType>()
  const dispatch = useAppDispatch()
  const {loggedInUser} = useAuth()

  useEffect(() => {
    setIsSidebarOpen(false);
    dispatch(getAllUsers({page: 1, limit: 100}))

    // socket open 
    socket.connect()
    socket.emit("online", {userId: loggedInUser._id})
  }, []);

  const activeUser = useAppSelector((root) => root?.user?.activeUser);

  return (
    <>
      <div className="flex w-full rounded-lg shadow-lg overflow-hidden bg-gray-800 h-[calc(100vh-theme(spacing.32))]">
        {/* User List Sidebar */}
        <div className="w-1/3 border-r gap-5 border-gray-900 h-full overflow-y-auto bg-gray-800">
          <div className="flex w-full p-4 h-20 items-center font-semibold text-xl border-b border-gray-700 bg-gray-800 text-gray-100">
            Chats
          </div>

          <UserListComponent />
        </div>

        {/* Chat Detail Panel */}
        <div className="flex-1 flex flex-col h-full">
          {activeUser ? (
            <>
              {/* Chat Profile Header */}
              <ChatUserDetailHeader />

              {/* Chat Messages */}
              <ChatDetail />

              {/* Send Message Box */}
              <SendChat />
            </>
          ) : (
            <>
              <div className="flex w-full items-center justify-center h-full">
                <p>Select the user First....</p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );

}
export default ChatPage