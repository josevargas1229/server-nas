import path from 'path';
import { ENV } from '../config/env';

export function safeResolve(userPath: string) {
  const resolvedPath = path.resolve(ENV.STORAGE_PATH, userPath);

  if (!resolvedPath.startsWith(ENV.STORAGE_PATH)) {
    throw new Error('Ruta inválida detectada');
  }

  return resolvedPath;
}