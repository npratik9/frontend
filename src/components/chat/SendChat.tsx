import { useState, type BaseSyntheticEvent } from "react";
import { useAppSelector } from "../../hooks/redux.hook";
import { postRequest } from "../../config/axios.config";
import socket from "../../config/socket";
import useAuth from "../../hooks/auth.hook";

const SendChat = () => {
  const [message, setMessage] = useState<string>("")
  const activeUser = useAppSelector((root) => root?.user?.activeUser)
  const {loggedInUser} = useAuth()

  const sendMessage = async (e: BaseSyntheticEvent) => {
    try {
      e.preventDefault();
      const messageBody = {
        message: message,
        receiver: activeUser?._id,
      };
      await postRequest('/chat', messageBody, {file: false})
      setMessage("")

      // socket inform a new message is sent 
      socket.emit("newMessage", { receiver: activeUser?._id , sender: loggedInUser?._id});
    } catch {
      //
    }
  }
  return (
    <>
      <div className="sticky bottom-0 bg-gray-900 border-t border-gray-800 px-4 py-3 flex items-center z-10">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 focus:outline-none focus:border-blue-400 text-gray-100 placeholder-gray-400 mr-3"
        />
        <button 
        onClick={sendMessage}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold">
          Send
        </button>
      </div>
    </>
  );
}

export default SendChat