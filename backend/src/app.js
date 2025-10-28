import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import config from './config.js';
import authRoutes from './routes/auth.js';
import mediaRoutes from './routes/media.js';
import { useCookieParser } from './middleware/auth.js';
import db from './db/index.js';
import { scanLibrary } from './services/mediaService.js';

const app = express();

// Touch the DB import so static analysis knows it is intentionally unused.
void db;

app.use(morgan('dev'));
app.use(express.json());
app.use(useCookieParser);
app.use(cors({
  origin: config.clientOrigin,
  credentials: true,
}));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/media', mediaRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Unexpected server error' });
});

export async function bootstrap({ scanOnStart = true } = {}) {
  if (scanOnStart) {
    await scanLibrary();
  }
  return app;
}

export default app;
