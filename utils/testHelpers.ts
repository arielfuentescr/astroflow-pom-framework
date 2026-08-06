/** Email generator */
export function uniqueEmail(base: string = 'ariel.test'): string {
  const stamp = Date.now();
  return `${base}+${stamp}@example.com`;
}
