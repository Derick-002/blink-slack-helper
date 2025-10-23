import React from 'react';
import { useNavigation } from '../contexts/NavigationContext';
import type { NavigationSection } from '../contexts/NavigationContext';
import { FaUsers, FaHashtag, FaChartLine } from 'react-icons/fa';
import { VscCloudUpload } from 'react-icons/vsc';
import { IoIosNotifications } from 'react-icons/io';

function Navbar() {
  const { activeSection, setActiveSection } = useNavigation();

  const navigationItems: Array<{ name: string; icon: React.JSX.Element; section: NavigationSection }> = [
    { name: 'Users', icon: <FaUsers />, section: 'users' },
    { name: 'Channels', icon: <FaHashtag />, section: 'channels' },
    { name: 'Uploads', icon: <VscCloudUpload />, section: 'uploads' },
    { name: 'Activity', icon: <IoIosNotifications />, section: 'activity' },
    { name: 'Analytics', icon: <FaChartLine />, section: 'analytics' },
  ];

  return (
    <div className="bg-[#220282] h-screen w-[18%] flex flex-col fixed overflow-hidden">
      {/* Logo Section */}
      <div className="flex items-center gap-3 px-6 pt-10 pb-6 flex-shrink-0">
        <img src="/icons/logo.png" alt="logo" className="w-8 h-8" />
        <h1 className="text-white text-2xl font-bold">Blink</h1>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 py-4 mt-6 overflow-hidden">
        <ul className="h-full overflow-hidden">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.section;

            return (
              <li key={item.section} className="flex-shrink-0">
                <button
                  onClick={() => setActiveSection(item.section)}
                  className={`w-full flex items-center px-5 py-5 gap-3 text-left transition-all duration-200 ${
                    isActive ? 'bg-white text-[#220282] font-semibold' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <span className="text-lg">
                    {React.cloneElement(item.icon, {
                      color: isActive ? '#220282' : '#ffffff',
                      size: '1.30em',
                    })}
                  </span>

                  <span className={`text-lg font-semibold tracking-wide ${isActive ? 'text-[#220282]' : ''}`}>
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
