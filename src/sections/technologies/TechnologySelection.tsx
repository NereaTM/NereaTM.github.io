import { useState } from 'react';
import type { Technology } from '../../types/technology';
import { projects } from '../../data/projects';
import TechnologyIcon from './TechnologyIcon';
import LinkIcon from '../../components/ui/LinkIcon';

export default function TechnologySelection({ tools, area }: { tools: Technology[]; area: string }) {
  const [selectedName, setSelectedName] = useState(tools[0]?.name);
  const selected = tools.find(tool => tool.name === selectedName);
  // Proyectos del portfolio que usan la herramienta, enlazados a su primer repositorio.
  const portfolioProjects = projects
    .filter(project => selected?.projectIds.includes(project.id) && project.links.length > 0)
    .map(project => ({ name: project.name, url: project.links[0].url }));
  // Se muestran como máximo dos ejemplos: primero los del portfolio y después otros repositorios.
  const examples = [...portfolioProjects, ...(selected?.otherProjects ?? [])].slice(0, 2);
  return (
    <div>
      {tools.some(tool => tool.comfortable) && <p className="technology-comfort-legend"><span aria-hidden="true">★</span> Donde me siento más cómoda</p>}
      <ul className="technology-list" aria-label={`Herramientas de ${area}`}>
        {tools.map(tool => <li key={tool.name}>
          <button className="technology-button" type="button" aria-label={tool.comfortable ? `${tool.name}, una de las herramientas con las que me siento más cómoda` : undefined} aria-pressed={selectedName === tool.name} aria-controls="selected-technology" onClick={() => setSelectedName(tool.name)}>
            {tool.comfortable && <span className="technology-comfort-star" aria-hidden="true">★</span>}
            <TechnologyIcon icon={tool.icon} wordmark={tool.wordmark} /><span>{tool.name}</span>
          </button>
        </li>)}
      </ul>
      {selected && <div className="technology-detail" id="selected-technology" aria-live="polite" aria-atomic="true">
        <TechnologyIcon icon={selected.icon} wordmark={selected.wordmark} />
        <div><h3>{selected.name}{selected.comfortable && <span className="technology-comfort-inline" aria-hidden="true">★</span>}</h3><p>{selected.description}</p>
          {examples.length > 0 && <p className="technology-projects">Algunos proyectos donde la he utilizado: {examples.map((project, index) => <span key={project.url}>{index > 0 && ' · '}<a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} (se abre en otra pestaña)`}>{project.name} <LinkIcon kind="external" /></a></span>)}</p>}
        </div>
      </div>}
    </div>
  );
}
