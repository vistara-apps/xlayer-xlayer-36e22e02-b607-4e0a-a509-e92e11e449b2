'use client';

import { useConnect } from 'wagmi';
import { WalletIcon } from '@heroicons/react/24/outline';

export default function WalletConnect() {
  const { connectors, connect, isPending } = useConnect();

  return (
    <div className="space-y-4">
      {connectors.map((connector) => (
        <button
          key={connector.uid}
          onClick={() => connect({ connector })}
          disabled={isPending}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center space-x-3 transition-colors shadow-lg"
        >
          <WalletIcon className="w-6 h-6" />
          <span>
            {isPending ? 'Connecting...' : `Connect with ${connector.name}`}
          </span>
        </button>
      ))}
      
      <div className="text-center text-sm text-gray-400 mt-4">
        <p>Supported wallets: OKX Wallet, MetaMask, WalletConnect</p>
        <p className="mt-2">Network: X Layer (Chain ID: 196)</p>
      </div>
    </div>
  );
}
