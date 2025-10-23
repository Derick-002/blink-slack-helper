export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
  category?: string;
}

export interface UserGrowthData {
  month: string;
  users: number;
  activeUsers: number;
  newUsers: number;
}

export interface ChannelActivityData {
  channel: string;
  messages: number;
  files: number;
  members: number;
}

export interface WeeklyActivityData {
  day: string;
  messages: number;
  reactions: number;
  mentions: number;
}

export interface FileUploadData {
  date: string;
  uploads: number;
  downloads: number;
}

export interface EngagementData {
  name: string;
  value: number;
  percentage: number;
}

// User growth over the last 12 months
export const userGrowthData: UserGrowthData[] = [
  { month: 'Jan', users: 120, activeUsers: 95, newUsers: 12 },
  { month: 'Feb', users: 135, activeUsers: 108, newUsers: 15 },
  { month: 'Mar', users: 148, activeUsers: 122, newUsers: 13 },
  { month: 'Apr', users: 162, activeUsers: 135, newUsers: 14 },
  { month: 'May', users: 178, activeUsers: 149, newUsers: 16 },
  { month: 'Jun', users: 195, activeUsers: 165, newUsers: 17 },
  { month: 'Jul', users: 214, activeUsers: 182, newUsers: 19 },
  { month: 'Aug', users: 235, activeUsers: 201, newUsers: 21 },
  { month: 'Sep', users: 258, activeUsers: 223, newUsers: 23 },
  { month: 'Oct', users: 282, activeUsers: 245, newUsers: 24 },
  { month: 'Nov', users: 308, activeUsers: 269, newUsers: 26 },
  { month: 'Dec', users: 335, activeUsers: 295, newUsers: 27 },
];

// Channel activity data
export const channelActivityData: ChannelActivityData[] = [
  { channel: 'general', messages: 1247, files: 23, members: 45 },
  { channel: 'random', messages: 892, files: 12, members: 38 },
  { channel: 'projects', messages: 756, files: 45, members: 28 },
  { channel: 'help', messages: 623, files: 8, members: 42 },
  { channel: 'announcements', messages: 445, files: 15, members: 45 },
  { channel: 'social', messages: 387, files: 6, members: 35 },
  { channel: 'study-group', messages: 334, files: 18, members: 22 },
  { channel: 'resources', messages: 298, files: 32, members: 31 },
];

// Weekly activity data (last 7 days)
export const weeklyActivityData: WeeklyActivityData[] = [
  { day: 'Mon', messages: 145, reactions: 23, mentions: 8 },
  { day: 'Tue', messages: 167, reactions: 31, mentions: 12 },
  { day: 'Wed', messages: 189, reactions: 28, mentions: 15 },
  { day: 'Thu', messages: 201, reactions: 35, mentions: 18 },
  { day: 'Fri', messages: 223, reactions: 42, mentions: 22 },
  { day: 'Sat', messages: 98, reactions: 15, mentions: 7 },
  { day: 'Sun', messages: 76, reactions: 12, mentions: 5 },
];

// File upload trends (last 30 days)
export const fileUploadData: FileUploadData[] = [
  { date: '2023-12-01', uploads: 12, downloads: 45 },
  { date: '2023-12-02', uploads: 8, downloads: 32 },
  { date: '2023-12-03', uploads: 15, downloads: 58 },
  { date: '2023-12-04', uploads: 22, downloads: 67 },
  { date: '2023-12-05', uploads: 18, downloads: 43 },
  { date: '2023-12-06', uploads: 25, downloads: 71 },
  { date: '2023-12-07', uploads: 31, downloads: 89 },
  { date: '2023-12-08', uploads: 27, downloads: 76 },
  { date: '2023-12-09', uploads: 19, downloads: 54 },
  { date: '2023-12-10', uploads: 14, downloads: 38 },
  { date: '2023-12-11', uploads: 33, downloads: 92 },
  { date: '2023-12-12', uploads: 28, downloads: 81 },
  { date: '2023-12-13', uploads: 35, downloads: 105 },
  { date: '2023-12-14', uploads: 41, downloads: 118 },
  { date: '2023-12-15', uploads: 38, downloads: 96 },
  { date: '2023-12-16', uploads: 21, downloads: 63 },
  { date: '2023-12-17', uploads: 16, downloads: 47 },
  { date: '2023-12-18', uploads: 44, downloads: 127 },
  { date: '2023-12-19', uploads: 39, downloads: 109 },
  { date: '2023-12-20', uploads: 47, downloads: 134 },
  { date: '2023-12-21', uploads: 52, downloads: 148 },
  { date: '2023-12-22', uploads: 48, downloads: 121 },
  { date: '2023-12-23', uploads: 29, downloads: 78 },
  { date: '2023-12-24', uploads: 23, downloads: 65 },
  { date: '2023-12-25', uploads: 35, downloads: 98 },
  { date: '2023-12-26', uploads: 55, downloads: 156 },
  { date: '2023-12-27', uploads: 49, downloads: 142 },
  { date: '2023-12-28', uploads: 61, downloads: 173 },
  { date: '2023-12-29', uploads: 58, downloads: 165 },
  { date: '2023-12-30', uploads: 43, downloads: 119 },
];

// User engagement types
export const engagementData: EngagementData[] = [
  { name: 'Very Active', value: 45, percentage: 45 },
  { name: 'Active', value: 30, percentage: 30 },
  { name: 'Moderate', value: 15, percentage: 15 },
  { name: 'Low Activity', value: 10, percentage: 10 },
];

// Summary statistics
export const summaryStats = {
  totalUsers: 335,
  totalChannels: 12,
  totalMessages: 4876,
  totalFiles: 234,
  activeUsers: 295,
  growthRate: 12.5,
};

// Recent activity highlights
export const recentHighlights = [
  { metric: 'New Users', value: '+27', change: '+15%', trend: 'up' },
  { metric: 'Messages', value: '4,876', change: '+8%', trend: 'up' },
  { metric: 'Files Shared', value: '234', change: '+23%', trend: 'up' },
  { metric: 'Active Channels', value: '8/12', change: '67%', trend: 'stable' },
];

// Function to generate mock data
export const getAnalyticsData = () => ({
  userGrowth: userGrowthData,
  channelActivity: channelActivityData,
  weeklyActivity: weeklyActivityData,
  fileUploads: fileUploadData,
  engagement: engagementData,
  summary: summaryStats,
  highlights: recentHighlights,
});

export const analyticsCardsData = [
  {
    title: "Total Users",
    number: 320,
    comment: "12% increase"
  },
  {
    title: "Uploaded files",
    number: 124,
    comment: "12% increase"
  },
  {
    title: "Active channels",
    number: 12,
    comment: "12% increase"
  },
  {
    title: "Total messages",
    number: 4876,
    comment: "12% increase"
  }
];