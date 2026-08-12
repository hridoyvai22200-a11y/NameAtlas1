import type { VercelRequest, VercelResponse } from '@vercel/node';
import { lookupNameWithGemini } from '../src/server/geminiService';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { query } = body;
    const result = await lookupNameWithGemini(query);
    return res.status(200).json(result);
  } catch (err: any) {
    console.error('Vercel API lookup error:', err);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
}
