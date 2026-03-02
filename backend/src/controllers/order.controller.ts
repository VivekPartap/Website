import type { Response } from 'express';
import { OrderModel } from '../models/order.model.js';
import type { AuthRequest } from '../middleware/auth.js';

export async function createOrder(req: AuthRequest, res: Response) {
  const order = await OrderModel.create({ userId: req.user?.sub, items: req.body.items, total: req.body.total });
  return res.status(201).json(order);
}
