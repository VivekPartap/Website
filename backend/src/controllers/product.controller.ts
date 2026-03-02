import type { Request, Response } from 'express';
import { ProductModel } from '../models/product.model.js';

export async function listProducts(req: Request, res: Response) {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  const filter = q ? { $text: { $search: q } } : {};
  const items = await ProductModel.find(filter).limit(50).lean();
  return res.json(items);
}

export async function getProductBySlug(req: Request, res: Response) {
  const item = await ProductModel.findOne({ slug: req.params.slug }).lean();
  if (!item) return res.status(404).json({ message: 'Not found' });
  return res.json(item);
}
