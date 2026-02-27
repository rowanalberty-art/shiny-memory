import { useState } from 'react';
import { Signer } from 'ethers';
import { useWallet } from '../components/WalletProvider';
import { getAssetContract } from '../utils/asset';

interface WalletContextType {
  address: string | null;
  signer: Signer | null;
}

const MintPage = () => {
  const { address, signer } = useWallet() as WalletContextType;
  const [metadata, setMetadata] = useState('');
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  const mint = async () => {
    setError('');
    try {
      if (!signer || !address) {
        setError('Connect wallet first');
        return;
      }
      // upload metadata to local IPFS-like service first
      let uri = metadata;
      if (!uri.startsWith('ipfs://')) {
        const up = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'SunChain asset', metadata })
        });
        const ud = await up.json();
        uri = ud.uri || uri;
      }

      const contract = getAssetContract(signer as Signer);
      const tx = await contract.mint(address, uri);
      const receipt = await tx.wait();
      setTxHash(receipt.transactionHash);
    } catch (e) {
      const err = e as Error;
      setError(err?.message || String(e) || 'mint failed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Mint Asset Token</h1>
        <p className="text-gray-400">Create a new fractional ownership token for your renewable energy asset.</p>
      </div>

      {!address && (
        <div className="bg-yellow-500/20 border border-yellow-500/50 p-6 rounded-lg text-yellow-300">
          <p className="font-semibold mb-2">⚠️ Wallet Not Connected</p>
          <p>Please connect your Ethereum wallet using the &quot;Connect Wallet&quot; button in the header to mint a new asset.</p>
        </div>
      )}

      {address && (
        <div className="bg-slate-800 p-8 rounded-lg border border-slate-700 space-y-6">
          <div className="bg-slate-700/50 p-4 rounded border border-slate-600">
            <p className="text-sm text-gray-400">Connected Wallet:</p>
            <p className="font-mono text-green-400 text-sm">{address}</p>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium">Asset Metadata URI</label>
            <input
              type="text"
              placeholder="e.g., ipfs://QmXxxx or https://example.com/metadata.json"
              className="w-full p-3 rounded bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:border-primary"
              value={metadata}
              onChange={(e) => setMetadata(e.target.value)}
            />
            <p className="text-xs text-gray-400">Link to JSON metadata describing the solar asset (location, specs, images).</p>
          </div>

          <button
            onClick={mint}
            disabled={!metadata}
            className="w-full py-3 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Mint Token
          </button>

          {txHash && (
            <div className="bg-green-500/20 border border-green-500/50 p-4 rounded-lg">
              <p className="text-green-400 font-semibold mb-2">✓ Token Minted Successfully!</p>
              <p className="text-sm text-gray-300">Transaction Hash:</p>
              <p className="text-xs font-mono text-green-300 break-all">{txHash}</p>
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-lg">
              <p className="text-red-400 font-semibold">✗ Error</p>
              <p className="text-sm text-gray-300">{error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MintPage;
