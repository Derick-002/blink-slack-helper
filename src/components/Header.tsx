import { IoIosArrowDown } from "react-icons/io";
import { MdNotificationsActive } from "react-icons/md";

const user = {
  name: "John Doe",
  profilePic: "images/profile-picture.jpeg"
}

export function Header(props: {title: string}) {
  return(
    <div className="flex justify-between">
      <h1 className="text-2xl font-semibold text-[#220282]">{props.title}</h1>
      <div className="flex gap-5 items-center">
        <div 
          onClick={() => {console.log("Show notification")}}
          className="bg-[#220282] md:w-10 md:h-10 w-8 h-8 flex items-center justify-center rounded-xl cursor-pointer"
        >
          <MdNotificationsActive className="text-white w-7 h-7"/>
        </div>
        <div className="flex gap-5 items-center bg-gray-200 p-1 px-2 rounded-xl">
          <img src={user.profilePic} alt="" className="w-10 h-10 rounded-full hidden md:block" />
          <p className="text-sm font-semibold">{user.name}</p>
          <IoIosArrowDown 
            onClick={() => {console.log("Show profile")}}
            className="w-5 h-5 cursor-pointer" />
        </div>
      </div>
    </div>
  )
}