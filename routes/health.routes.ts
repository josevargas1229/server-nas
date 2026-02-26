import { Router } from 'express';
import { ENV } from '../config/env';

const router = Router();

router.get('/', (_, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    storagePath: ENV.STORAGE_PATH
  });
});

export default router;