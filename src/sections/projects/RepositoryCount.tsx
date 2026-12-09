import { useRepositoryCount } from '../../hooks/useRepositoryCount';
import { profile } from '../../data/profile';

const username = new URL(profile.github).pathname.split('/')[1];

export default function RepositoryCount() {
  const { count, failed } = useRepositoryCount(username);

  return (
    <a className="repository-count" href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" aria-label="Repositorios públicos en GitHub (se abre en otra pestaña)">
      <span className="repository-count-value" aria-live="polite" aria-busy={count === null && !failed}>{count ?? '—'}</span>
      <span>{failed ? 'Ver repositorios en GitHub ↗' : 'Repositorios públicos en GitHub ↗'}</span>
    </a>
  );
}
