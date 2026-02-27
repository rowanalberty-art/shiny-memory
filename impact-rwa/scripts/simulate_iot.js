const fetch = require('node-fetch');

const ASSET_ID = process.env.ASSET_ID || 'asset-demo-1';
const URL = process.env.ORACLE_URL || 'http://localhost:3000/api/oracle';

async function send(payload) {
  try {
    const res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const j = await res.json();
    console.log('sent', payload, '->', j);
  } catch (e) {
    console.error('send error', e.message || e);
  }
}

async function run() {
  let t = 0;
  setInterval(async () => {
    t++;
    const power = Math.max(0, 5 + Math.sin(t / 5) * 3 + (Math.random() - 0.5));
    await send({ assetId: ASSET_ID, timestamp: Date.now(), power });
  }, 3000);
}

run();
