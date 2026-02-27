import type { NextApiRequest, NextApiResponse } from 'next';

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).end();
    return;
  }
  try {
    const aiRes = await fetch(`${AI_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await aiRes.json();
    res.status(aiRes.status).json(data);
  } catch (err) {
    console.error('forecast proxy error', err);
    res.status(500).json({ error: 'failed to reach AI service' });
  }
}
