import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import path from 'path';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
import basicAuth from 'basic-auth';


const app = express();
app.set('trust proxy', true);
const ENABLE_IP_WHITELIST = process.env.ENABLE_IP_WHITELIST === 'true';
const ALLOWED_IPS = (process.env.ALLOWED_IPS || '')
  .split(',')
  .map(ip => ip.trim())
  .filter(ip => ip.length > 0);

const PORT = Number(process.env.PORT) || 8081;
const STORAGE_PATH = path.resolve(
  process.env.STORAGE_PATH || 'D:/fake-nas/imagenes'
);
const ENABLE_AUTH = process.env.ENABLE_AUTH === 'true';
const AUTH_USER = process.env.AUTH_USER || 'staging';
const AUTH_PASS = process.env.AUTH_PASS || '1234';

// Seguridad básica
app.use(helmet());

// Logs
app.use(morgan('combined'));

// Compresión
app.use(compression());

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'] as string;

  const ip = forwarded
    ? forwarded.split(',')[0]
    : req.socket.remoteAddress || '';

  return ip.replace('::ffff:', '');
}

if (ENABLE_IP_WHITELIST) {
  app.use((req, res, next) => {
    const clientIp = getClientIp(req);

    if (!ALLOWED_IPS.includes(clientIp)) {
      return res.status(403).json({
        message: 'Acceso denegado'
      });
    }

    next();
  });
}

// Autenticación opcional
if (ENABLE_AUTH) {
  app.use((req, res, next) => {
    const user = basicAuth(req);

    if (!user || user.name !== AUTH_USER || user.pass !== AUTH_PASS) {
      res.set('WWW-Authenticate', 'Basic realm="NAS"');
      return res.status(401).send('Authentication required');
    }

    next();
  });
}

app.use(
  '/imagenes',
  express.static(STORAGE_PATH, {
    fallthrough: false,
    maxAge: '1d',
    etag: true,
    index: false
  })
);

app.get('/health', (_, res) => {
  res.json({ status: 'ok' });
});

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);

  if (err.code === 'ENOENT') {
    return res.status(404).json({
      message: 'Documento solicitado no encontrado'
    });
  }

  res.status(500).json({
    message: 'Error interno del servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Fake NAS corriendo en http://localhost:${PORT}`);
});