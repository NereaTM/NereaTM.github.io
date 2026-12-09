import { lazy, Suspense, useState } from 'react';
import ProjectCard from './ProjectCard';
import FanCollectorFeatured from './fanCollector/FanCollectorFeatured';
import ProjectDialog from './ProjectDialog';
import ProjectCaseStudy from './ProjectCaseStudy';
import { projects } from '../../data/projects';
import RepositoryCount from './RepositoryCount';

const FanCollectorCaseStudy = lazy(() => import('./fanCollector/FanCollectorCaseStudy'));

export default function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = projects.find(project => project.id === selectedId);
  const featured = projects.find(project => project.featured);

  return (
    <section id="proyectos" className="container section" aria-labelledby="projects-title">
      <div className="projects-heading">
        <div>
          <p className="eyebrow">Proyectos</p>
          <h2 id="projects-title">Aprender <em>construyendo.</em></h2>
        </div>
        <RepositoryCount />
      </div>
      {featured && <FanCollectorFeatured project={featured} onExplore={() => setSelectedId(featured.id)} />}
      <div className="projects-secondary">
        <h3>Otros proyectos seleccionados.</h3>
        <div className="projects-grid">{projects.filter(project => !project.featured).map(project => <ProjectCard key={project.id} project={project} onExplore={() => setSelectedId(project.id)} />)}</div>
      </div>
      {selected && <ProjectDialog name={selected.name} category={selected.category} onClose={() => setSelectedId(null)}>
        {selected.id === 'fancollector' ? <Suspense fallback={<p className="project-loading" role="status">Cargando la ficha del TFG…</p>}><FanCollectorCaseStudy project={selected} /></Suspense> : <ProjectCaseStudy project={selected} />}
      </ProjectDialog>}
    </section>
  );
}
