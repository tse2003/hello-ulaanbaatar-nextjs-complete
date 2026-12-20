const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export function media(name?:string) {
  return base + '/media/' + (name || '');
}
