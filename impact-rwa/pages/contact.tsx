import type { NextPage } from 'next';
import { useState } from 'react';

const Contact: NextPage = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just log and show success
    console.log('Contact form:', { name, email, message });
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Get in Touch</h1>
        <p className="text-gray-300">Have questions about SunChain Impact? We&apos;d love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center">
          <p className="text-sm text-gray-400 mb-2">Email</p>
          <p className="text-lg font-semibold">team@sunchain.io</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center">
          <p className="text-sm text-gray-400 mb-2">Discord</p>
          <p className="text-lg font-semibold">discord.gg/sunchain</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center">
          <p className="text-sm text-gray-400 mb-2">Twitter</p>
          <p className="text-lg font-semibold">@SunChainImpact</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-lg border border-slate-700 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:border-primary"
            placeholder="Your name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:border-primary"
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 rounded bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:border-primary h-40 resize-none"
            placeholder="Tell us how we can help..."
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-primary to-secondary rounded text-white font-semibold hover:opacity-90 transition"
        >
          {submitted ? '✓ Message Received!' : 'Send Message'}
        </button>
      </form>

      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="font-semibold mb-3">Interested in Partnering?</h3>
        <p className="text-gray-300 text-sm mb-4">
          We&apos;re looking for custodial partners, solar installers, impact funds, and institutional investors. If you&apos;d like to explore collaboration opportunities, reach out and we&apos;ll connect you with the right team member.
        </p>
        <a href="mailto:partnerships@sunchain.io" className="text-primary font-semibold hover:underline">partnerships@sunchain.io</a>
      </div>
    </div>
  );
};

export default Contact;
