import type { NextApiRequest, NextApiResponse } from 'next';

// Simple stub for ingesting IoT data and relaying to blockchain oracle
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'oracle.json');
if (!fs.existsSync(path.dirname(DATA_FILE))) fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { assetId, timestamp, power } = req.body;
    if (!assetId || typeof power !== 'number') return res.status(400).json({ error: 'invalid payload' });
    const entry = { assetId, timestamp: timestamp || Date.now(), power };
    let arr = [];
    try {
      if (fs.existsSync(DATA_FILE)) arr = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')) || [];
    } catch {
      arr = [];
    }
    arr.push(entry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(arr.slice(-1000)), 'utf-8');
    console.log('oracle saved', entry);
    return res.status(200).json({ success: true });
  } else if (req.method === 'GET') {
    try {
      const data = fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')) : [];
      return res.status(200).json({ data: data.slice(-50) });
    } catch {
      return res.status(500).json({ error: 'failed to read oracle data' });
    }
  } else {
    res.status(405).end();
  }
}
