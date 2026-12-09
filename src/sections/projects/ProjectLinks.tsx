import type { Project } from '../../types/project';
import LinkIcon from '../../components/ui/LinkIcon';

export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <nav className="project-links" aria-label={`Repositorios de ${project.name}`}>
      {project.links.map(link => <a href={link.url} key={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} de ${project.name} (se abre en otra pestaña)`}>{link.label} en GitHub <LinkIcon kind="external" /></a>)}
    </nav>
  );
}
