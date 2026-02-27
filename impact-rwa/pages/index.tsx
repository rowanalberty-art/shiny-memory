import type { NextPage } from 'next';
import Link from 'next/link';
import HeroNebula from '../components/HeroNebula';

const Home: NextPage = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-12 border border-slate-700 overflow-hidden">
        <HeroNebula />
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">SunChain Impact</h1>
          <p className="text-xl text-gray-300">
            Democratizing renewable energy investment through blockchain-backed fractional ownership and AI-driven insights.
          </p>
          <div className="flex justify-center space-x-4 pt-4">
            <Link href="/mint" className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-semibold hover:opacity-90">
              Mint Asset Token
            </Link>
            <Link href="/dashboard" className="px-8 py-3 border border-primary rounded-lg text-primary font-semibold hover:bg-primary/10">
              View Forecast
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Why SunChain Impact?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-800 rounded-lg border border-slate-700 hover:border-primary/50 transition">
            <h3 className="text-lg font-semibold text-primary mb-3"><span className="inline-block animate-bounce">💡</span> Transparent Ownership</h3>
            <p className="text-gray-400">On-chain tokenization ensures full ownership transparency and immutable asset records.</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-lg border border-slate-700 hover:border-primary/50 transition">
            <h3 className="text-lg font-semibold text-secondary mb-3"><span className="inline-block animate-bounce">🤖</span> AI-Powered Insights</h3>
            <p className="text-gray-400">Predict energy output and asset performance with state-of-the-art PyTorch models.</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-lg border border-slate-700 hover:border-primary/50 transition">
            <h3 className="text-lg font-semibold text-accent mb-3"><span className="inline-block animate-bounce">🌍</span> Global Impact</h3>
            <p className="text-gray-400">Support off-grid solar in emerging markets and track real-world environmental benefit.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-slate-700">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <h3 className="text-2xl font-bold">Ready to Invest in Clean Energy?</h3>
          <p className="text-gray-300">Browse available assets, mint tokens, and use AI forecasting to make informed decisions.</p>
          <Link href="/mint" className="inline-block px-8 py-3 bg-primary rounded-lg text-white font-semibold hover:opacity-90">
            Start Minting Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
