'use client';

import { useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { analytics } from '@/lib/analytics';

export default function Analytics() {
  useEffect(() => {
    if (analytics) {
      analytics.trackAction('view_analytics_page');
    }
  }, []);

  const performanceData = [
    { date: '2024-01-01', profit: 0 },
    { date: '2024-01-08', profit: 120 },
    { date: '2024-01-15', profit: 280 },
    { date: '2024-01-22', profit: 450 },
    { date: '2024-01-29', profit: 380 },
  ];

  const gasData = [
    { month: 'Jan', gas: 0.05 },
    { month: 'Feb', gas: 0.08 },
    { month: 'Mar', gas: 0.06 },
    { month: 'Apr', gas: 0.09 },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-white">Analytics & Performance</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-400 mb-1">Total Profit</p>
          <p className="text-3xl font-bold text-green-400">+$380.00</p>
          <p className="text-xs text-gray-500 mt-2">+12.5% this month</p>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-400 mb-1">Total Trades</p>
          <p className="text-3xl font-bold text-white">24</p>
          <p className="text-xs text-gray-500 mt-2">18 successful</p>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-400 mb-1">Gas Saved</p>
          <p className="text-3xl font-bold text-blue-400">0.28 OKB</p>
          <p className="text-xs text-gray-500 mt-2">vs Ethereum L1</p>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Profit Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#9CA3AF' }}
            />
            <Line type="monotone" dataKey="profit" stroke="#3B82F6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Gas Costs (OKB)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={gasData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#9CA3AF' }}
            />
            <Bar dataKey="gas" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Strategy Performance</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
            <div>
              <p className="text-white font-semibold">OKB → USDT Strategy</p>
              <p className="text-sm text-gray-400">Active since Jan 15, 2024</p>
            </div>
            <div className="text-right">
              <p className="text-green-400 font-bold">+15.2%</p>
              <p className="text-sm text-gray-400">12 trades</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
