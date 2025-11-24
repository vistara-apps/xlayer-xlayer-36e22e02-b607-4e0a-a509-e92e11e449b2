'use client';

import { useState, useEffect } from 'react';
import { POPULAR_TOKENS, DEFAULT_SLIPPAGE, DEFAULT_PRIORITY_FEE } from '@/lib/constants';
import { TokenInfo } from '@/lib/types';
import { analytics } from '@/lib/analytics';

export default function CreateStrategy() {
  const [tokenIn, setTokenIn] = useState<TokenInfo>(POPULAR_TOKENS[0]);
  const [tokenOut, setTokenOut] = useState<TokenInfo>(POPULAR_TOKENS[1]);
  const [amount, setAmount] = useState('');
  const [slippage, setSlippage] = useState(DEFAULT_SLIPPAGE);
  const [priorityFee, setPriorityFee] = useState(DEFAULT_PRIORITY_FEE);
  const [takeProfit, setTakeProfit] = useState('5');
  const [stopLoss, setStopLoss] = useState('3');

  useEffect(() => {
    if (analytics) {
      analytics.trackAction('view_create_strategy');
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (analytics) {
      analytics.trackAction('create_strategy', {
        tokenIn: tokenIn.symbol,
        tokenOut: tokenOut.symbol,
        amount,
      });
    }
    console.log('Creating strategy:', {
      tokenIn,
      tokenOut,
      amount,
      slippage,
      priorityFee,
      takeProfit,
      stopLoss,
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Create Trading Strategy</h2>

      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Token In
            </label>
            <select
              value={tokenIn.address}
              onChange={(e) => {
                const token = POPULAR_TOKENS.find(t => t.address === e.target.value);
                if (token) setTokenIn(token);
              }}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {POPULAR_TOKENS.map((token) => (
                <option key={token.address} value={token.address}>
                  {token.symbol} - {token.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Token Out
            </label>
            <select
              value={tokenOut.address}
              onChange={(e) => {
                const token = POPULAR_TOKENS.find(t => t.address === e.target.value);
                if (token) setTokenOut(token);
              }}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {POPULAR_TOKENS.map((token) => (
                <option key={token.address} value={token.address}>
                  {token.symbol} - {token.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Amount ({tokenIn.symbol})
          </label>
          <input
            type="number"
            step="0.000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Slippage Tolerance (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={slippage}
              onChange={(e) => setSlippage(parseFloat(e.target.value))}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Priority Fee (Gwei)
            </label>
            <input
              type="number"
              step="0.1"
              value={priorityFee}
              onChange={(e) => setPriorityFee(parseFloat(e.target.value))}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Take Profit (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Stop Loss (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
        </div>

        <div className="bg-gray-700 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-white mb-2">Strategy Summary</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex justify-between">
              <span>Swap:</span>
              <span className="font-mono">{amount || '0'} {tokenIn.symbol} → {tokenOut.symbol}</span>
            </div>
            <div className="flex justify-between">
              <span>Take Profit:</span>
              <span className="text-green-400">+{takeProfit}%</span>
            </div>
            <div className="flex justify-between">
              <span>Stop Loss:</span>
              <span className="text-red-400">-{stopLoss}%</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Gas:</span>
              <span className="font-mono">~0.0001 OKB</span>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg"
          >
            Create Strategy
          </button>
          <button
            type="button"
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>
      </form>

      <div className="mt-6 bg-yellow-900 border border-yellow-700 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-yellow-200 mb-2">Important Notes</h4>
        <ul className="space-y-1 text-sm text-yellow-200">
          <li>• Ensure you have approved token spending before creating a strategy</li>
          <li>• Strategies execute automatically when conditions are met</li>
          <li>• You can pause or modify strategies at any time</li>
          <li>• Gas fees are paid in OKB on X Layer</li>
        </ul>
      </div>
    </div>
  );
}
