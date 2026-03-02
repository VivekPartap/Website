import { Router } from 'express';
import { login, register } from '../controllers/auth.controller.js';
import { listProducts, getProductBySlug } from '../controllers/product.controller.js';
import { createOrder } from '../controllers/order.controller.js';
import { recommendations } from '../controllers/ai.controller.js';
import { requireAuth } from '../middleware/auth.js';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => res.json({ status: 'ok', service: 'backend' }));

apiRouter.post('/auth/register', register);
apiRouter.post('/auth/login', login);
apiRouter.get('/products', listProducts);
apiRouter.get('/products/:slug', getProductBySlug);
apiRouter.post('/orders', requireAuth, createOrder);
apiRouter.post('/ai/recommendations', requireAuth, recommendations);
