"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ethers, type Signer, type providers } from "ethers";

type WalletContextType = {
  address: string | null;
  provider: providers.Web3Provider | null;
  signer: Signer | null;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within WalletProvider");
  return ctx;
};

export default function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [provider, setProvider] = useState<providers.Web3Provider | null>(null);
  const [signer, setSigner] = useState<Signer | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as { ethereum?: { on: (event: string, cb: (accounts: string[]) => void) => void; }; };
    if (win.ethereum) {
      const p = new ethers.providers.Web3Provider(win.ethereum as providers.ExternalProvider);
      setProvider(p);
      p.listAccounts().then((accounts) => {
        if (accounts && accounts[0]) setAddress(accounts[0]);
        if (accounts && accounts[0]) setSigner(p.getSigner());
      });
      win.ethereum.on("accountsChanged", (accounts: string[]) => {
        if (accounts.length === 0) {
          setAddress(null);
          setSigner(null);
        } else {
          setAddress(accounts[0]);
          setSigner(p.getSigner());
        }
      });
    }
  }, []);

  const connect = async () => {
    if (typeof window === "undefined") throw new Error("No window");
    const win = window as unknown as { ethereum?: object };
    if (!win.ethereum) throw new Error("No ethereum provider");
    const p = new ethers.providers.Web3Provider(win.ethereum as providers.ExternalProvider);
    await p.send("eth_requestAccounts", []);
    const s = p.getSigner();
    const addr = await s.getAddress();
    setProvider(p);
    setSigner(s);
    setAddress(addr);
  };

  const disconnect = () => {
    setAddress(null);
    setSigner(null);
    setProvider(null);
  };

  return (
    <WalletContext.Provider value={{ address, provider, signer, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}
