import path from 'path';

export const ENV = {
    PORT: Number(process.env.PORT) || 8081,
    STORAGE_PATH: path.resolve(process.env.STORAGE_PATH || 'D:/fake-nas/imagenes'),
    TEMP_UPLOAD_PATH: path.resolve(
        process.env.TEMP_UPLOAD_PATH || 'tmp/uploads'
    ),
    ENABLE_IP_WHITELIST: process.env.ENABLE_IP_WHITELIST === 'true',
    ALLOWED_IPS: (process.env.ALLOWED_IPS || '')
        .split(',')
        .map(ip => ip.trim())
        .filter(Boolean),

    ENABLE_AUTH: process.env.ENABLE_AUTH === 'true',
    AUTH_USER: process.env.AUTH_USER || 'staging',
    AUTH_PASS: process.env.AUTH_PASS || '1234',
};