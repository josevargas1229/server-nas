import * as fsService from '../services/filesystem.service';
import path from 'path';

export function moveAndCleanup(
  tempPath: string,
  destinationDir: string,
  finalName: string
) {
  const finalPath = path.join(destinationDir, finalName);

    if (fsService.exists(finalPath)) {
      fsService.deleteFile(tempPath);
      throw new Error('El archivo ya existe');
    }

  try {
    fsService.moveFile(tempPath, finalPath);
    return finalPath;
  } catch (err) {
    // limpieza defensiva
    if (fsService.exists(tempPath)) {
      fsService.deleteFile(tempPath);
    }
    throw err;
  }
}