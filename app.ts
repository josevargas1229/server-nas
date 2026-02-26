import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';

import filesRoutes from './routes/files.routes';
import healthRoutes from './routes/health.routes';
import indexRoutes from './routes/index.routes';

import { ipWhitelist } from './middlewares/ipWhiteList';
import { auth } from './middlewares/auth';
import { errorHandler } from './middlewares/errorHandler';

export const app = express();

app.set('trust proxy', true);

app.use(helmet());
app.use(morgan('combined'));
app.use(compression());

app.use(ipWhitelist);
app.use(auth);

app.use('/', indexRoutes);
app.use('/health', healthRoutes);
app.use('/imagenes', filesRoutes);
app.use(errorHandler);