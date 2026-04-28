import express from 'express';
import compression from 'compression';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 4000;

  app.use(compression());
  app.use(express.json());
  
  // --- SSL/SECURITY HARDENING (Point 7) ---
  app.use((req, res, next) => {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https://images.unsplash.com https://picsum.photos; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; frame-src 'none'; object-src 'none';");
    next();
  });

// API Route for Contact Form (Proxy to Google Sheets)
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message, companyName, role, domain, date, time } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    const sanitize = (str: string) => str ? String(str).replace(/[<>]/g, '').trim() : 'N/A';
    
    const cleanData = {
      name: sanitize(name),
      email: email.trim().toLowerCase(),
      role: sanitize(role),
      companyName: sanitize(companyName),
      domain: sanitize(domain),
      message: sanitize(message),
      date: date || 'N/A',
      time: time || 'N/A'
    };

    let scriptUrl = (process.env.GOOGLE_SHEET_WEB_APP_URL || '').trim();
    scriptUrl = scriptUrl.replace(/['"\[\]]/g, '');

    if (!scriptUrl || !scriptUrl.startsWith('https://')) {
      console.error('DIAGNOSTIC_ALERT: GOOGLE_SHEET_WEB_APP_URL is missing or invalid.');
      return res.status(500).json({ 
        error: 'SERVER_CONFIG_ERROR: URL MISSING OR INVALID', 
        details: 'CONTACT_LINK_IS_EMPTY. Please check your environment variables.' 
      });
    }

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleanData),
      redirect: 'follow'
    });

    if (response.ok) {
      res.json({ success: true });
    } else {
      res.status(response.status).json({ error: 'Transmission Rejected' });
    }
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server failure during transmission' });
  }
});

// API Route for Career Applications (Proxy to Google Sheets)
app.post('/api/apply', async (req, res) => {
  try {
    const { name, email, role, portfolio, experience, message, date, time } = req.body;

    if (!name || !email || !role || !message) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    const sanitize = (str: string) => str ? String(str).replace(/[<>]/g, '').trim() : 'N/A';

    const cleanData = {
      name: sanitize(name),
      email: email.trim().toLowerCase(),
      role: sanitize(role),
      portfolio: sanitize(portfolio),
      experience: sanitize(experience),
      message: sanitize(message),
      date: date || 'N/A',
      time: time || 'N/A'
    };

    let scriptUrl = (process.env.GOOGLE_CAREERS_WEB_APP_URL || '').trim();
    scriptUrl = scriptUrl.replace(/['"\[\]]/g, '');

    if (!scriptUrl || !scriptUrl.startsWith('https://')) {
      console.error('DIAGNOSTIC_ALERT: GOOGLE_CAREERS_WEB_APP_URL is missing or invalid.');
      return res.status(500).json({ 
        error: 'SERVER_CONFIG_ERROR: URL MISSING OR INVALID', 
        details: 'CAREERS_LINK_IS_EMPTY. Please check your environment variables.' 
      });
    }

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleanData),
      redirect: 'follow'
    });

    if (response.ok) {
      res.json({ success: true });
    } else {
      res.status(response.status).json({ error: 'Transmission Rejected' });
    }
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server failure during transmission' });
  }
});

  // Vite Integration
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
    console.log(`Ebexta Server Operating on port ${PORT}`);
  });
}

startServer();
