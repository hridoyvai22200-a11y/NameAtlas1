import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { generateNamesWithGemini, lookupNameWithGemini } from './src/server/geminiService.js';

dotenv.config({ path: '.env.local' });
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Robots.txt
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Sitemap: ${process.env.APP_URL || 'http://localhost:3000'}/sitemap.xml`);
});

// Sitemap.xml
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  const baseUrl = process.env.APP_URL || 'http://localhost:3000';
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
});

// API Route: Generate Names (supports both /api/generate and /api/generate-name)
const handleGenerate = async (req: express.Request, res: express.Response) => {
  try {
    const result = await generateNamesWithGemini(req.body || {});
    return res.json(result);
  } catch (err: any) {
    console.error('Server generate endpoint error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error while generating names.' });
  }
};

app.post('/api/generate', handleGenerate);
app.post('/api/generate-name', handleGenerate);

// API Route: Name Etymology Lookup
app.post('/api/lookup', async (req, res) => {
  try {
    const { query } = req.body || {};
    const result = await lookupNameWithGemini(query);
    return res.json(result);
  } catch (err: any) {
    console.error('Server lookup endpoint error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error while looking up name.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
