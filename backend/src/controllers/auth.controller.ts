import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user.model.js';
import { env } from '../config/env.js';

export async function register(req: Request, res: Response) {
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await UserModel.create({ email: req.body.email, passwordHash });
  return res.status(201).json({ id: user.id });
}

export async function login(req: Request, res: Response) {
  const user = await UserModel.findOne({ email: req.body.email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(req.body.password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const accessToken = jwt.sign({ sub: user.id, roles: user.roles }, env.JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ sub: user.id, type: 'refresh' }, env.JWT_SECRET, { expiresIn: '7d' });
  return res.json({ accessToken, refreshToken });
}
