import type { Project } from '../../types/project';
import ProjectMedia from './ProjectMedia';
import ProjectLinks from './ProjectLinks';

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const cover = project.media.find(slot => slot.key === project.coverMediaKey);
  const inlineMediaKeys = new Set(project.details.map(detail => detail.mediaKey).filter(Boolean));
  const galleryMedia = project.media.filter(slot => slot.key !== cover?.key && !inlineMediaKeys.has(slot.key));
  const intro = <>
    <p className="project-case-focus">{project.focus}</p>
    <p className="project-case-objective">{project.objective}</p>
    <ProjectLinks project={project} />
  </>;
  return (
    <div className="project-case-study">
      {cover ? <div className="project-case-intro-with-cover"><div>{intro}</div><ProjectMedia slot={cover} /></div> : intro}
      <section aria-label={`Decisiones técnicas de ${project.name}`}>
        <h3>Cómo está construido</h3>
        <div className="project-case-sections">
          {project.details.map(detail => <article key={detail.title} className={detail.fullWidth ? 'project-case-detail-wide' : undefined}>
            <h4>{detail.title}</h4><p>{detail.text}</p>
            {project.media.filter(slot => slot.key === detail.mediaKey).map(slot => <div className="project-detail-media" key={slot.key}><ProjectMedia slot={slot} /></div>)}
          </article>)}
        </div>
      </section>
      <section aria-label={`Tecnologías de ${project.name}`}>
        <h3>Herramientas utilizadas</h3>
        <ul className="tags">{project.technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
      </section>
      {galleryMedia.length > 0 && <section aria-label={`Evidencias visuales de ${project.name}`}>
        <h3>El proyecto en imágenes</h3>
        <div className="project-media-grid">{galleryMedia.map(slot => <ProjectMedia key={slot.key} slot={slot} />)}</div>
      </section>}
      <details className="project-source-details"><summary>Referencias de implementación</summary><ul>{project.evidence.map(source => <li key={source}><code>{source}</code></li>)}</ul></details>
      <p className="project-case-note">{project.note}</p>
    </div>
  );
}
