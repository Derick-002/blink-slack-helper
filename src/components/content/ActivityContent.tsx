import { useState } from 'react';
import { BiSearch } from "react-icons/bi";
import { Header } from "../Header";

const activityData = [
  { time: '03:45 PM', date: '07-Oct-2023', icon: '👤', title: 'Joined #young-devs', description: 'Christine Brooks has successfully joined #young-devs' },
  { time: '02:35 PM', date: '07-Oct-2023', icon: '👤', title: 'Joined #young-devs', description: 'Christine Brooks has successfully joined #young-devs' },
  { time: '01:25 PM', date: '07-Oct-2023', icon: '👤', title: 'Joined #young-devs', description: 'Christine Brooks has successfully joined #young-devs' },
  { time: '12:15 PM', date: '07-Oct-2023', icon: '👤', title: 'Joined #young-devs', description: 'Christine Brooks has successfully joined #young-devs' },
  { time: '11:30 AM', date: '07-Oct-2023', icon: '👤', title: 'Left #old-channel', description: 'Christine Brooks left #old-channel' },
  { time: '10:45 AM', date: '07-Oct-2023', icon: '👤', title: 'Joined #general', description: 'Christine Brooks joined #general' },
  { time: '09:15 AM', date: '07-Oct-2023', icon: '👤', title: 'Uploaded file', description: 'Christine Brooks uploaded report.pdf' },
  { time: '08:50 AM', date: '07-Oct-2023', icon: '👤', title: 'Created channel', description: '#project-x created' },
  { time: '08:30 AM', date: '07-Oct-2023', icon: '👤', title: 'Updated profile', description: 'Changed profile picture' },
  { time: '08:00 AM', date: '07-Oct-2023', icon: '👤', title: 'Joined workspace', description: 'Christine Brooks joined workspace "Dev Team"' },
  { time: '07:00 AM', date: '07-Oct-2023', icon: '👤', title: 'Joined workspace', description: 'Christine Brooks joined workspace "Dev Team"' },
  { time: '06:00 AM', date: '07-Oct-2023', icon: '👤', title: 'Joined workspace', description: 'Christine Brooks joined workspace "Dev Team"' },
  { time: '05:00 AM', date: '07-Oct-2023', icon: '👤', title: 'Joined workspace', description: 'Christine Brooks joined workspace "Dev Team"' },
];

export function ActivityContent() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="m-10 text-gray-800">
      <Header title="Activity" />

      {/* Search Bar */}
      <div className="flex gap-2 flex-wrap w-full mb-8">
        <div className="relative w-full max-w-md">
          <BiSearch className="w-5 h-5 absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search activity..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg pl-10 w-full py-2 text-sm focus:ring-2 focus:ring-[#220282] focus:border-transparent transition"
          />
        </div>
      </div>

      {/* Centered Timeline */}
      <div className="relative flex flex-col items-center bg-white rounded-xl shadow-md border p-6 max-h-[600px] overflow-y-auto year-scroll">
        {/* Vertical line that scrolls with content */}
        <div className="absolute left-1/2 top-0 w-0.5 bg-gradient-to-b from-[#220282]/20 via-[#220282]/40 to-[#220282]/20 transform -translate-x-1/2" style={{ height: `${activityData.length * 130}px` }}></div>

        {activityData.map((activity, index) => (
          <div key={index} className="relative flex w-full justify-center mb-12 last:mb-0">
            <div className="flex items-center w-full max-w-3xl">
              {/* Left side for time labels */}
              <div className="w-1/2 text-right pr-6 text-xs text-gray-500">
                <div className="font-semibold">{activity.time}</div>
                <div className="text-gray-400">{activity.date}</div>
              </div>

              {/* Icon circle with line overlay */}
              <div className="flex flex-col items-center z-10 relative">
                <div className="w-10 h-10 bg-[#f5f3ff] border-2 border-[#220282]/20 rounded-full flex items-center justify-center text-lg text-[#220282] shadow-sm">
                  {activity.icon}
                </div>
              </div>

              {/* Right side for content bubble */}
              <div className="w-1/2 pl-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
                  <div className="font-semibold text-gray-900 text-sm">{activity.title}</div>
                  <div className="text-gray-600 text-sm mt-1">{activity.description}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
