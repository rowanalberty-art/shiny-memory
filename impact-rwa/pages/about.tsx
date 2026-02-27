import type { NextPage } from 'next';

const About: NextPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">About SunChain Impact</h1>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Our Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          SunChain Impact is democratizing access to renewable energy investments globally. We combine blockchain-based fractional tokenization with AI-driven insights to make off-grid solar installations accessible to investors worldwide—without requiring institutional capital or intermediaries.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">The Problem We Solve</h2>
        <div className="space-y-3 text-gray-300">
          <p><strong className="text-primary">High barriers to entry:</strong> Off-grid solar projects in emerging markets require large upfront investments, limiting participation to institutions.</p>
          <p><strong className="text-secondary">Opacity:</strong> Investors lack real-time, trustworthy data on asset performance and location.</p>
          <p><strong className="text-accent">Inefficient valuations:</strong> Manual assessments slow down trading and capital reallocation.</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Our Solution</h2>
        <div className="grid md:grid-cols-2 gap-4 text-gray-300">
          <div className="bg-slate-800 p-4 rounded border border-slate-700">
            <p className="font-semibold text-primary mb-2"><span className="inline-block animate-pulse">🔐</span> Fractional Tokenization</p>
            <p>Break down high-value solar installations into small, tradeable ownership tokens, enabling global retail investors and impact funds.</p>
          </div>
          <div className="bg-slate-800 p-4 rounded border border-slate-700">
            <p className="font-semibold text-secondary mb-2"><span className="inline-block animate-pulse">📡</span> IoT & Oracles</p>
            <p>Real-time sensor data from installations ensure transparency and enable automated, data-driven compliance checks.</p>
          </div>
          <div className="bg-slate-800 p-4 rounded border border-slate-700">
            <p className="font-semibold text-accent mb-2"><span className="inline-block animate-pulse">📊</span> AI Forecasting</p>
            <p>Machine learning models predict energy output, enabling dynamic valuations and efficient secondary market pricing.</p>
          </div>
          <div className="bg-slate-800 p-4 rounded border border-slate-700">
            <p className="font-semibold text-primary mb-2"><span className="inline-block animate-pulse">🌐</span> Global Reach</p>
            <p>Blockchain infrastructure bypasses geographic constraints, connecting investors in developed markets with projects in emerging regions.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Market Opportunity</h2>
        <p className="text-gray-300 leading-relaxed">
          The global off-grid and mini-grid solar market exceeds $20B annually and is growing 18% year-over-year. Traditional finance has largely ignored this segment due to fragmentation and perceived risk. SunChain Impact taps into <strong>underserved emerging markets</strong> where community solar, school electrification, and clinic power networks represent immense untapped investment potential.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Regulatory Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          SunChain Impact tokens represent non-yielding fractional ownership of physical assets—not securities, derivatives, or pooled investment funds. This structure qualifies for lighter-touch regulation in most jurisdictions, enabling faster deployment and lower compliance overhead while maintaining investor protection through immutable on-chain records and third-party custody partnerships.
        </p>
      </section>
    </div>
  );
};

export default About;
