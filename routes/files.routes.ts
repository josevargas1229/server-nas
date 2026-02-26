import { Router, Request, Response } from 'express';
import path from 'path';
import { safeResolve } from '../utils/safePath';
import * as fsService from '../services/filesystem.service';
import { tempUpload } from '../uploads/tempStorage';
import { moveAndCleanup } from '../uploads/moveFile';
import { normalizePath } from '../utils/normalizePath';

const router = Router();

router.get('/{*path}', (req: Request<{ path?: string | string[] }>, res: Response) => {
    const userPath = normalizePath(req.params.path);
    const fullPath = safeResolve(userPath);

    if (!fsService.exists(fullPath)) {
        return res.status(404).json({ message: 'No existe' });
    }

    const stat = fsService.stat(fullPath);

    if (stat.isDirectory()) {
        return res.json({
            path: userPath,
            items: fsService.listDir(fullPath)
        });
    }

    res.sendFile(fullPath);
});

router.post(
    '/',
    tempUpload.single('file'),
    (req: Request, res: Response) => {
        if (!req.file) {
            return res.status(400).json({ message: 'No se envió archivo' });
        }

        const destRelativePath = req.query.path?.toString() || '';
        const destDir = safeResolve(destRelativePath);

        if (!fsService.exists(destDir) || !fsService.stat(destDir).isDirectory()) {
            fsService.deleteFile(req.file.path);
            return res.status(400).json({ message: 'Destino inválido' });
        }

        const finalName = path.basename(req.file.originalname);

        moveAndCleanup(
            req.file.path,
            destDir,
            finalName
        );

        res.json({
            uploaded: finalName,
            path: destRelativePath,
            size: req.file.size
        });
    }
);

router.delete('/{*path}', (req: Request<{ path?: string | string[] }>, res: Response) => {
    const userPath = normalizePath(req.params.path);
    const fullPath = safeResolve(userPath);

    if (!fsService.exists(fullPath)) {
        return res.status(404).json({ message: 'No existe' });
    }

    const stat = fsService.stat(fullPath);

    if (stat.isDirectory()) {
        return res.status(400).json({
            message: 'No se permite eliminar directorios'
        });
    }

    fsService.deleteFile(fullPath);
    res.json({ deleted: true });
});

export default router;