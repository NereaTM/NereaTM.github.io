import { useState } from 'react';
import { technologies } from '../../data/technologies';
import TechnologySelection from './TechnologySelection';

export default function Technologies() {
  const [selectedArea, setSelectedArea] = useState(technologies[0].area);
  const selected = technologies.find(group => group.area === selectedArea)!;
  return (
    <section id="tecnologias" className="container section" aria-labelledby="tech-title">
      <p className="eyebrow">Tecnologías</p>
      <h2 id="tech-title">Mi caja de <em>herramientas.</em></h2>
      <p className="technologies-intro">Herramientas utilizadas en proyectos y prácticas. Selecciona una para conocer su contexto de uso.</p>
      <div className="technology-areas" role="group" aria-label="Áreas de trabajo">
        {technologies.map(group => <button key={group.area} type="button" aria-pressed={selectedArea === group.area} aria-controls="technology-area-content" onClick={() => setSelectedArea(group.area)}>{group.area}</button>)}
      </div>
      <div id="technology-area-content">
        <TechnologySelection key={selected.area} tools={selected.tools} area={selected.area} />
      </div>
    </section>
  );
}
