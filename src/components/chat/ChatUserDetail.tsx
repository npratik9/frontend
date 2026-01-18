import useAuth from "../../hooks/auth.hook";
import { useAppSelector } from "../../hooks/redux.hook";

const ChatUserDetailHeader = () => {
  const activeUser = useAppSelector((root) => root?.user?.activeUser)
  const {loggedInUser} = useAuth()

  return (
    <>
      <div className="flex items-center p-4 border-b border-gray-800 bg-gray-700">
        <img
          src={activeUser?.image?.originalUrl}
          alt="Receiver"
          className="w-12 h-12 rounded-full object-cover mr-3"
        />
        <div className="flex-1">
          <div className="font-semibold text-gray-100">{activeUser?.name}</div>
          <div className="text-xs text-gray-400">{activeUser?.email}</div>
        </div>
        <div className="flex items-center">
          <img
            src={loggedInUser?.image?.originalUrl}
            alt="Sender"
            className="w-10 h-10 rounded-full object-cover"
            title="You"
          />
        </div>
      </div>
    </>
  );
}

export default ChatUserDetailHeader