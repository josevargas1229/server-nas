import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Error: ', err);

  if (err.code === 'ENOENT') {
    return res.status(404).json({
      message: 'Documento solicitado no encontrado'
    });
  }

  if (err.message === 'Ruta inválida detectada') {
    return res.status(400).json({
      message: 'Ruta inválida'
    });
  }

  res.status(500).json({
    message: 'Error interno del servidor'
  });
}