import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateHandler } from './server/ai-provider.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.post('/api/generate', generateHandler);
app.get('/api/health', (_req, res) => res.json({ ok: true, providers: ['openai', 'gemini', 'anthropic', 'openrouter', 'groq', 'deepseek', 'mistral', 'custom'] }));

const dir = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(dir, 'dist');
app.use(express.static(dist));
app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));

const port = Number(process.env.PORT || 8787);
app.listen(port, '0.0.0.0', () => console.log(`Studio AI API: http://localhost:${port}`));
