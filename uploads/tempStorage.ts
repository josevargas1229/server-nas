import multer from 'multer';
import * as fsService from '../services/filesystem.service';
import { ENV } from '../config/env';

// crear carpeta si no existe
if (!fsService.exists(ENV.TEMP_UPLOAD_PATH)) {
  fsService.createDir(ENV.TEMP_UPLOAD_PATH);
}

export const tempUpload = multer({
  dest: ENV.TEMP_UPLOAD_PATH,
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});