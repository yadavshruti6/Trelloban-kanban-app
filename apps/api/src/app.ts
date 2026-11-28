import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { apiRouter } from './routes';
import { notFound } from './middleware/not-found';
import { errorHandler } from './middleware/error-handler';

export function createApp() {
  const app = express();

  // CORS is restricted to the known frontend origin(s). The old config
  // reflected any origin (`origin: true`) while sending credentials,
  // which lets any website call the API with the user's cookies.
  // Override with a comma-separated CORS_ORIGINS env var when the
  // frontend moves (e.g. after the Netlify site is renamed).
  const allowedOrigins = (process.env.CORS_ORIGINS ??
    'http://localhost:3000,https://clinquant-starship-7b9d1d.netlify.app')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.use(cors({ origin: allowedOrigins, credentials: true }));
  app.use(helmet());
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));
  app.use('/api', apiRouter);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
