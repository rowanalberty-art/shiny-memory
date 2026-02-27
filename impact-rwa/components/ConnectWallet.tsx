"use client";

import { useWallet } from './WalletProvider';

export default function ConnectWallet() {
  const { address, connect, disconnect } = useWallet();

  if (address)
    return (
      <div className="flex items-center space-x-2">
        <span className="text-sm">{address.slice(0, 6)}...{address.slice(-4)}</span>
        <button
          onClick={() => disconnect()}
          className="px-2 py-1 bg-red-600 rounded text-white text-xs"
        >
          Disconnect
        </button>
      </div>
    );

  return (
    <button
      onClick={() => connect().catch((e) => console.error(e))}
      className="px-4 py-2 bg-primary rounded text-white"
    >
      Connect Wallet
    </button>
  );
}
