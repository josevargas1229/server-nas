import { Router } from 'express';

const router = Router();

router.get('/', (_, res) => {
  res.json({
    name: 'NAS service',
    version: '1.0',
    endpoints: {
      browse: '/imagenes',
      upload: '/upload',
      health: '/health'
    }
  });
});

export default router;