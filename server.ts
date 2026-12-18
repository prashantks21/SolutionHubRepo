import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import dotenv from 'dotenv';
import { DEFAULT_CMS_CONTENT } from './src/data/defaultContent.ts';
import type { CmsContent, EnquiryRecord } from './src/types/site.ts';
import {
  MAX_ATTACHMENT_BYTES,
  sanitizeText,
  validateAttachmentMetadata,
  validateEnquiryForm,
} from './src/utils/validation.ts';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const CMS_FILE = path.resolve(DATA_DIR, 'cms.json');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/projects',
  '/why-choose-us',
  '/contact',
  '/privacy-policy',
  '/terms',
];

function ensureDataStorage() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(CMS_FILE)) {
    fs.writeFileSync(CMS_FILE, JSON.stringify(DEFAULT_CMS_CONTENT, null, 2), 'utf8');
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readCmsContent(): CmsContent {
  ensureDataStorage();
  try {
    const raw = fs.readFileSync(CMS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as CmsContent;
    if (Array.isArray(parsed.services) && Array.isArray(parsed.projects)) {
      return parsed;
    }
  } catch {
    // fallback below
  }
  return DEFAULT_CMS_CONTENT;
}

function readEnquiries(): EnquiryRecord[] {
  ensureDataStorage();
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as EnquiryRecord[];
    }
  } catch {
    // fallback
  }
  return [];
}

function writeEnquiries(records: EnquiryRecord[]): void {
  ensureDataStorage();
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(records, null, 2), 'utf8');
}

function resolveBaseUrl(req: express.Request): string {
  const appUrl = (process.env.APP_URL || '').trim();
  if (appUrl && !appUrl.includes('MY_APP_URL')) {
    return appUrl.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || 'solutionhubpl.com';
  return `${proto}://${host}`;
}

async function startServer() {
  ensureDataStorage();
  const app = express();
  app.set('trust proxy', 1);

  // Allow up to 15MB JSON body to accommodate base64-encoded 10MB attachments
  app.use(express.json({ limit: '15mb' }));

  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const lastmod = new Date().toISOString().split('T')[0];
    const urls = PUBLIC_ROUTES.map(
      (route) => `  <url>
    <loc>${baseUrl}${route === '/' ? '' : route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route === '/' || route === '/projects' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`
    ).join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/cms', (_req, res) => {
    res.json(readCmsContent());
  });

  app.post('/api/enquiries', (req, res) => {
    const raw = req.body || {};

    // Honeypot check: silently accept spam traps without storing
    if (typeof raw.websiteUrl === 'string' && raw.websiteUrl.trim().length > 0) {
      res.status(201).json({
        ok: true,
        referenceId: `SH-${Date.now().toString().slice(-6)}`,
        recipientEmail: 'gunjansharma@solutionhubpl.com',
      });
      return;
    }

    const attachmentPayload =
      raw.attachment && typeof raw.attachment === 'object'
        ? {
            name: sanitizeText(String(raw.attachment.name || ''), 160),
            size: Number(raw.attachment.size || 0),
            base64: typeof raw.attachment.base64 === 'string' ? raw.attachment.base64 : '',
          }
        : null;

    const formValues = {
      name: String(raw.name || ''),
      company: String(raw.company || ''),
      phone: String(raw.phone || ''),
      email: String(raw.email || ''),
      serviceInterest: String(raw.serviceInterest || ''),
      projectLocation: String(raw.projectLocation || ''),
      message: String(raw.message || ''),
    };

    const validation = validateEnquiryForm(
      formValues,
      attachmentPayload ? { name: attachmentPayload.name, size: attachmentPayload.size } : null
    );

    if (!validation.valid) {
      res.status(400).json({ error: 'Validation failed.', errors: validation.errors });
      return;
    }

    let savedAttachmentName: string | undefined;
    let savedAttachmentSize: number | undefined;

    if (attachmentPayload) {
      const check = validateAttachmentMetadata(attachmentPayload.name, attachmentPayload.size);
      if (!check.valid) {
        res.status(400).json({ error: check.error });
        return;
      }
      const cleanBase = path
        .basename(attachmentPayload.name)
        .replace(/[^a-zA-Z0-9._-]/g, '_');
      const uniqueName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${cleanBase}`;
      const resolvedPath = path.resolve(UPLOADS_DIR, uniqueName);
      if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid attachment filename.' });
        return;
      }
      const rawBase64 = attachmentPayload.base64.includes(',')
        ? attachmentPayload.base64.split(',').pop() || ''
        : attachmentPayload.base64;
      const buffer = Buffer.from(rawBase64, 'base64');
      if (buffer.byteLength > MAX_ATTACHMENT_BYTES) {
        res.status(400).json({ error: 'Attachment exceeds the 10 MB limit.' });
        return;
      }
      fs.writeFileSync(resolvedPath, buffer);
      savedAttachmentName = cleanBase;
      savedAttachmentSize = buffer.byteLength;
    }

    const record: EnquiryRecord = {
      id: `SH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      name: sanitizeText(formValues.name, 120),
      company: sanitizeText(formValues.company, 160),
      phone: sanitizeText(formValues.phone, 30),
      email: sanitizeText(formValues.email, 200),
      serviceInterest: sanitizeText(formValues.serviceInterest, 200),
      projectLocation: sanitizeText(formValues.projectLocation, 160),
      message: sanitizeText(formValues.message, 3000),
      attachmentName: savedAttachmentName,
      attachmentSizeBytes: savedAttachmentSize,
      createdAt: new Date().toISOString(),
      recipientEmail: 'gunjansharma@solutionhubpl.com',
    };

    const existing = readEnquiries();
    existing.unshift(record);
    writeEnquiries(existing.slice(0, 500));

    res.status(201).json({
      ok: true,
      referenceId: record.id,
      recipientEmail: record.recipientEmail,
      createdAt: record.createdAt,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Solution Hub Consulting server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
