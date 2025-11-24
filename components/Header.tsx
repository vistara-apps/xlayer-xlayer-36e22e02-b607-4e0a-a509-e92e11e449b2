'use client';

import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { formatEther } from 'viem';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export default function Header() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({
    address: address,
  });

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">X</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">XLayer TradeFlow</h1>
              <p className="text-xs text-gray-400">Automated DeFi Trading</p>
            </div>
          </div>

          {isConnected && (
            <div className="flex items-center space-x-4">
              <div className="bg-gray-700 rounded-lg px-4 py-2">
                <div className="text-xs text-gray-400 mb-1">Balance</div>
                <div className="text-sm font-semibold text-white">
                  {balance ? parseFloat(formatEther(balance.value)).toFixed(4) : '0.0000'} OKB
                </div>
              </div>
              
              <div className="bg-gray-700 rounded-lg px-4 py-2">
                <div className="text-xs text-gray-400 mb-1">Wallet</div>
                <div className="text-sm font-mono text-white">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </div>
              </div>

              <button
                onClick={() => disconnect()}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                <span>Disconnect</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
