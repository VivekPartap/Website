import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  MONGODB_URI: z.string().default('mongodb://localhost:27017/ai-commerce'),
  JWT_SECRET: z.string().min(16).default('replace-me-in-prod-1234'),
  REDIS_URL: z.string().default('redis://localhost:6379')
});

export const env = envSchema.parse(process.env);
