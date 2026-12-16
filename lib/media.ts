const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export function media(name?:string) {
  if (name?.startsWith('uploads/')) return base + '/api/media/' + name.slice(8);
  return base + '/media/' + (name || '');
}
export function apiPath(path:string) { return base + path; }
