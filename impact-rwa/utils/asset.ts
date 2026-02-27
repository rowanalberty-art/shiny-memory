import { ethers } from 'ethers';

// placeholder address; replace after deployment
export const ASSET_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_ASSET_ADDRESS || '';

// minimal ABI: mint and tokenURI
export const assetAbi = [
  'function mint(address to, string uri) external returns (uint256)',
  'function tokenURI(uint256 tokenId) external view returns (string)'
];

export function getAssetContract(signerOrProvider: ethers.Signer | ethers.providers.Provider) {
  return new ethers.Contract(ASSET_CONTRACT_ADDRESS, assetAbi, signerOrProvider);
}
