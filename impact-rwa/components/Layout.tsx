"use client";

import React, { ReactNode } from 'react';
import ConnectWallet from './ConnectWallet';
import Link from 'next/link';

interface Props {
  children: ReactNode;
}

function Layout({ children }: Props) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl inline-block group-hover:animate-spin-slow">☀️</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">SunChain</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            
            <Link href="/" className="text-gray-300 hover:text-white transition hover:animate-pulse">Home</Link>
            <Link href="/features" className="text-gray-300 hover:text-white transition hover:animate-pulse">Features</Link>
            <Link href="/about" className="text-gray-300 hover:text-white transition hover:animate-pulse">About</Link>
            <Link href="/mint" className="text-gray-300 hover:text-white transition hover:animate-pulse">Mint</Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-white transition hover:animate-pulse">Forecast</Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition hover:animate-pulse">Contact</Link>
          </nav>

          {/* Wallet */}
          <ConnectWallet />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 animate-fade-in">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-3 text-primary">Product</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/features" className="hover:text-white transition">Features</Link></li>
                <li><Link href="/mint" className="hover:text-white transition">Mint Assets</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition">Forecast</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-secondary">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-accent">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Disclosures</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Connect</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p><a href="https://twitter.com" className="hover:text-white transition">Twitter / X</a></p>
                <p><a href="https://discord.com" className="hover:text-white transition">Discord</a></p>
                <p><a href="https://github.com" className="hover:text-white transition">GitHub</a></p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-6 text-center text-sm text-gray-400">
            <p>© 2026 SunChain Impact. Democratizing renewable energy investment.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
