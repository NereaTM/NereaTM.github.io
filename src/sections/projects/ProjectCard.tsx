import type { Project } from '../../types/project';
export default function ProjectCard({ project, onExplore }: { project: Project; onExplore: () => void }) {
  return (
    <article className="project-card">
      <p className="eyebrow">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-card-description">{project.description}</p>
      {project.technologies.length > 0 && (
        <ul className="tags" aria-label={`Tecnologías principales de ${project.name}`}>
          {project.technologies.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
      )}
      <p className="project-card-note">{project.focus}</p>
      <button className="project-card-action" type="button" onClick={onExplore} aria-label={`Explorar ${project.name}`}>Explorar el proyecto</button>
    </article>
  );
}
