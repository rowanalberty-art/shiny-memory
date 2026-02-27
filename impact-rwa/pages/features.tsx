import type { NextPage } from 'next';
import AnimatedCard from '../components/AnimatedCard';

const Features: NextPage = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Features & Technology</h1>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Core Platform Features</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold text-primary mb-3"><span className="inline-block animate-pulse">🔐</span> Asset Tokenization</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ ERC-721 fractional NFTs backed by physical assets</li>
              <li>✓ On-chain provenance and custody attestations</li>
              <li>✓ Immutable metadata on IPFS</li>
              <li>✓ Automated mint/burn workflows</li>
            </ul>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold text-secondary mb-3"><span className="inline-block animate-pulse">📊</span> AI Forecasting</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ PyTorch time-series models for energy output prediction</li>
              <li>✓ Confidence scoring and uncertainty bounds</li>
              <li>✓ Multimodal analysis (weather, historical, IoT data)</li>
              <li>✓ Real-time inference via FastAPI microservice</li>
            </ul>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold text-accent mb-3"><span className="inline-block animate-pulse">📡</span> IoT & Oracles</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ LoRaWAN/MQTT sensor integration</li>
              <li>✓ Real-time power generation monitoring</li>
              <li>✓ Chainlink oracle feed support</li>
              <li>✓ Tamper-proof data validation</li>
            </ul>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold text-primary mb-3"><span className="inline-block animate-pulse">💼</span> Compliance & Governance</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ Tiered KYC/AML integration (Onfido)</li>
              <li>✓ Exposure limits & transaction monitoring</li>
              <li>✓ Audit logs & compliance dashboards</li>
              <li>✓ Multi-sig treasury controls</li>
            </ul>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold text-secondary mb-3"><span className="inline-block animate-pulse">🏪</span> Marketplace</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ Limit/market orders for fractions</li>
              <li>✓ Price discovery via orderbook</li>
              <li>✓ Secondary trading with royalties</li>
              <li>✓ Auction support for rare assets</li>
            </ul>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold text-accent mb-3"><span className="inline-block animate-pulse">📈</span> Analytics & Impact</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ Portfolio dashboards with real-time metrics</li>
              <li>✓ Carbon impact tracking (CO₂ avoided)</li>
              <li>✓ Community benefit reporting</li>
              <li>✓ Tax-ready export & reporting</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Exclusive Features</h2>
        <p className="text-gray-400">Premium capabilities for institutional partners and early backers — animated to showcase the experience.</p>
        <div className="grid md:grid-cols-3 gap-6">
          <AnimatedCard
            title="Priority Asset Listing"
            desc="List pilot assets with priority matching to vetted investors and reduced fees."
            accent="bg-secondary"
            icon={<span className="text-xl">⚡</span>}
          />

          <AnimatedCard
            title="Advanced Forecasting"
            desc="Higher-frequency predictions with ensemble models and logged provenance for audits."
            accent="bg-accent"
            icon={<span className="text-xl">📈</span>}
          />

          <AnimatedCard
            title="Custodial Integrations"
            desc="Connect to third-party custodians for secure on-chain/off-chain custody workflows."
            accent="bg-primary"
            icon={<span className="text-xl">🔒</span>}
          />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Technology Stack</h2>
        
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 space-y-4">
          <div>
            <p className="font-semibold text-primary mb-2">Frontend & UI</p>
            <p className="text-gray-300 text-sm">Next.js 14 + React 18 + Tailwind CSS with dark professional theme. Responsive design optimized for mobile and desktop.</p>
          </div>
          <div>
            <p className="font-semibold text-secondary mb-2">Blockchain & Smart Contracts</p>
            <p className="text-gray-300 text-sm">Solidity (ERC-721), Hardhat testing. Deploy on Polygon, Base, or Solana. Low-cost, high-throughput L2s.</p>
          </div>
          <div>
            <p className="font-semibold text-accent mb-2">Wallet & Authentication</p>
            <p className="text-gray-300 text-sm">MetaMask + ethers.js for chain interaction. NextAuth optional for traditional email/social login.</p>
          </div>
          <div>
            <p className="font-semibold text-primary mb-2">AI & Machine Learning</p>
            <p className="text-gray-300 text-sm">PyTorch for time-series forecasting. FastAPI microservice with GPU support for inference. Real-time predictions at scale.</p>
          </div>
          <div>
            <p className="font-semibold text-secondary mb-2">Data & Storage</p>
            <p className="text-gray-300 text-sm">IPFS for immutable metadata. PostgreSQL for off-chain registry. S3 for sensor logs and training data.</p>
          </div>
          <div>
            <p className="font-semibold text-accent mb-2">DevOps & Deployment</p>
            <p className="text-gray-300 text-sm">GitHub Codespaces for dev. Vercel for frontend, Render/AWS for services. GitHub Actions CI/CD.</p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Roadmap</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-primary p-4 bg-slate-800/50 rounded">
            <p className="font-semibold text-primary">Q2 2026: MVP Launch</p>
            <p className="text-gray-300 text-sm">Testnet deployment, first pilot assets (East Africa solar), community beta.</p>
          </div>
          <div className="border-l-4 border-secondary p-4 bg-slate-800/50 rounded">
            <p className="font-semibold text-secondary">Q3 2026: Mainnet & Expansion</p>
            <p className="text-gray-300 text-sm">Polygon mainnet, real IoT integrations, carbon credit integrations.</p>
          </div>
          <div className="border-l-4 border-accent p-4 bg-slate-800/50 rounded">
            <p className="font-semibold text-accent">Q4 2026: Global Scaling</p>
            <p className="text-gray-300 text-sm">Multi-chain support, institutional partnerships, impact fund integrations.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
