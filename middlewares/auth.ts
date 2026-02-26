import { Request, Response, NextFunction } from 'express';
import basicAuth from 'basic-auth';
import { ENV } from '../config/env';

export function auth(req: Request, res: Response, next: NextFunction) {
  if (!ENV.ENABLE_AUTH) return next();

  const user = basicAuth(req);

  if (!user || user.name !== ENV.AUTH_USER || user.pass !== ENV.AUTH_PASS) {
    res.set('WWW-Authenticate', 'Basic realm="NAS"');
    return res.status(401).send('Authentication required');
  }

  next();
}