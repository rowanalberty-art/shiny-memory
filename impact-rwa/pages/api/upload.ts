import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const body = req.body;
    const raw = JSON.stringify(body);
    const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 46);
    const filename = `meta-${hash}.json`;
    const filePath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filePath, raw, 'utf-8');
    // return a pseudo-ipfs URI so frontend can continue
    return res.status(200).json({ uri: `ipfs://local/${hash}`, path: `/data/${filename}` });
  } catch (err) {
    console.error('upload error', err);
    return res.status(500).json({ error: 'upload failed' });
  }
}
