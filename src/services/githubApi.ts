interface RepositoryCountCache {
  count: number;
  fetchedAt: number;
}

export const GITHUB_CACHE_TTL = 15 * 60 * 1000;
const CACHE_KEY = 'nerea-portfolio:github-repository-count:v1';

const isValidCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0;

/** Número de repositorios públicos, leído del perfil del usuario en una sola petición. */
export async function fetchPublicRepositoryCount(username: string, signal: AbortSignal): Promise<number> {
  if (!/^[a-z\d-]+$/i.test(username)) throw new Error('Invalid GitHub username');
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: { Accept: 'application/vnd.github+json' }, signal,
  });
  if (!response.ok) throw new Error('GitHub unavailable');
  const data: unknown = await response.json();
  const count = (data as { public_repos?: unknown } | null)?.public_repos;
  if (!isValidCount(count)) throw new Error('Invalid GitHub response');
  return count;
}

export function readRepositoryCountCache(username: string): number | null {
  try {
    const data: Partial<RepositoryCountCache> | null = JSON.parse(window.localStorage.getItem(`${CACHE_KEY}:${username}`) ?? 'null');
    const now = Date.now();
    const fetchedAt = data?.fetchedAt;
    if (!data || !isValidCount(data.count) || typeof fetchedAt !== 'number'
      || fetchedAt > now || now - fetchedAt > GITHUB_CACHE_TTL) return null;
    return data.count;
  } catch { return null; }
}

export function cacheRepositoryCount(username: string, count: number): void {
  const entry: RepositoryCountCache = { count, fetchedAt: Date.now() };
  try { window.localStorage.setItem(`${CACHE_KEY}:${username}`, JSON.stringify(entry)); }
  catch { /* La consulta funciona también cuando el almacenamiento está bloqueado. */ }
}
