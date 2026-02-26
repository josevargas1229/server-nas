import { Request, Response, NextFunction } from 'express';
import { ENV } from '../config/env';

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'] as string;
  const ip = forwarded ? forwarded.split(',')[0] : req.socket.remoteAddress || '';
  return ip.replace('::ffff:', '');
}

export function ipWhitelist(req: Request, res: Response, next: NextFunction) {
  if (!ENV.ENABLE_IP_WHITELIST) return next();

  const clientIp = getClientIp(req);

  if (!ENV.ALLOWED_IPS.includes(clientIp)) {
    return res.status(403).json({ message: 'Acceso denegado' });
  }

  next();
}