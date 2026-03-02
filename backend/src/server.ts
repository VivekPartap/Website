import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { apiRouter } from './routes/index.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(rateLimit({ windowMs: 60_000, max: 120 }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('combined'));
app.use('/api', apiRouter);
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(env.PORT, () => {
      console.log(`Backend listening on ${env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to boot backend', error);
    process.exit(1);
  });
