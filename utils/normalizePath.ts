export function normalizePath(pathParam?: string | string[]) {
  if (!pathParam) return '';
  if (Array.isArray(pathParam)) return pathParam.join('/');
  return pathParam;
}