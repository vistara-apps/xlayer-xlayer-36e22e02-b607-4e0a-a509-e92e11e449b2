'use client';

import { PlayIcon, PauseIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function StrategyList() {
  const strategies = [
    {
      id: '1',
      tokenIn: 'OKB',
      tokenOut: 'USDT',
      amount: '10.0',
      takeProfit: 5,
      stopLoss: 3,
      isActive: true,
      created: '2024-01-15',
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">My Trading Strategies</h2>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
          Create New Strategy
        </button>
      </div>

      {strategies.length === 0 ? (
        <div className="bg-gray-800 rounded-lg shadow-lg p-12 text-center">
          <p className="text-gray-400 text-lg mb-4">No strategies created yet</p>
          <p className="text-gray-500 mb-6">Create your first automated trading strategy to get started</p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            Create Strategy
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {strategies.map((strategy) => (
            <div key={strategy.id} className="bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${strategy.isActive ? 'bg-green-500' : 'bg-gray-500'}`} />
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {strategy.tokenIn} → {strategy.tokenOut}
                    </h3>
                    <p className="text-sm text-gray-400">Created: {strategy.created}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors">
                    {strategy.isActive ? (
                      <PauseIcon className="w-5 h-5" />
                    ) : (
                      <PlayIcon className="w-5 h-5" />
                    )}
                  </button>
                  <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors">
                    <PencilIcon className="w-5 h-5" />
                  </button>
                  <button className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Amount</p>
                  <p className="text-sm font-semibold text-white">{strategy.amount} {strategy.tokenIn}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Take Profit</p>
                  <p className="text-sm font-semibold text-green-400">+{strategy.takeProfit}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Stop Loss</p>
                  <p className="text-sm font-semibold text-red-400">-{strategy.stopLoss}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Status</p>
                  <p className={`text-sm font-semibold ${strategy.isActive ? 'text-green-400' : 'text-gray-400'}`}>
                    {strategy.isActive ? 'Active' : 'Paused'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
