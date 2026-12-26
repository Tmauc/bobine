/** WebGL allocation can return null on context loss, including methods typed as non-null. */
export function requireGLResource<T>(resource: T | null, label: string): T {
  if (resource === null) throw new Error(`Cannot allocate ${label}`);
  return resource;
}
