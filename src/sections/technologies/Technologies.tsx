import { useState } from 'react';
import { technologies } from '../../data/technologies';
import TechnologyIcon from './TechnologyIcon';

export default function Technologies() {
  const [selectedArea, setSelectedArea] = useState(technologies[0].area);
  const selected = technologies.find(group => group.area === selectedArea)!;
  return (
    <section id="tecnologias" className="container section" aria-labelledby="tech-title">
      <p className="eyebrow">Tecnologías</p>
      <h2 id="tech-title">Mi caja de <em>herramientas.</em></h2>
      <p className="technologies-intro">Herramientas utilizadas en proyectos y prácticas, agrupadas por área.</p>
      <div className="technology-areas" role="group" aria-label="Áreas de trabajo">
        {technologies.map(group => <button key={group.area} type="button" aria-pressed={selectedArea === group.area} aria-controls="technology-area-content" onClick={() => setSelectedArea(group.area)}>{group.area}</button>)}
      </div>
      <div id="technology-area-content">
        {selected.tools.some(tool => tool.comfortable) && <p className="technology-comfort-legend"><span aria-hidden="true">★</span> Donde me siento más cómoda</p>}
        <ul className="technology-list" aria-label={`Herramientas de ${selected.area}`}>
          {selected.tools.map(tool => <li key={tool.name} className="technology-item">
            {tool.comfortable && <span className="technology-comfort-star" role="img" aria-label="Una de las herramientas con las que me siento más cómoda">★</span>}
            <TechnologyIcon icon={tool.icon} wordmark={tool.wordmark} /><span>{tool.name}</span>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
