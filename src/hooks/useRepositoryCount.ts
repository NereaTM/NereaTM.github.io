import { useEffect, useState } from 'react';
import { cacheRepositoryCount, fetchPublicRepositoryCount, readRepositoryCountCache } from '../services/githubApi';

/**
 * Número de repositorios públicos de un usuario de GitHub.
 * Usa la caché local mientras sea válida y solo consulta la API si ha caducado.
 */
export function useRepositoryCount(username: string) {
  const [count, setCount] = useState<number | null>(() => readRepositoryCountCache(username));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (readRepositoryCountCache(username) !== null) return;
    const controller = new AbortController();
    fetchPublicRepositoryCount(username, controller.signal).then(total => {
      if (controller.signal.aborted) return;
      cacheRepositoryCount(username, total);
      setCount(total);
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, [username]);

  return { count, failed };
}
