import Navbar from "../components/Navbar"
import { useNavigation } from "../contexts/NavigationContext"
import { UsersContent } from "../components/content/UsersContent"
import { ChannelsContent } from "../components/content/ChannelsContent"
import { ActivityContent } from "../components/content/ActivityContent"
import { AnalyticsContent } from "../components/content/AnalyticsContent"
import { UploadsContent } from "../components/content/UploadsContent"

function DashboardPage() {
  const { activeSection } = useNavigation();

  const renderContent = () => {
    switch (activeSection) {
      case 'users':
        return <UsersContent />;
      case 'channels':
        return <ChannelsContent />;
      case 'activity':
        return <ActivityContent />;
      case 'analytics':
        return <AnalyticsContent />;
      case 'uploads':
        return <UploadsContent />;
      default:
        return <UsersContent />;
    }
  };

  return (
    <div className="flex">
      <Navbar />
      <div className="flex-1 min-h-screen ml-[18%] overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  )
}

export default DashboardPage
