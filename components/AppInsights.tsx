'use client';

import { useState, useEffect } from 'react';
import { 
  UserGroupIcon,
  ChartBarIcon,
  ClockIcon,
  EyeIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { analytics } from '@/lib/analytics';

export default function AppInsights() {
  const [sessionDuration, setSessionDuration] = useState(0);
  const [pageViews, setPageViews] = useState<Map<string, number>>(new Map());
  const [avgTimeOnPage, setAvgTimeOnPage] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    if (!analytics) return;

    const updateMetrics = () => {
      if (analytics) {
        setSessionDuration(analytics.getSessionDuration());
        setPageViews(analytics.getPageViews());
        setAvgTimeOnPage(analytics.getAverageTimeOnPage());
      }
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  const formatDuration = (ms: number): string => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  };

  // Mock data for demonstration (in production, this would come from a backend)
  const appMetrics = {
    totalUsers: 1247,
    activeUsers: 89,
    totalSessions: 3456,
    avgSessionDuration: sessionDuration || 345000,
    totalPageViews: Array.from(pageViews.values()).reduce((a, b) => a + b, 0) || 12589,
    bounceRate: 23.4,
  };

  const featureUsageData = [
    { feature: 'Dashboard', views: Array.from(pageViews).find(([k]) => k === 'dashboard')?.[1] || 4523, users: 876, timeSpent: 185, conversion: 78.5 },
    { feature: 'Create Strategy', views: Array.from(pageViews).find(([k]) => k === 'create')?.[1] || 2341, users: 543, timeSpent: 412, conversion: 45.2 },
    { feature: 'My Strategies', views: Array.from(pageViews).find(([k]) => k === 'strategies')?.[1] || 1876, users: 432, timeSpent: 234, conversion: 67.8 },
    { feature: 'Trade History', views: Array.from(pageViews).find(([k]) => k === 'history')?.[1] || 1234, users: 321, timeSpent: 156, conversion: 89.1 },
    { feature: 'Analytics', views: Array.from(pageViews).find(([k]) => k === 'analytics')?.[1] || 987, users: 234, timeSpent: 267, conversion: 56.3 },
  ];

  const conversionFunnelData = [
    { stage: 'Visited App', users: 1247, rate: 100, dropoff: 0 },
    { stage: 'Connected Wallet', users: 1098, rate: 88.1, dropoff: 11.9 },
    { stage: 'Viewed Create Strategy', users: 543, rate: 43.5, dropoff: 50.6 },
    { stage: 'Created Strategy', users: 245, rate: 19.6, dropoff: 54.9 },
    { stage: 'Executed Trade', users: 134, rate: 10.7, dropoff: 45.3 },
  ];

  const activityTimelineData = [
    { time: '00:00', users: 12 },
    { time: '04:00', users: 8 },
    { time: '08:00', users: 34 },
    { time: '12:00', users: 67 },
    { time: '16:00', users: 89 },
    { time: '20:00', users: 54 },
  ];

  const tradingPairData = [
    { pair: 'OKB/USDT', volume: 145000, trades: 234 },
    { pair: 'WETH/USDT', volume: 98000, trades: 187 },
    { pair: 'OKB/USDC', volume: 76000, trades: 143 },
    { pair: 'WETH/OKB', volume: 54000, trades: 98 },
  ];

  const deviceDistribution = [
    { name: 'Desktop', value: 68, color: '#3B82F6' },
    { name: 'Mobile', value: 24, color: '#10B981' },
    { name: 'Tablet', value: 8, color: '#F59E0B' },
  ];

  const userRetention = [
    { day: 'Day 1', retention: 100 },
    { day: 'Day 3', retention: 67 },
    { day: 'Day 7', retention: 45 },
    { day: 'Day 14', retention: 32 },
    { day: 'Day 30', retention: 23 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">App Insights & Analytics</h2>
        <div className="text-sm text-gray-400">
          Session: {formatDuration(sessionDuration)}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <UserGroupIcon className="w-5 h-5 text-blue-400" />
            <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-sm text-gray-400">Total Users</p>
          <p className="text-2xl font-bold text-white">{appMetrics.totalUsers.toLocaleString()}</p>
          <p className="text-xs text-green-400 mt-1">+12.5% vs last week</p>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <UserGroupIcon className="w-5 h-5 text-green-400" />
            <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-sm text-gray-400">Active Now</p>
          <p className="text-2xl font-bold text-white">{appMetrics.activeUsers}</p>
          <p className="text-xs text-green-400 mt-1">+5.2% vs yesterday</p>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <ChartBarIcon className="w-5 h-5 text-purple-400" />
            <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-sm text-gray-400">Total Sessions</p>
          <p className="text-2xl font-bold text-white">{appMetrics.totalSessions.toLocaleString()}</p>
          <p className="text-xs text-green-400 mt-1">+8.3% vs last week</p>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <ClockIcon className="w-5 h-5 text-yellow-400" />
            <ArrowTrendingDownIcon className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-sm text-gray-400">Avg Session</p>
          <p className="text-2xl font-bold text-white">{formatDuration(appMetrics.avgSessionDuration)}</p>
          <p className="text-xs text-red-400 mt-1">-2.1% vs last week</p>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <EyeIcon className="w-5 h-5 text-cyan-400" />
            <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-sm text-gray-400">Page Views</p>
          <p className="text-2xl font-bold text-white">{appMetrics.totalPageViews.toLocaleString()}</p>
          <p className="text-xs text-green-400 mt-1">+15.7% vs last week</p>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <FunnelIcon className="w-5 h-5 text-red-400" />
            <ArrowTrendingDownIcon className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-sm text-gray-400">Bounce Rate</p>
          <p className="text-2xl font-bold text-white">{appMetrics.bounceRate}%</p>
          <p className="text-xs text-green-400 mt-1">-3.2% vs last week</p>
        </div>
      </div>

      {/* Feature Usage */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Feature Usage Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-300">Feature</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-300">Views</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-300">Unique Users</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-300">Avg Time (s)</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-300">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {featureUsageData.map((item, index) => (
                <tr key={index} className="border-b border-gray-700 hover:bg-gray-750">
                  <td className="py-3 px-4 text-white font-medium">{item.feature}</td>
                  <td className="py-3 px-4 text-right text-gray-300">{item.views.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-gray-300">{item.users.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-gray-300">{item.timeSpent}s</td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-green-400 font-semibold">{item.conversion}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Timeline & Device Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Activity Timeline (24h)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={activityTimelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={deviceDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Conversion Funnel</h3>
        <div className="space-y-3">
          {conversionFunnelData.map((stage, index) => (
            <div key={index} className="relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-white">{stage.stage}</span>
                <div className="text-right">
                  <span className="text-sm font-bold text-white">{stage.users.toLocaleString()}</span>
                  <span className="text-xs text-gray-400 ml-2">({stage.rate}%)</span>
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${stage.rate}%` }}
                />
              </div>
              {index < conversionFunnelData.length - 1 && (
                <div className="text-xs text-red-400 mt-1">
                  ↓ {stage.dropoff}% drop-off
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Trading Pairs & User Retention */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Popular Trading Pairs</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tradingPairData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="pair" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Bar dataKey="trades" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">User Retention</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userRetention}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Line type="monotone" dataKey="retention" stroke="#F59E0B" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Real-time Activity Feed */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Real-time Activity Feed</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {[
            { user: '0x1234...5678', action: 'Created a new trading strategy', time: '2 minutes ago' },
            { user: '0xabcd...efgh', action: 'Executed a trade: OKB → USDT', time: '5 minutes ago' },
            { user: '0x9876...5432', action: 'Connected wallet', time: '7 minutes ago' },
            { user: '0x4321...8765', action: 'Modified strategy settings', time: '12 minutes ago' },
            { user: '0xfedc...ba98', action: 'Viewed analytics dashboard', time: '15 minutes ago' },
          ].map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-650">
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-white">
                  <span className="font-mono text-blue-400">{activity.user}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export & Settings */}
      <div className="bg-blue-900 border border-blue-700 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Analytics Dashboard</h3>
            <p className="text-sm text-blue-200">
              Track your app's performance, user behavior, and engagement metrics in real-time
            </p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Export Report
            </button>
            <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
