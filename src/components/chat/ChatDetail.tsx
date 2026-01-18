import { useEffect, useState } from "react";
import type { IUserProfile } from "../../context/auth.context";
import { useAppSelector } from "../../hooks/redux.hook";
import useAuth from "../../hooks/auth.hook";
import { getRequest } from "../../config/axios.config";
import {DateTime} from "luxon"
import socket from "../../config/socket";

interface IMessageData {
  _id: string;
  sender: IUserProfile;
  receiver: IUserProfile;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const ChatDetail = () => {
  const [chatMessages, setChatMessages] = useState<Array<IMessageData>>([]);
  const activeUser = useAppSelector((root) => root?.user?.activeUser);
  const { loggedInUser } = useAuth();

  const getAllChatMessages = async () => {
    try{
      const response = await getRequest('/chat/'+activeUser?._id)
      setChatMessages(response.data)
    } catch {
      //
    }
  }

  useEffect(() => {
    if(activeUser) {
      getAllChatMessages();
    }
  },[activeUser])

  const getHumanDate = (date: Date) => {
    return DateTime.fromJSDate(new Date(date)).toRelative()
  }

  useEffect(() => {
    const socketHandler = async() => {
      await getAllChatMessages()
    }

    socket.on("messageReceived", socketHandler);
    socket.on("forYou", socketHandler);

    return () => {
      socket.off("messageReceived", socketHandler);
      socket.off("forYou", socketHandler);

    }
  }, [])


  return (
    <>
      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-900"
        // Calculate available height: subtract header(64px) and textbox(56px) if tailwind default size
        style={{ height: "calc(100vh - 128px - 2rem)" }}
      >
        {/* Example messages - Replace with map of chat message data */}

        {chatMessages &&
          chatMessages.map((message: IMessageData, index: number) =>
            message.sender._id === loggedInUser._id ? (
              <div key={"sender" + index} className="flex flex-row-reverse">
                <div className="flex-shrink-0">
                  <img
                    className="w-8 h-8 rounded-full"
                    src={loggedInUser?.image?.originalUrl}
                    alt="You"
                  />
                </div>
                <div className="mr-3 text-right">
                  <div className="bg-blue-600 text-white rounded-lg px-3 py-2 max-w-xs">
                    {message.message}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {getHumanDate(message.createdAt)}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex" key={"receiver" + index}>
                <div className="flex-shrink-0">
                  <img
                    className="w-8 h-8 rounded-full"
                    src={activeUser?.image?.originalUrl}
                    alt="User"
                  />
                </div>
                <div className="ml-3">
                  <div className="bg-gray-800 rounded-lg px-3 py-2 max-w-xs text-gray-100">
                    {message.message}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {getHumanDate(message.createdAt)}
                  </div>
                </div>
              </div>
            )
          )}
      </div>
    </>
  );
};

export default ChatDetail;
