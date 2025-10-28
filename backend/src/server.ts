import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import morgan from 'morgan';
import { APP_CONFIG, SERVER_BIND_HOST } from './config.js';
import authRoutes from './routes/auth.js';
import mediaRoutes from './routes/media.js';
import { ensureAdminUser } from './services/userService.js';
import './scripts/runMigrations.js';

const app = express();

app.use(
  cors({
    origin: (origin, callback) => callback(null, origin ?? 'http://localhost:5173'),
    credentials: true
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/media', mediaRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const start = async () => {
  ensureAdminUser();

  app.listen(APP_CONFIG.port, SERVER_BIND_HOST, () => {
    console.log(`Media server ready on http://${SERVER_BIND_HOST}:${APP_CONFIG.port}`);
  });
};

start();
