import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { recommendProducts } from '../services/recommendation.service.js';

export async function recommendations(req: AuthRequest, res: Response) {
  const results = recommendProducts({
    recentSearches: req.body.recentSearches ?? [],
    purchasedCategories: req.body.purchasedCategories ?? []
  });
  return res.json({ recommendations: results });
}
