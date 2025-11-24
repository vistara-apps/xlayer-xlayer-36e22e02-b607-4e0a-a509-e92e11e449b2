'use client';

import { useEffect } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';
import { 
  ChartBarIcon, 
  ClockIcon, 
  CheckCircleIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';
import { analytics } from '@/lib/analytics';

export default function Dashboard() {
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });

  useEffect(() => {
    if (analytics) {
      analytics.trackAction('view_dashboard');
    }
  }, []);

  const stats = [
    {
      name: 'Total Balance',
      value: balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} OKB` : '0.0000 OKB',
      icon: CurrencyDollarIcon,
      color: 'bg-blue-500',
    },
    {
      name: 'Active Strategies',
      value: '0',
      icon: ChartBarIcon,
      color: 'bg-green-500',
    },
    {
      name: 'Pending Trades',
      value: '0',
      icon: ClockIcon,
      color: 'bg-yellow-500',
    },
    {
      name: 'Completed Trades',
      value: '0',
      icon: CheckCircleIcon,
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Dashboard Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-lg p-3`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            Create New Strategy
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            View Active Trades
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            Set Price Alert
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
        <div className="text-center py-12">
          <p className="text-gray-400">No recent activity</p>
          <p className="text-sm text-gray-500 mt-2">Create your first strategy to get started</p>
        </div>
      </div>

      <div className="bg-blue-900 border border-blue-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-2">
          Welcome to XLayer TradeFlow
        </h3>
        <p className="text-blue-200 mb-4">
          Start automating your trading strategies on X Layer with minimal gas fees and fast execution.
        </p>
        <ul className="space-y-2 text-blue-200 text-sm">
          <li className="flex items-start">
            <span className="text-green-400 mr-2">✓</span>
            <span>Create automated trading strategies with custom parameters</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-400 mr-2">✓</span>
            <span>Monitor real-time prices and execute trades automatically</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-400 mr-2">✓</span>
            <span>Benefit from X Layer's low gas fees (OKB) and 5,000 TPS</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
