import type { Project } from '../../../types/project';
import { fanCollectorCaseStudy } from '../../../data/fanCollectorCaseStudy';
import ProjectMedia from '../ProjectMedia';

interface FanCollectorFeaturedProps {
  project: Project;
  onExplore: () => void;
}

export default function FanCollectorFeatured({ project, onExplore }: FanCollectorFeaturedProps) {
  return (
    <article className="fc-featured" aria-labelledby="fc-featured-title">
      <div className="fc-featured-copy">
        <p className="eyebrow">Mi TFG · Proyecto destacado</p>
        <h3 id="fc-featured-title">FanCollector</h3>
        <p className="fc-featured-lead">Seguridad, datos y despliegue.<br />Un TFG de principio a fin.</p>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Tecnologías principales de FanCollector">{project.technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <ul className="fc-featured-strengths">{fanCollectorCaseStudy.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        <div className="fc-featured-actions"><button className="button" type="button" onClick={onExplore} aria-label="Explorar FanCollector">Explorar el proyecto</button></div>
        <p className="fc-featured-note">{project.note}</p>
      </div>
      <div className="fc-featured-preview"><ProjectMedia slot={project.media[0]} /></div>
    </article>
  );
}
