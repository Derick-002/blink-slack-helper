import { Header } from "../Header";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { 
  FiMessageSquare, FiFileText, FiBarChart, FiPieChart, FiCalendar
} from 'react-icons/fi';
import { analyticsCardsData, getAnalyticsData } from '../../__mock__/charts';
import { AnalyticsCards } from "../../cards/AnalyticsCards";

export function AnalyticsContent() {
  const analyticsData = getAnalyticsData();

  const COLORS = {
    primary: '#220282',
    secondary: '#3c17b5',
    accent: '#6b4bff',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    gray: '#6b7280'
  };

  const images = [
    "icons/books.png",
    "icons/channels.png",
    "icons/document.png",
    "icons/document.png",
  ]

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {`${entry.dataKey}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="m-10">
      <Header title="Analytics" />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-10">
        {analyticsCardsData.map((item, ndx) => (
          <AnalyticsCards key={ndx} {...item} image={images[ndx]} />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* User Growth Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center mb-4">
            <FiBarChart className="w-5 h-5 text-[#220282] mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">User Growth</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analyticsData.userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="users"
                stackId="1"
                stroke={COLORS.primary}
                fill={`${COLORS.primary}20`}
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="activeUsers"
                stackId="2"
                stroke={COLORS.accent}
                fill={`${COLORS.accent}20`}
                fillOpacity={0.4}
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center mt-4 space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-[#220282] mr-2"></div>
              <span className="text-gray-600">Total Users</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-[#6b4bff] mr-2"></div>
              <span className="text-gray-600">Active Users</span>
            </div>
          </div>
        </div>

        {/* Channel Activity Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center mb-4">
            <FiMessageSquare className="w-5 h-5 text-[#220282] mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Channel Activity</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.channelActivity} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="channel" stroke="#6b7280" fontSize={12} angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="messages" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Activity Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center mb-4">
            <FiCalendar className="w-5 h-5 text-[#220282] mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Weekly Activity</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="messages" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
              <Bar dataKey="reactions" fill={COLORS.secondary} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center mt-4 space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-[#6b4bff] mr-2"></div>
              <span className="text-gray-600">Messages</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-[#3c17b5] mr-2"></div>
              <span className="text-gray-600">Reactions</span>
            </div>
          </div>
        </div>

        {/* User Engagement Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center mb-4">
            <FiPieChart className="w-5 h-5 text-[#220282] mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">User Engagement</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.engagement.map(item => ({ name: item.name, value: item.value }))}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percentage }) => `${name}: ${percentage}%`}
              >
                {analyticsData.engagement.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? COLORS.success : index === 1 ? COLORS.accent : index === 2 ? COLORS.warning : COLORS.danger}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* File Upload Trends - Full Width */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="flex items-center mb-4">
          <FiFileText className="w-5 h-5 text-[#220282] mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">File Upload Trends</h3>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={analyticsData.fileUploads}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="uploads"
              stackId="1"
              stroke={COLORS.success}
              fill={`${COLORS.success}30`}
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="downloads"
              stackId="2"
              stroke={COLORS.primary}
              fill={`${COLORS.primary}30`}
              fillOpacity={0.4}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center mt-4 space-x-6 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
            <span className="text-gray-600">Uploads</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-[#220282] mr-2"></div>
            <span className="text-gray-600">Downloads</span>
          </div>
        </div>
      </div>
    </div>
  );
}
