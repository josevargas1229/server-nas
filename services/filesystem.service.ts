import fs from 'fs';

export function exists(path: string) {
  return fs.existsSync(path);
}

export function stat(path: string) {
  return fs.statSync(path);
}

export function listDir(path: string) {
  return fs.readdirSync(path, { withFileTypes: true }).map(f => ({
    name: f.name,
    type: f.isDirectory() ? 'dir' : 'file'
  }));
}

export function createDir(path: string) {
  fs.mkdirSync(path, { recursive: true });
}

export function moveFile(src: string, dest: string) {
    fs.renameSync(src, dest);
}

export function deleteFile(path: string) {
  fs.unlinkSync(path);
}
