import { useState, useRef, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdNotificationsActive, MdDone } from "react-icons/md";

const user = {
  name: "John Doe",
  profilePic: "images/profile-picture.jpeg"
};

const notifications = [
  { id: 1, message: "New message from Jane", time: "2m", seen: false },
  { id: 2, message: "Meeting scheduled for 10 AM", time: "1h", seen: false },
  { id: 3, message: "Project deadline extended", time: "3h", seen: false },
  { id: 4, message: "Project deadline extended", time: "3h", seen: false },
  { id: 5, message: "Project deadline extended", time: "3h", seen: false },
  { id: 6, message: "Project deadline extended", time: "3h", seen: false },
  { id: 7, message: "Project deadline extended", time: "3h", seen: false },
  { id: 8, message: "Project deadline extended", time: "3h", seen: false },
  { id: 9, message: "Project deadline extended", time: "3h", seen: false },
  { id: 10, message: "Project deadline extended", time: "3h", seen: false },
  { id: 11, message: "Project deadline extended", time: "3h", seen: false },
];

export function Header(props: { title: string }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifList, setNotifList] = useState(notifications);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const markAsSeen = (id: number) => {
    setNotifList(prev =>
      prev.map(n => (n.id === id ? { ...n, seen: true } : n))
    );
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex justify-between items-center relative">
      <h1 className="text-2xl font-semibold text-[#220282]">{props.title}</h1>

      <div className="flex gap-5 items-center relative">
        {/* Notification Icon */}
        <div className="relative">
          <div
            onClick={() => setShowNotifications(prev => !prev)}
            className="bg-[#220282] md:w-10 md:h-10 w-8 h-8 flex items-center justify-center rounded-xl"
          >
            <MdNotificationsActive className="text-white w-7 h-7" />
            {notifList.some(n => !n.seen) && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs md:text-sm font-bold w-5 h-5 md:w-6 md:h-6 flex items-center justify-center rounded-full shadow">
                {notifList.filter(n => !n.seen).length}
              </span>
            )}
          </div>

          {/* Dropdown directly below the bell icon */}
{showNotifications && (
  <div className="relative">
    {/* Local background around the dropdown */}
    <div className="absolute inset-0 flex justify-center mt-2 z-40">
      <div className="w-72 h-auto bg-black/10 rounded-xl pointer-events-none"></div>
    </div>

    {/* Dropdown itself */}
    <div
      ref={dropdownRef}
      className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg z-50"
    >
      <div className="p-3 border-b border-gray-100 font-semibold text-gray-700">
        Notifications
      </div>
      <div className="max-h-60 overflow-y-auto notification-scroll bg-gray-100">
        {notifList.map(n => (
          <div
            key={n.id}
            className="flex justify-between items-center px-3 py-2 hover:bg-gray-50"
          >
            <div>
              <p className="text-sm text-gray-800">{n.message}</p>
              <span className="text-xs text-gray-400">{n.time}</span>
            </div>
            {!n.seen && (
              <MdDone
                title={`Mark notification ${n.id} as seen`}
                className="text-green-500 hover:bg-gray-300 rounded-full w-6 h-6 cursor-pointer"
                onClick={() => markAsSeen(n.id)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
)}


        </div>

        {/* Profile Info */}
        <div className="flex gap-2 md:gap-5 items-center bg-gray-200 p-1 px-2 rounded-xl">
          <img
            src={user.profilePic}
            alt=""
            className="w-10 h-10 rounded-full hidden md:block"
          />
          <p className="text-sm font-semibold">{user.name}</p>
          <IoIosArrowDown
            onClick={() => console.log("Show profile")}
            className="w-5 h-5 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
